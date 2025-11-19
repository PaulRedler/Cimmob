<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cimmob - Devis</title>
    <link rel="stylesheet" href="config/style.css">
    <link rel="icon" type="image/png" href="img/LogoSite.webp">

    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
</head>

<body>


    <?php include 'config/variable/sliders.php'; ?>



    <?php include 'config/variable/menu.php'; ?>












<section class="simulateur-devis-section">
        <div class="simulateur-container">
            <!-- En-tête -->
            <div class="simulateur-header">
                <h1 class="simulateur-title">Simulateur de Devis</h1>
                <p class="simulateur-subtitle">
                    Obtenez une estimation personnalisée pour vos travaux d'aménagement de combles et de charpente en quelques clics
                </p>
                <div class="disclaimer">
                    ⚠️ <strong>Attention :</strong> Il s'agit d'une simulation de devis à titre indicatif. Pour un devis officiel et définitif, contactez-nous directement.
                </div>
                <div style="margin-top: 20px;">
                    <a href="contact" class="btn-contact" style="display: inline-block; background: #fff; color: #667eea; padding: 12px 24px; border-radius: 25px; text-decoration: none; font-weight: bold; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                        Contactez-nous pour un devis officiel
                    </a>
                </div>
            </div>

            <div class="simulateur-content">
                <!-- Formulaire principal -->
                <div class="simulateur-form">
                    <!-- Indicateur de progression -->
                    <div class="progress-indicator">
                        <div class="progress-step active" data-step="1">1</div>
                        <div class="progress-step" data-step="2">2</div>
                        <div class="progress-step" data-step="3">3</div>
                        <div class="progress-step" data-step="4">4</div>
                        <div class="progress-step" data-step="5">5</div>
                    </div>

                    <!-- Étape 1: Type de projet -->
                    <div class="etape active" data-step="1">
                        <h3 class="etape-title">Type de projet</h3>
                        <div class="question-group">
                            <label class="question-label">Quel type de travaux souhaitez-vous réaliser ?</label>
                            <div class="options-grid">
                                <label class="option-card">
                                    <input type="radio" name="type_projet" value="amenagement_combles" data-price="15000">
                                    <div class="option-price">À partir de 15 000€</div>
                                    <div class="option-title">Aménagement de combles</div>
                                    <div class="option-description">Transformation de vos combles en espace habitable</div>
                                </label>
                                <label class="option-card">
                                    <input type="radio" name="type_projet" value="charpente_neuve" data-price="25000">
                                    <div class="option-price">À partir de 25 000€</div>
                                    <div class="option-title">Charpente neuve</div>
                                    <div class="option-description">Création d'une nouvelle charpente</div>
                                </label>
                                <label class="option-card">
                                    <input type="radio" name="type_projet" value="renovation_charpente" data-price="18000">
                                    <div class="option-price">À partir de 18 000€</div>
                                    <div class="option-title">Rénovation de charpente</div>
                                    <div class="option-description">Réparation et renforcement de charpente existante</div>
                                </label>
                                <label class="option-card">
                                    <input type="radio" name="type_projet" value="pose_velux" data-price="8000">
                                    <div class="option-price">À partir de 8 000€</div>
                                    <div class="option-title">Pose de Velux</div>
                                    <div class="option-description">Installation de fenêtres de toit</div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <!-- Étape 2: Surface et dimensions -->
                    <div class="etape" data-step="2">
                        <h3 class="etape-title">Surface et dimensions</h3>
                        <div class="question-group">
                            <label class="question-label">Surface à aménager (en m²)</label>
                            <div class="options-grid">
                                <label class="option-card">
                                    <input type="radio" name="surface" value="20-40" data-multiplier="1">
                                    <div class="option-title">20 à 40 m²</div>
                                    <div class="option-description">Petite surface</div>
                                </label>
                                <label class="option-card">
                                    <input type="radio" name="surface" value="40-80" data-multiplier="1.5">
                                    <div class="option-title">40 à 80 m²</div>
                                    <div class="option-description">Surface moyenne</div>
                                </label>
                                <label class="option-card">
                                    <input type="radio" name="surface" value="80-120" data-multiplier="2">
                                    <div class="option-title">80 à 120 m²</div>
                                    <div class="option-description">Grande surface</div>
                                </label>
                                <label class="option-card">
                                    <input type="radio" name="surface" value="120+" data-multiplier="2.5">
                                    <div class="option-title">Plus de 120 m²</div>
                                    <div class="option-description">Très grande surface</div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <!-- Étape 3: Options et finitions -->
                    <div class="etape" data-step="3">
                        <h3 class="etape-title">Options et finitions</h3>
                        <div class="question-group">
                            <label class="question-label">Quelles options souhaitez-vous inclure ?</label>
                            <div class="options-grid">
                                <label class="option-card">
                                    <input type="checkbox" name="options[]" value="isolation_renforcee" data-price="3000">
                                    <div class="option-price">+3 000€</div>
                                    <div class="option-title">Isolation renforcée</div>
                                    <div class="option-description">Isolation thermique et phonique premium</div>
                                </label>
                                <label class="option-card">
                                    <input type="checkbox" name="options[]" value="electricite" data-price="2500">
                                    <div class="option-price">+2 500€</div>
                                    <div class="option-title">Installation électrique</div>
                                    <div class="option-description">Câblage et prises électriques</div>
                                </label>
                                <label class="option-card">
                                    <input type="checkbox" name="options[]" value="plomberie" data-price="4000">
                                    <div class="option-price">+4 000€</div>
                                    <div class="option-title">Plomberie</div>
                                    <div class="option-description">Arrivées d'eau et évacuations</div>
                                </label>
                                <label class="option-card">
                                    <input type="checkbox" name="options[]" value="chauffage" data-price="3500">
                                    <div class="option-price">+3 500€</div>
                                    <div class="option-title">Chauffage</div>
                                    <div class="option-description">Système de chauffage adapté</div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <!-- Étape 4: Informations complémentaires -->
                    <div class="etape" data-step="4">
                        <h3 class="etape-title">Informations complémentaires</h3>
                        <div class="question-group">
                            <label class="question-label">État actuel des combles/charpente</label>
                            <div class="options-grid">
                                <label class="option-card">
                                    <input type="radio" name="etat" value="bon" data-multiplier="1">
                                    <div class="option-title">Bon état</div>
                                    <div class="option-description">Peu de travaux préparatoires</div>
                                </label>
                                <label class="option-card">
                                    <input type="radio" name="etat" value="moyen" data-multiplier="1.2">
                                    <div class="option-title">État moyen</div>
                                    <div class="option-description">Quelques réparations nécessaires</div>
                                </label>
                                <label class="option-card">
                                    <input type="radio" name="etat" value="mauvais" data-multiplier="1.5">
                                    <div class="option-title">Mauvais état</div>
                                    <div class="option-description">Travaux de rénovation importants</div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <!-- Étape 5: Vos coordonnées -->
                    <div class="etape" data-step="5">
                        <h3 class="etape-title">Vos coordonnées</h3>
                        <div class="input-group">
                            <label>Nom *</label>
                            <input type="text" name="nom" required>
                        </div>
                        <div class="input-group">
                            <label>Prénom *</label>
                            <input type="text" name="prenom" required>
                        </div>
                        <div class="input-group">
                            <label>Email *</label>
                            <input type="email" name="email" required>
                        </div>
                        <div class="input-group">
                            <label>Téléphone</label>
                            <input type="tel" name="telephone">
                        </div>
                        <div class="input-group">
                            <label>Ville du projet</label>
                            <input type="text" name="ville">
                        </div>
                    </div>

                    <!-- Chargement -->
                    <div class="loading">
                        <div class="spinner"></div>
                        <p>Génération de votre devis en cours...</p>
                    </div>

                    <!-- Navigation -->
                    <div class="form-navigation">
                        <button type="button" class="btn-nav btn-prev" onclick="previousStep()" style="display: none;">
                            <span>← Précédent</span>
                        </button>
                        <button type="button" class="btn-nav btn-next" onclick="nextStep()">
                            <span>Suivant →</span>
                        </button>
                        <button type="button" class="btn-nav btn-generate" onclick="generateDevis()" style="display: none;">
                            <span>Générer le devis</span>
                        </button>
                    </div>
                </div>

                <!-- Panneau de résumé -->
                <div class="devis-summary">
                    <h3 class="summary-title">Résumé de votre projet</h3
                    <div id="summary-items">
                        <div class="summary-item">
                            <span class="summary-label">Type de projet :</span>
                            <span class="summary-value" id="summary-type">-</span>
                        </div>
                        <div class="summary-item">
                            <span class="summary-label">Surface :</span>
                            <span class="summary-value" id="summary-surface">-</span>
                        </div>
                        <div class="summary-item">
                            <span class="summary-label">Options :</span>
                            <span class="summary-value" id="summary-options">-</span>
                        </div>
                        <div class="summary-item">
                            <span class="summary-label">État actuel :</span>
                            <span class="summary-value" id="summary-etat">-</span>
                        </div>
                        <div class="summary-item">
                            <span class="summary-label">Prix estimé :</span>
                            <span class="summary-value price-total" id="summary-total">0 €</span>
                        </div>
                    </div>

                    <div class="download-section" id="download-section" style="display: none;">
                        <button class="btn-download" onclick="downloadDevis()">
                            Télécharger le devis PDF
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <script src="config/script-devis.js"></script>









    <?php include 'config/variable/footer.php'; ?>



    <script src="config/script.js"></script>
</body>

</html>