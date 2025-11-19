<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <meta name="robots" content="index, follow">
    <meta name="author" content="CIMMOB">
    <link rel="alternate" hreflang="fr" href="https://cimmob.fr/contact">

    <!-- Métadonnées SEO optimisées -->
    <title>Contact - Cimmob Charpentier Saint-Laurent-la-Gâtine | Dreux</title>
    <meta name="description" content="✓ Contactez Cimmob près de Dreux ✓ Devis gratuit charpente, isolation, ossature bois ✓ Réponse sous 48h ✓ 06 31 02 74 43 ✓ h.blond@cimmob.fr ✓ Saint-Laurent-la-Gâtine Eure-et-Loir">
    
    <!-- Données géographiques -->
    <meta name="geo.region" content="FR-28">
    <meta name="geo.placename" content="Saint-Laurent-la-Gâtine, Dreux, Eure-et-Loir">
    <meta name="geo.position" content="48.6447;1.4289">

    <meta name="geo.region" content="FR-28">
    <meta name="geo.placename" content="Dreux, Eure-et-Loir">
    <meta name="geo.position" content="48.7366;1.3673">

    <meta name="geo.region" content="FR-28">
    <meta name="geo.placename" content="Nogent-le-Roi, Eure-et-Loir">
    <meta name="geo.position" content="48.6587;1.5722">

    <meta name="geo.region" content="FR-78">
    <meta name="geo.placename" content="Houdan, Yvelines">
    <meta name="geo.position" content="48.8123;1.6054">

    <!-- Open Graph pour réseaux sociaux -->
    <meta property="og:title" content="Contact et Devis Gratuit - Cimmob Charpentier à Saint-Laurent-la-Gâtine">
    <meta property="og:description" content="Demandez votre devis gratuit pour vos travaux de charpente, isolation RGE et ossature bois près de Dreux. Réponse rapide garantie.">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:url" content="https://cimmob.fr/contact">
    <meta property="og:image" content="https://cimmob.fr/img/LogoSite.webp">

    <!-- Données structurées JSON-LD -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact et Devis Gratuit - Cimmob",
        "description": "Page de contact pour demander un devis gratuit de charpente, isolation et ossature bois",
        "url": "https://cimmob.fr/contact",
        
        "mainEntity": {
            "@type": "LocalBusiness",
            "name": "Cimmob",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "18 rue d'Amfreville",
                "addressLocality": "Saint-Laurent-la-Gâtine",
                "postalCode": "28210",
                "addressRegion": "Eure-et-Loir",
                "addressCountry": "FR"
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": 48.6447,
                "longitude": 1.4289
            },
            "telephone": "06 31 02 74 43",
            "email": "h.blond@cimmob.fr",
            "areaServed": [
                "Dreux", "Houdan", "Nogent-le-Roi", "Saint-Laurent-la-Gâtine", 
                "Eure-et-Loir", "Centre-Val de Loire"
            ],
            "serviceType": [
                "Charpente", "Isolation thermique", "Menuiserie", 
                "Ossature bois", "Couverture", "Aménagement combles"
            ],
            "hasCredential": ["RGE", "Qualibat", "Installateur agréé Velux"],
            
            "openingHours": [
                "Mo 09:00-18:00", "Tu 09:00-18:00", "We 09:00-18:00",
                "Th 09:00-18:00", "Fr 09:00-18:00", "Sa 09:00-12:00"
            ],
            
            "makesOffer": {
                "@type": "Offer",
                "name": "Devis gratuit",
                "description": "Devis gratuit pour tous travaux de charpente, isolation et ossature bois",
                "price": "0",
                "priceCurrency": "EUR"
            }
        }
    }
    </script>

    <link rel="stylesheet" href="config/style.css">
    <link rel="icon" type="image/webp" href="img/LogoSite.webp">
    <link rel="canonical" href="https://cimmob.fr/contact">
</head>

<body>

    <?php include 'config/variable/sliders.php'; ?>



    <?php include 'config/variable/menu.php'; ?>

    
    <div class="intro">
        <h1>CONTACT</h1>
    </div>

    <div class="intro">
        <p>
            Pour toute demande de renseignements,
            n'hésitez pas à nous contacter, nous vous répondrons dans les plus brefs délais.
        </p>
    </div>





    <div id="popup-overlay" class="popup-overlay">
        <div class="popup-content">
            <div class="popup-header">
                <div class="popup-icon" id="popup-icon">✅</div>
                <h3 id="popup-title">Message envoyé !</h3>
            </div>
            <div class="popup-body">
                <p id="popup-message">Merci ! Votre message a été envoyé avec succès. Nous vous répondrons dans les plus
                    brefs délais.</p>
            </div>
            <div class="popup-footer">
                <button id="popup-close" class="popup-btn popup-btn-primary">Fermer</button>
            </div>
        </div>
    </div>





    <div class="contact-form-container">
        <form id="contactForm" class="contact-form">
            <div class="form-title">
                <h2>Contactez-nous</h2>
                <p>Nous vous répondrons dans les plus brefs délais</p>
            </div>

            <div class="form-group">
                <select id="demande" name="demande" required>
                    <option value="">-- Sélectionnez une option --</option>
                    <option value="devis">Demande de devis / Tarifs</option>
                    <option value="services">Question sur les services</option>
                    <option value="autre">Autre</option>
                </select>
                <label for="demande">Demande :</label>
            </div>

            <div class="form-group">
                <textarea id="precision" name="precision" placeholder=" " rows="4" required></textarea>
                <label for="precision">Préciser votre demande :</label>
            </div>

            <div class="form-group">
                <input type="text" id="nom" name="nom" placeholder=" " required>
                <label for="nom">Nom complet :</label>
            </div>

            <div class="form-group">
                <input type="tel" id="telephone" name="telephone" placeholder=" " required>
                <label for="telephone">Téléphone :</label>
            </div>

            <div class="form-group">
                <input type="email" id="email" name="email" placeholder=" " required>
                <label for="email">Email :</label>
            </div>

            <div class="form-check">
                <input type="checkbox" id="consent" required>
                <label for="consent">
                    En soumettant ce formulaire, j'accepte que les informations saisies soient exploitées dans le cadre
                    strict de ma demande.
                </label>
            </div>

            <div class="form-footer">
                <div class="g-recaptcha" data-sitekey="6Le61tErAAAAABg64SdKmbKytL-50oapFAJjQ3JM"></div>
                <button type="submit">
                    <span>Envoyer</span>
                </button>
            </div>

            <script src="https://www.google.com/recaptcha/api.js" async defer></script>
        </form>

        <script>
            function showPopup(type, title, message) {
                const overlay = document.getElementById('popup-overlay');
                const icon = document.getElementById('popup-icon');
                const titleEl = document.getElementById('popup-title');
                const messageEl = document.getElementById('popup-message');

                // Définir le contenu selon le type
                if (type === 'success') {
                    icon.textContent = '✅';
                    icon.className = 'popup-icon success';
                    titleEl.textContent = title || 'Message envoyé !';
                } else if (type === 'error') {
                    icon.textContent = '❌';
                    icon.className = 'popup-icon error';
                    titleEl.textContent = title || 'Erreur';
                }

                messageEl.textContent = message;
                overlay.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Empêcher le scroll
            }

            // Fonction pour fermer la popup
            function closePopup() {
                const overlay = document.getElementById('popup-overlay');
                overlay.style.display = 'none';
                document.body.style.overflow = 'auto'; // Rétablir le scroll
            }

            // Event listeners
            document.getElementById('popup-close').addEventListener('click', closePopup);

            // Fermer en cliquant sur l'overlay
            document.getElementById('popup-overlay').addEventListener('click', function (e) {
                if (e.target === this) {
                    closePopup();
                }
            });

            // Fermer avec Escape
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') {
                    closePopup();
                }
            });

            // Gestion du formulaire
            document.getElementById('contactForm').addEventListener('submit', async (e) => {
                e.preventDefault();

                const formData = new FormData(e.target);
                const data = Object.fromEntries(formData.entries());

                try {
                    const res = await fetch('/traiter_contact_secure.php', {
                        method: 'POST',
                        body: formData
                    });

                    const text = await res.text();

                    if (res.ok) {
                        // Succès
                        showPopup('success', 'Message envoyé !', 'Merci ! Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.');
                        // Réinitialiser le formulaire
                        document.getElementById('contactForm').reset();
                        // Réinitialiser le reCAPTCHA si présent
                        if (typeof grecaptcha !== 'undefined') {
                            grecaptcha.reset();
                        }
                    } else {
                        // Erreur
                        showPopup('error', 'Erreur', text || 'Une erreur est survenue lors de l\'envoi du message.');
                    }
                } catch (error) {
                    // Erreur réseau
                    showPopup('error', 'Erreur de connexion', 'Impossible de joindre le serveur. Veuillez vérifier votre connexion internet et réessayer.');
                }
            });
        </script>

        <p class="sous-contact">CIMMOB s'engage à ce que la collecte et le traitement
            de vos données, effectués à partir de notre
            site <a class="site-lien" href="https://cimmob.fr/">cimmob.fr</a>, soient conformes au
            règlement général sur la protection des données
            (RGPD) et à la loi Informatique et Libertés. Pour connaître
            et exercer vos droits, notamment de retrait de
            votre consentement à l'utilisation des données collectées
            par ce formulaire, veuillez consulter notre
            <a class="site-lien" href="mentions" target="_blank"> politique de confidentialité </a>
        </p>
    </div>





    <?php include 'config/variable/footer.php'; ?>


    <script src="config/script.js"></script>
</body>

</html>