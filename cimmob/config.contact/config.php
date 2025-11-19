<?php
// config/config.php - Configuration sécurisée CIMMOB

// Empêcher l'accès direct à ce fichier
if (!defined('CIMMOB_CONFIG_ACCESS')) {
    die('Accès direct interdit');
}

// Configuration depuis variables d'environnement serveur (RECOMMANDÉ)
// Si pas disponibles, utilise les valeurs par défaut
return [
    'email_user' => getenv('CIMMOB_EMAIL_USER') ?: 'cimmob.contact@gmail.com',
    'email_pass' => getenv('CIMMOB_EMAIL_PASS') ?: 'mtlv bbhf rvrc qjkm',
    'recaptcha_secret' => getenv('CIMMOB_RECAPTCHA_SECRET') ?: '6Le61tErAAAAAKpZ_ATg9gs2EvwoxSaQGYfoZMMb',
    'email_destinataire' => getenv('CIMMOB_EMAIL_DEST') ?: 'corentin0618@gmail.com',
    
    // Configuration SMTP
    'smtp_host' => 'smtp.gmail.com',
    'smtp_port' => 587,
    'smtp_secure' => 'tls',
    
    // Paramètres de sécurité
    'max_attempts' => 5,
    'time_window' => 300, // 5 minutes
    'allowed_origins' => ['https://cimmob.fr', 'https://www.cimmob.fr']
];
?>