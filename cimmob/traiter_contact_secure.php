<?php
// traiter_contact.php - Version simplifiée pour CIMMOB
error_reporting(E_ALL);
ini_set('display_errors', 1); // Désactiver en production

// Headers de sécurité
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

// Import PHPMailer
require_once 'vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Charger la configuration
define('CIMMOB_CONFIG_ACCESS', true);
$configFile = __DIR__ . '/config.contact/config.php';
if (!file_exists($configFile)) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur de configuration']);
    exit;
}
$config = require $configFile;

// Fonction de validation des emails
function isValidEmail($email) {
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return false;
    }
    
    // Vérifier la longueur
    if (strlen($email) > 254) {
        return false;
    }
    
    return true;
}

// Fonction de sanitisation
function sanitizeInput($input) {
    $input = trim($input);
    $input = htmlspecialchars($input, ENT_QUOTES, 'UTF-8');
    
    // Supprimer les patterns dangereux
    $dangerous = ['<script', 'javascript:', 'vbscript:', 'onload=', 'onerror=', 'data:'];
    foreach ($dangerous as $pattern) {
        $input = str_ireplace($pattern, '', $input);
    }
    
    return $input;
}

// Démarrer la session pour le rate limiting
session_start();

// Vérification de la méthode
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit;
}

// Rate limiting simple
$clientIP = $_SERVER['REMOTE_ADDR'];
$maxAttempts = $config['max_attempts'] ?? 5;
$timeWindow = $config['time_window'] ?? 300; // 5 minutes

if (!isset($_SESSION['contact_attempts'])) {
    $_SESSION['contact_attempts'] = [];
}

$currentTime = time();
$attempts = $_SESSION['contact_attempts'][$clientIP] ?? [];

// Nettoyer les anciennes tentatives
$attempts = array_filter($attempts, function($timestamp) use ($currentTime, $timeWindow) {
    return ($currentTime - $timestamp) < $timeWindow;
});

// Vérifier si trop de tentatives
if (count($attempts) >= $maxAttempts) {
    http_response_code(429);
    echo json_encode(['error' => 'Trop de tentatives. Veuillez patienter avant de réessayer.']);
    exit;
}

// Enregistrer cette tentative
$attempts[] = $currentTime;
$_SESSION['contact_attempts'][$clientIP] = $attempts;

// Récupération et sanitisation des données
$demande = sanitizeInput($_POST['demande'] ?? '');
$precision = sanitizeInput($_POST['precision'] ?? '');
$nom = sanitizeInput($_POST['nom'] ?? '');
$telephone = sanitizeInput($_POST['telephone'] ?? '');
$email = sanitizeInput($_POST['email'] ?? '');
$captcha = $_POST['g-recaptcha-response'] ?? '';

// Validation des champs obligatoires
if (empty($demande) || empty($precision) || empty($nom) || empty($telephone) || empty($email)) {
    http_response_code(400);
    echo json_encode(['error' => 'Merci de remplir tous les champs obligatoires.']);
    exit;
}

// Validation de l'email
if (!isValidEmail($email)) {
    http_response_code(400);
    echo json_encode(['error' => 'Veuillez saisir une adresse email valide.']);
    exit;
}

// Validation du téléphone
$phoneClean = preg_replace('/[^0-9+]/', '', $telephone);
if (strlen($phoneClean) < 8 || strlen($phoneClean) > 15) {
    http_response_code(400);
    echo json_encode(['error' => 'Veuillez saisir un numéro de téléphone valide.']);
    exit;
}

// Validation de la longueur des textes
if (strlen($precision) > 2000) {
    http_response_code(400);
    echo json_encode(['error' => 'Votre message est trop long (maximum 2000 caractères).']);
    exit;
}

if (strlen($nom) > 100) {
    http_response_code(400);
    echo json_encode(['error' => 'Le nom est trop long (maximum 100 caractères).']);
    exit;
}

// Vérification du CAPTCHA
if (empty($captcha)) {
    http_response_code(400);
    echo json_encode(['error' => 'Merci de valider le test anti-robot.']);
    exit;
}

// Vérification auprès de Google reCAPTCHA
$verificationURL = "https://www.google.com/recaptcha/api/siteverify";
$postData = [
    'secret' => $config['recaptcha_secret'],
    'response' => $captcha,
    'remoteip' => $clientIP
];

$context = stream_context_create([
    'http' => [
        'method' => 'POST',
        'header' => 'Content-type: application/x-www-form-urlencoded',
        'content' => http_build_query($postData),
        'timeout' => 10
    ]
]);

$response = @file_get_contents($verificationURL, false, $context);
if ($response === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur de vérification. Merci de réessayer.']);
    exit;
}

$responseData = json_decode($response, true);
if (!$responseData || !$responseData['success']) {
    http_response_code(400);
    echo json_encode(['error' => 'Vérification anti-robot échouée. Merci de recommencer.']);
    exit;
}

// Formatage du type de demande
$typeDemandeFormate = match($demande) {
    'devis' => 'Demande de devis',
    'services' => 'Question sur les services',
    default => 'Autre demande'
};

// Configuration PHPMailer
$mail = new PHPMailer(true);

try {
    // Configuration SMTP
    $mail->isSMTP();
    $mail->Host = $config['smtp_host'];
    $mail->SMTPAuth = true;
    $mail->Username = $config['email_user'];
    $mail->Password = $config['email_pass'];
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = $config['smtp_port'];
    
    // Encodage
    $mail->CharSet = 'UTF-8';
    $mail->Encoding = 'base64';
    
    // Expéditeur et destinataire
    $mail->setFrom($config['email_user'], 'CIMMOB Contact');
    $mail->addReplyTo($email, $nom);
    $mail->addAddress($config['email_destinataire']);
    
    // Contenu
    $mail->isHTML(false);
    $mail->Subject = "Nouveau message de " . mb_substr($nom, 0, 50) . " - $typeDemandeFormate";
    
    $message = "
NOUVEAU MESSAGE - FORMULAIRE CONTACT

TYPE DE DEMANDE: $typeDemandeFormate

MESSAGE :
" . wordwrap($precision, 70) . "

INFORMATIONS DE CONTACT:
• Nom: $nom
• Téléphone: $telephone
• Email: $email

Reçu le: " . date('d/m/Y à H:i:s') . "
";
    
    $mail->Body = $message;
    
    // Envoi
    $mail->send();
    
    // Réinitialiser les tentatives en cas de succès
    unset($_SESSION['contact_attempts'][$clientIP]);
    
    http_response_code(200);
    echo json_encode(['success' => 'Message envoyé avec succès']);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur lors de l\'envoi. Merci de réessayer.']);
}
?>