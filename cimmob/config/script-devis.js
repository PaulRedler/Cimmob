let currentStep = 1;
let devisData = {
    type_projet: '',
    surface: '',
    options: [],
    etat: '',
    coordonnees: {},
    prix_base: 0,
    prix_total: 0
};

// Configuration des prix
const prixConfig = {
    type_projet: {
        'amenagement_combles': { prix: 15000, label: 'Aménagement de combles' },
        'charpente_neuve': { prix: 25000, label: 'Charpente neuve' },
        'renovation_charpente': { prix: 18000, label: 'Rénovation de charpente' },
        'pose_velux': { prix: 8000, label: 'Pose de Velux' }
    },
    surface: {
        '20-40': { multiplier: 1, label: '20 à 40 m²' },
        '40-80': { multiplier: 1.5, label: '40 à 80 m²' },
        '80-120': { multiplier: 2, label: '80 à 120 m²' },
        '120+': { multiplier: 2.5, label: 'Plus de 120 m²' }
    },
    options: {
        'isolation_renforcee': { prix: 3000, label: 'Isolation renforcée' },
        'electricite': { prix: 2500, label: 'Installation électrique' },
        'plomberie': { prix: 4000, label: 'Plomberie' },
        'chauffage': { prix: 3500, label: 'Chauffage' }
    },
    etat: {
        'bon': { multiplier: 1, label: 'Bon état' },
        'moyen': { multiplier: 1.2, label: 'État moyen' },
        'mauvais': { multiplier: 1.5, label: 'Mauvais état' }
    }
};

// Charger PDF-lib au chargement de la page
let PDFLibLoaded = false;

async function loadPDFLib() {
    if (!PDFLibLoaded && !window.PDFLib) {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js';
        document.head.appendChild(script);

        await new Promise((resolve, reject) => {
            script.onload = () => {
                PDFLibLoaded = true;
                resolve();
            };
            script.onerror = reject;
        });
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', function () {
    setupEventListeners();
    updateSummary();
    loadPDFLib(); // Charger PDF-lib dès que possible
});

function setupEventListeners() {
    // Gestion des sélections radio et checkbox
    document.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(input => {
        input.addEventListener('change', function () {
            if (this.type === 'radio') {
                // Gestion de la sélection visuelle pour les radio
                document.querySelectorAll(`input[name="${this.name}"]`).forEach(radio => {
                    radio.closest('.option-card').classList.remove('selected');
                });
                this.closest('.option-card').classList.add('selected');
            } else {
                // Gestion de la sélection visuelle pour les checkbox
                this.closest('.option-card').classList.toggle('selected', this.checked);
            }

            updateDevisData();
            updateSummary();
        });
    });

    // Gestion des champs de texte
    document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"]').forEach(input => {
        input.addEventListener('input', updateDevisData);
    });
}

function updateDevisData() {
    // Type de projet
    const typeProjet = document.querySelector('input[name="type_projet"]:checked');
    if (typeProjet) {
        devisData.type_projet = typeProjet.value;
        devisData.prix_base = parseInt(typeProjet.dataset.price);
    }

    // Surface
    const surface = document.querySelector('input[name="surface"]:checked');
    if (surface) {
        devisData.surface = surface.value;
    }

    // Options
    const options = document.querySelectorAll('input[name="options[]"]:checked');
    devisData.options = Array.from(options).map(opt => opt.value);

    // État
    const etat = document.querySelector('input[name="etat"]:checked');
    if (etat) {
        devisData.etat = etat.value;
    }

    // Coordonnées
    devisData.coordonnees = {
        nom: document.querySelector('input[name="nom"]')?.value || '',
        prenom: document.querySelector('input[name="prenom"]')?.value || '',
        email: document.querySelector('input[name="email"]')?.value || '',
        telephone: document.querySelector('input[name="telephone"]')?.value || '',
        ville: document.querySelector('input[name="ville"]')?.value || ''
    };

    calculateTotal();
}

function calculateTotal() {
    let total = devisData.prix_base || 0;

    // Appliquer le multiplicateur de surface
    if (devisData.surface && prixConfig.surface[devisData.surface]) {
        total *= prixConfig.surface[devisData.surface].multiplier;
    }

    // Ajouter les options
    devisData.options.forEach(option => {
        if (prixConfig.options[option]) {
            total += prixConfig.options[option].prix;
        }
    });

    // Appliquer le multiplicateur d'état
    if (devisData.etat && prixConfig.etat[devisData.etat]) {
        total *= prixConfig.etat[devisData.etat].multiplier;
    }

    devisData.prix_total = Math.round(total);
}

function updateSummary() {
    // Type de projet
    const typeLabel = devisData.type_projet && prixConfig.type_projet[devisData.type_projet]
        ? prixConfig.type_projet[devisData.type_projet].label
        : '-';
    document.getElementById('summary-type').textContent = typeLabel;

    // Surface
    const surfaceLabel = devisData.surface && prixConfig.surface[devisData.surface]
        ? prixConfig.surface[devisData.surface].label
        : '-';
    document.getElementById('summary-surface').textContent = surfaceLabel;

    // Options
    const optionsLabels = devisData.options.length > 0
        ? devisData.options.map(opt => prixConfig.options[opt]?.label).filter(Boolean).join(', ')
        : 'Aucune';
    document.getElementById('summary-options').textContent = optionsLabels;

    // État
    const etatLabel = devisData.etat && prixConfig.etat[devisData.etat]
        ? prixConfig.etat[devisData.etat].label
        : '-';
    document.getElementById('summary-etat').textContent = etatLabel;

    // Prix total
    document.getElementById('summary-total').textContent =
        devisData.prix_total > 0 ? devisData.prix_total.toLocaleString('fr-FR') + ' €' : '0 €';
}

function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < 5) {
            currentStep++;
            showStep(currentStep);
        }
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
}

function validateCurrentStep() {
    const currentStepElement = document.querySelector(`.etape[data-step="${currentStep}"]`);

    switch (currentStep) {
        case 1:
            const typeProjet = currentStepElement.querySelector('input[name="type_projet"]:checked');
            if (!typeProjet) {
                alert('Veuillez sélectionner un type de projet');
                return false;
            }
            break;
        case 2:
            const surface = currentStepElement.querySelector('input[name="surface"]:checked');
            if (!surface) {
                alert('Veuillez sélectionner une surface');
                return false;
            }
            break;
        case 4:
            const etat = currentStepElement.querySelector('input[name="etat"]:checked');
            if (!etat) {
                alert('Veuillez indiquer l\'état actuel');
                return false;
            }
            break;
        case 5:
            const nom = currentStepElement.querySelector('input[name="nom"]').value;
            const prenom = currentStepElement.querySelector('input[name="prenom"]').value;
            const email = currentStepElement.querySelector('input[name="email"]').value;

            if (!nom || !prenom || !email) {
                alert('Veuillez remplir les champs obligatoires (nom, prénom, email)');
                return false;
            }

            // Validation email simple
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Veuillez saisir une adresse email valide');
                return false;
            }
            break;
    }
    return true;
}

function showStep(step) {
    // Masquer toutes les étapes
    document.querySelectorAll('.etape').forEach(etape => {
        etape.classList.remove('active');
    });

    // Afficher l'étape actuelle
    const currentStepElement = document.querySelector(`.etape[data-step="${step}"]`);
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }

    // Mettre à jour l'indicateur de progression
    document.querySelectorAll('.progress-step').forEach((progressStep, index) => {
        progressStep.classList.remove('active', 'completed');
        if (index + 1 < step) {
            progressStep.classList.add('completed');
        } else if (index + 1 === step) {
            progressStep.classList.add('active');
        }
    });

    // Gestion des boutons
    const prevBtn = document.querySelector('.btn-prev');
    const nextBtn = document.querySelector('.btn-next');
    const generateBtn = document.querySelector('.btn-generate');

    prevBtn.style.display = step === 1 ? 'none' : 'inline-block';
    nextBtn.style.display = step === 5 ? 'none' : 'inline-block';
    generateBtn.style.display = step === 5 ? 'inline-block' : 'none';

    // Activer le bouton de téléchargement si on est à la dernière étape
    const downloadSection = document.getElementById('download-section');
    if (step === 5 && devisData.prix_total > 0) {
        downloadSection.classList.add('active');
    }
}

function generateDevis() {
    if (!validateCurrentStep()) {
        return;
    }

    // Afficher le chargement
    const loading = document.querySelector('.loading');
    const formNavigation = document.querySelector('.form-navigation');

    loading.classList.add('active');
    formNavigation.style.display = 'none';

    // Simuler le traitement
    setTimeout(() => {
        // Sauvegarder les données
        saveDevisData();

        // Masquer le chargement
        loading.classList.remove('active');

        // Masquer le formulaire car le devis est terminé
        const simulateurForm = document.querySelector('.simulateur-form');
        simulateurForm.style.display = 'none';

        // Afficher le bouton de téléchargement
        const downloadSection = document.getElementById('download-section');
        downloadSection.style.display = 'block';

        // Modifier le résumé pour qu'il prenne toute la largeur
        const devisSummary = document.querySelector('.devis-summary');
        devisSummary.style.flex = '1';
        devisSummary.style.textAlign = 'center';

    }, 2000);
}

function saveDevisData() {
    // Créer les données à sauvegarder
    const dataToSave = {
        ...devisData,
        date_creation: new Date().toISOString(),
        numero_devis: 'SIM-' + Date.now()
    };

    // En mode réel, vous feriez un appel AJAX vers un script PHP
    // Ici, on simule la sauvegarde en stockant dans le localStorage du navigateur
    const savedQuotes = JSON.parse(localStorage.getItem('simulationsDevis') || '[]');
    savedQuotes.push(dataToSave);
    localStorage.setItem('simulationsDevis', JSON.stringify(savedQuotes));

    console.log('Données sauvegardées:', dataToSave);
}

// ========================================
// FONCTION PDF AVEC TEMPLATE
// ========================================

async function downloadDevis() {
    if (devisData.prix_total === 0) {
        alert('Veuillez d\'abord compléter la simulation');
        return;
    }

    // Afficher le loader
    const loader = showPDFLoader();

    try {
        // S'assurer que PDF-lib est chargé
        await loadPDFLib();
        const { PDFDocument, rgb } = window.PDFLib;

        // Essayer plusieurs chemins possibles pour le template
        const possiblePaths = [
            'template-devis.pdf',
            './template-devis.pdf',
            'config/template-devis.pdf',
            './config/template-devis.pdf'
        ];

        let templateResponse = null;
        let templatePath = '';

        for (const path of possiblePaths) {
            try {
                templateResponse = await fetch(path);
                if (templateResponse.ok) {
                    templatePath = path;
                    console.log(`Template trouvé à: ${path}`);
                    break;
                }
            } catch (e) {
                console.log(`Template non trouvé à: ${path}`);
                continue;
            }
        }

        if (!templateResponse || !templateResponse.ok) {
            throw new Error('Template PDF non accessible - Aucun des chemins testés ne fonctionne');
        }

        const existingPdfBytes = await templateResponse.arrayBuffer();
        const pdfDoc = await PDFDocument.load(existingPdfBytes);

        // Obtenir la première page
        const page = pdfDoc.getPage(0);
        const { width, height } = page.getSize();

        console.log(`Dimensions de la page: ${width}x${height}`);

        // Charger les polices
        const helveticaFont = await pdfDoc.embedFont('Helvetica');
        const helveticaBold = await pdfDoc.embedFont('Helvetica-Bold');

        // Remplacer le texte dans le PDF
        // Fonction pour remplacer du texte
        function replaceTextInPDF(searchText, replacementText, options = {}) {
            try {
                // Cette approche simple remplace directement dans le contenu de la page
                const textToReplace = searchText;
                const newText = String(replacementText || '');

                // Pour une approche plus robuste, on dessine par-dessus le texte existant
                // en utilisant des coordonnées approximatives basées sur votre template

                const defaultOptions = {
                    size: 10,
                    font: helveticaFont,
                    color: rgb(0, 0, 0)
                };

                const finalOptions = { ...defaultOptions, ...options };

                // Positions basées sur votre template (à ajuster selon le layout réel)
                const positions = getPositionsForText(searchText);

                if (positions.length > 0) {
                    positions.forEach(pos => {
                        // Effacer l'ancien texte en dessinant un rectangle blanc par-dessus
                        page.drawRectangle({
                            x: pos.x - 2,
                            y: pos.y - 2,
                            width: pos.width || 150,
                            height: pos.height || 12,
                            color: rgb(1, 1, 1), // Blanc
                        });

                        // Dessiner le nouveau texte
                        page.drawText(newText, {
                            x: pos.x,
                            y: pos.y,
                            ...finalOptions
                        });
                    });
                }
            } catch (error) {
                console.error(`Erreur lors du remplacement de "${searchText}":`, error);
            }
        }

        // Fonction pour obtenir les positions du texte (à personnaliser selon votre template)
        function getPositionsForText(searchText) {
            const positionsMap = {
                'client_nom': [{ x: 80, y: height - 200, width: 100, height: 12 }],
                'client_prenom': [{ x: 200, y: height - 200, width: 100, height: 12 }],
                'client_email': [{ x: 80, y: height - 220, width: 150, height: 12 }],
                'client_telephone': [{ x: 250, y: height - 220, width: 100, height: 12 }],
                'client_ville': [{ x: 80, y: height - 240, width: 120, height: 12 }],
                'projet_type': [{ x: 120, y: height - 320, width: 200, height: 12 }],
                'projet_surface': [{ x: 80, y: height - 340, width: 100, height: 12 }],
                'projet_etat': [{ x: 120, y: height - 360, width: 100, height: 12 }],
                'projet_options': [{ x: 150, y: height - 380, width: 250, height: 12 }],
                'prix_base': [{ x: 450, y: height - 440, width: 80, height: 12 }],
                'coeff_surface': [{ x: 450, y: height - 460, width: 60, height: 12 }],
                'prix_options': [{ x: 450, y: height - 480, width: 80, height: 12 }],
                'coeff_etat': [{ x: 450, y: height - 500, width: 60, height: 12 }],
                'prix_total': [{ x: 400, y: height - 540, width: 120, height: 16 }],
                'date_generation': [{ x: 450, y: height - 80, width: 100, height: 12 }]
            };

            return positionsMap[searchText] || [];
        }

        // Remplacer tous les textes
        replaceTextInPDF('date_generation', new Date().toLocaleDateString('fr-FR'));
        replaceTextInPDF('client_nom', devisData.coordonnees.nom || '');
        replaceTextInPDF('client_prenom', devisData.coordonnees.prenom || '');
        replaceTextInPDF('client_email', devisData.coordonnees.email || '');
        replaceTextInPDF('client_telephone', devisData.coordonnees.telephone || '');
        replaceTextInPDF('client_ville', devisData.coordonnees.ville || '');

        replaceTextInPDF('projet_type', prixConfig.type_projet[devisData.type_projet]?.label || '');
        replaceTextInPDF('projet_surface', prixConfig.surface[devisData.surface]?.label || '');
        replaceTextInPDF('projet_etat', prixConfig.etat[devisData.etat]?.label || '');

        const optionsText = devisData.options.length > 0
            ? devisData.options.map(opt => prixConfig.options[opt]?.label || opt).join(', ')
            : 'Aucune';
        replaceTextInPDF('projet_options', optionsText);

        replaceTextInPDF('prix_base', `${(devisData.prix_base || 0).toLocaleString('fr-FR')} €`);

        const surfaceMultiplier = prixConfig.surface[devisData.surface]?.multiplier || 1;
        replaceTextInPDF('coeff_surface', `x${surfaceMultiplier}`);

        const optionsTotal = devisData.options.reduce((total, opt) =>
            total + (prixConfig.options[opt]?.prix || 0), 0);
        replaceTextInPDF('prix_options', `${optionsTotal.toLocaleString('fr-FR')} €`);

        const etatMultiplier = prixConfig.etat[devisData.etat]?.multiplier || 1;
        replaceTextInPDF('coeff_etat', `x${etatMultiplier}`);

        // Prix total en gras et plus grand
        replaceTextInPDF('prix_total', `${devisData.prix_total.toLocaleString('fr-FR')} € TTC`, {
            size: 14,
            font: helveticaBold,
            color: rgb(0.09, 0.18, 0.47) // Couleur bleue
        });

        // Sauvegarder et télécharger
        const pdfBytes = await pdfDoc.save();

        // Créer le blob et télécharger
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `devis-cimmob-${devisData.coordonnees.nom || 'client'}-${Date.now()}.pdf`;

        // Déclencher le téléchargement
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Nettoyer
        URL.revokeObjectURL(url);

        // Cacher le loader et afficher le succès
        hidePDFLoader(loader);
        showPDFSuccess();

        console.log('PDF généré avec succès en utilisant le template:', templatePath);

    } catch (error) {
        console.error('Erreur génération PDF:', error);
        hidePDFLoader(loader);
        showPDFError(error);

        // En cas d'erreur, proposer l'ancienne méthode en fallback
        if (confirm('Erreur avec le template PDF. Voulez-vous générer un PDF basique ?')) {
            downloadDevisFallback();
        }
    }
}

// Fonction pour afficher le loader
function showPDFLoader() {
    const loader = document.createElement('div');
    loader.id = 'pdf-loader';
    loader.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            backdrop-filter: blur(5px);
        ">
            <div style="
                background: white;
                padding: 40px;
                border-radius: 15px;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                max-width: 300px;
                width: 90%;
            ">
                <div style="
                    width: 50px;
                    height: 50px;
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #172e77;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 20px;
                "></div>
                <h3 style="color: #172e77; margin-bottom: 10px;">Génération du PDF</h3>
                <p style="color: #666; margin: 0;">Veuillez patienter...</p>
            </div>
        </div>
        <style>
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    document.body.appendChild(loader);
    return loader;
}

// Fonction pour cacher le loader
function hidePDFLoader(loader) {
    if (loader && document.body.contains(loader)) {
        document.body.removeChild(loader);
    }
}

// Fonction pour afficher le succès
function showPDFSuccess() {
    const success = document.createElement('div');
    success.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 99999;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 10px;
        ">
            <span style="font-size: 20px;">✓</span>
            <div>
                <strong>PDF généré avec succès !</strong><br>
                <small>Le téléchargement a commencé</small>
            </div>
        </div>
    `;
    document.body.appendChild(success);

    setTimeout(() => {
        if (document.body.contains(success)) {
            document.body.removeChild(success);
        }
    }, 4000);
}

// Fonction pour afficher les erreurs
function showPDFError(error) {
    const errorDiv = document.createElement('div');
    let errorMessage = 'Une erreur est survenue lors de la génération du PDF';

    if (error.message.includes('Template PDF non accessible')) {
        errorMessage = 'Le template PDF n\'est pas trouvé. Vérifiez que le fichier template-devis.pdf est accessible.';
    } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Impossible de charger le template PDF. Vérifiez le chemin du fichier.';
    }

    errorDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 99999;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            max-width: 350px;
        ">
            <strong>Erreur PDF</strong><br>
            <small>${errorMessage}</small>
        </div>
    `;
    document.body.appendChild(errorDiv);

    setTimeout(() => {
        if (document.body.contains(errorDiv)) {
            document.body.removeChild(errorDiv);
        }
    }, 6000);
}

// Fonction de fallback (méthode jsPDF simple)
function downloadDevisFallback() {
    console.log('Utilisation de la méthode de fallback...');

    if (!window.jsPDF) {
        alert('Impossible de générer le PDF. Veuillez réessayer plus tard.');
        return;
    }

    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Version simplifiée pour le fallback
        doc.setFontSize(20);
        doc.text('CIMMOB - SIMULATION DEVIS', 105, 20, { align: 'center' });

        doc.setFontSize(12);
        doc.text(`Nom: ${devisData.coordonnees.nom || ''}`, 20, 50);
        doc.text(`Prénom: ${devisData.coordonnees.prenom || ''}`, 20, 65);
        doc.text(`Email: ${devisData.coordonnees.email || ''}`, 20, 80);
        doc.text(`Téléphone: ${devisData.coordonnees.telephone || ''}`, 20, 95);
        doc.text(`Ville: ${devisData.coordonnees.ville || ''}`, 20, 110);

        doc.text(`Projet: ${prixConfig.type_projet[devisData.type_projet]?.label || ''}`, 20, 130);
        doc.text(`Surface: ${prixConfig.surface[devisData.surface]?.label || ''}`, 20, 145);
        doc.text(`État: ${prixConfig.etat[devisData.etat]?.label || ''}`, 20, 160);

        const optionsText = devisData.options.length > 0
            ? devisData.options.map(opt => prixConfig.options[opt]?.label || opt).join(', ')
            : 'Aucune';
        doc.text(`Options: ${optionsText}`, 20, 175);

        doc.setFontSize(16);
        doc.text(`Prix total: ${devisData.prix_total.toLocaleString('fr-FR')} € TTC`, 20, 200);

        const fileName = `devis-fallback-${devisData.coordonnees.nom || 'client'}-${Date.now()}.pdf`;
        doc.save(fileName);

        showPDFSuccess();
    } catch (error) {
        console.error('Erreur fallback PDF:', error);
        alert('Impossible de générer le PDF. Veuillez contacter le support.');
    }
}