<?php
// Définir le code de statut HTTP 404
http_response_code(404);
?>
<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <meta name="robots" content="noindex, nofollow">
    
    <title>404 - Page introuvable | Cimmob - Charpentier Couvreur en Eure-et-Loir</title>
    <meta name="description" content="Page non trouvée. Retournez à l'accueil de Cimmob, votre charpentier couvreur près de Dreux et Saint-Laurent-la-Gâtine.">

    <link rel="stylesheet" href="config/style.css">
    <link rel="icon" type="image/webp" href="img/LogoSite.webp">
    
</head>

<body>

    <?php include 'config/variable/sliders.php'; ?>



    <?php include 'config/variable/menu.php'; ?>

    <!-- Section Erreur 404 -->
    <section class="error-404-section">
        <div class="error-404-container">
            <div class="error-code">404</div>
            <h1 class="error-title">Oups ! Cette page est introuvable</h1>
            <p class="error-message">
                Désolé, la page que vous recherchez n'existe pas ou a été déplacée. 
                <br>Veuillez vérifier l'URL ou retourner à l'accueil.
            </p>
            
            <div class="error-actions">
                <a href="/" class="error-btn error-btn-primary">
                    <span>Retour à l'accueil</span>
                </a>
                <button onclick="history.back()" class="error-btn error-btn-secondary">
                    <span>Page précédente</span>
                </button>
            </div>

            <div class="error-suggestions">
                <h3>Pages populaires :</h3>
                <div class="suggestions-list">
                    <a href="charpente" class="suggestion-link">Charpente</a>
                    <a href="isolation" class="suggestion-link">Isolation</a>
                    <a href="menuiserie" class="suggestion-link">Menuiserie</a>
                    <a href="ossature_bois" class="suggestion-link">Ossature Bois</a>
                    <a href="contact" class="suggestion-link">Contact</a>
                </div>
            </div>
        </div>
    </section>

    <?php include 'config/variable/footer.php'; ?>

    <script src="config/script.js"></script>

</body>

</html>