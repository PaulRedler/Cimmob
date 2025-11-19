// SLIDER CORRIGÉ - Gestion des transitions avec zoom plus important
const slides = document.querySelectorAll('.slide');
let current = 0;
let isTransitioning = false; // Empêche les transitions multiples

// Initialiser toutes les images avec les bonnes valeurs par défaut
function initializeSlides() {
    slides.forEach((slide, index) => {
        slide.style.opacity = '0';
        slide.style.transform = 'scale(1.0)'; // Zoom initial identique
        slide.style.zIndex = '0';
        slide.classList.remove('active');
    });

    // Activer la première image
    if (slides[current]) {
        slides[current].classList.add('active');
        slides[current].style.opacity = '1';
        slides[current].style.zIndex = '1';
        slides[current].style.transform = 'scale(1.2)'; // Zoom final légèrement réduit
    }
}

// Ajouter la première image active au chargement
window.addEventListener('load', () => {
    initializeSlides();
});

function showNextSlide() {
    // Empêcher les transitions multiples simultanées
    if (isTransitioning) return;
    isTransitioning = true;

    const previous = current;
    current = (current + 1) % slides.length;

    // Vérifier que les éléments existent
    if (!slides[previous] || !slides[current]) {
        isTransitioning = false;
        return;
    }

    // Préparer la nouvelle image
    slides[current].style.opacity = '0';
    slides[current].style.transform = 'scale(1.0)'; // Zoom de départ
    slides[current].style.zIndex = '2';
    slides[current].classList.add('active');

    // Forcer un reflow pour s'assurer que les styles sont appliqués
    slides[current].offsetHeight;

    // Démarrer la transition de la nouvelle image
    slides[current].style.transition = 'opacity 1s ease-in-out, transform 10s linear';
    slides[current].style.opacity = '1';
    slides[current].style.transform = 'scale(1.2)'; // Zoom final ajusté

    // Faire disparaître l'ancienne image
    slides[previous].style.transition = 'opacity 1s ease-in-out';
    slides[previous].style.opacity = '0';

    // Nettoyer après la transition
    setTimeout(() => {
        // Remettre l'ancienne image à zéro
        slides[previous].classList.remove('active');
        slides[previous].style.zIndex = '0';
        slides[previous].style.transform = 'scale(1.0)'; // Remise à zéro
        slides[previous].style.transition = '';

        // Ajuster le z-index de la nouvelle image
        slides[current].style.zIndex = '1';

        // Autoriser les nouvelles transitions
        isTransitioning = false;
    }, 1100); // Légèrement plus long que la transition (1s)
}

// Lancer le slider toutes les 10 secondes
setInterval(showNextSlide, 10000);

// MENU BURGER CORRIGÉ - Animation croix parfaite
const mobileMenu = document.getElementById('mobile-menu');
const menu = document.querySelector('.menu');

if (mobileMenu && menu) {
    mobileMenu.addEventListener('click', () => {
        const isActive = menu.classList.contains('active');

        // Basculer la classe active du menu
        menu.classList.toggle('active');

        // Gérer l'animation des barres du burger
        const spans = mobileMenu.querySelectorAll('span');

        if (!isActive) {
            // Menu s'ouvre - transformer en X parfait
            mobileMenu.classList.add('burger-active');

            spans.forEach((span, index) => {
                if (index === 0) {
                    // Barre du haut : rotation 45° et déplacement vers le centre
                    span.style.transform = 'rotate(45deg) translate(6px, 6px)';
                    span.style.transformOrigin = 'center';
                } else if (index === 1) {
                    // Barre du milieu : disparition
                    span.style.opacity = '0';
                    span.style.transform = 'scale(0)';
                } else if (index === 2) {
                    // Barre du bas : rotation -45° et déplacement vers le centre
                    span.style.transform = 'rotate(-45deg) translate(6px, -6px)';
                    span.style.transformOrigin = 'center';
                }
            });

            // Animer les éléments du menu à l'ouverture
            const menuItems = document.querySelectorAll('.menu li');
            menuItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-20px)';

                setTimeout(() => {
                    item.style.transition = 'all 0.3s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 100 + 150);
            });
        } else {
            // Menu se ferme - retour à l'état normal
            mobileMenu.classList.remove('burger-active');

            spans.forEach((span) => {
                span.style.transform = '';
                span.style.opacity = '';
                span.style.transformOrigin = '';
            });
        }
    });

    // Fermer le menu en cliquant sur un lien
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768 && menu.classList.contains('active')) {
                menu.classList.remove('active');
                mobileMenu.classList.remove('burger-active');

                // Remettre le burger à l'état normal
                const spans = mobileMenu.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = '';
                    span.style.opacity = '';
                    span.style.transformOrigin = '';
                });
            }
        });
    });
}

// Fermer le menu en cliquant à l'extérieur (optionnel)
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 &&
        menu && menu.classList.contains('active') &&
        !mobileMenu.contains(e.target) &&
        !menu.contains(e.target)) {

        menu.classList.remove('active');
        mobileMenu.classList.remove('burger-active');

        const spans = mobileMenu.querySelectorAll('span');
        spans.forEach(span => {
            span.style.transform = '';
            span.style.opacity = '';
            span.style.transformOrigin = '';
        });
    }
});

// Menu sticky intelligent
class StickyMenu {
    constructor() {
        this.menu = document.querySelector('.main-menu');
        this.spacer = this.createSpacer();
        this.lastScrollTop = 0;
        this.isSticky = false;
        this.scrollThreshold = 300; // AUGMENTÉ - apparaît plus tard quand on descend
        this.hideThreshold = 200; // Disparaît plus tôt quand on remonte

        this.init();
    }

    createSpacer() {
        // Créer un élément espaceur pour éviter le saut de contenu
        const spacer = document.createElement('div');
        spacer.className = 'sticky-spacer';
        this.menu.parentNode.insertBefore(spacer, this.menu.nextSibling);
        return spacer;
    }

    init() {
        // Démarrer la surveillance du scroll
        this.handleScroll();
        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

        // Détecter le redimensionnement pour recalculer
        window.addEventListener('resize', () => this.handleResize(), { passive: true });
    }

    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollDirection = scrollTop > this.lastScrollTop ? 'down' : 'up';

        // Détecter si on doit activer le mode sticky (seuil plus élevé)
        if (scrollTop > this.scrollThreshold && !this.isSticky) {
            this.activateSticky();
        }
        // Détecter si on doit désactiver le mode sticky (seuil plus bas)
        else if (scrollTop <= this.hideThreshold && this.isSticky) {
            this.deactivateSticky();
        }

        this.lastScrollTop = scrollTop;
    }

    activateSticky() {
        this.isSticky = true;
        this.menu.classList.add('sticky');
        this.spacer.classList.add('active');

        // Petit délai pour l'animation
        setTimeout(() => {
            this.menu.style.transform = 'translateY(0)';
        }, 50);

        // Effet sonore visuel (optionnel)
        this.addRippleEffect();
    }

    deactivateSticky() {
        this.isSticky = false;

        // Animation de sortie
        this.menu.style.transform = 'translateY(-5px)';

        setTimeout(() => {
            this.menu.classList.remove('sticky');
            this.spacer.classList.remove('active');
            this.menu.style.transform = '';
        }, 200);
    }

    handleResize() {
        // Recalculer les positions si nécessaire
        if (this.isSticky) {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            if (scrollTop <= this.hideThreshold) {
                this.deactivateSticky();
            }
        }
    }

    createParticleEffect() {
        // Créer plusieurs particules qui s'échappent du menu
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                top: 50%;
                left: ${20 + (i * 10)}%;
                width: 4px;
                height: 4px;
                background: rgba(255, 209, 102, 0.8);
                border-radius: 50%;
                pointer-events: none;
                z-index: 100;
            `;

            this.menu.appendChild(particle);

            // Animer chaque particule
            const angle = (i * 45) - 180; // Répartir sur 360°
            const distance = 100 + Math.random() * 50;
            const duration = 800 + Math.random() * 400;

            particle.animate([
                {
                    transform: 'translate(-50%, -50%) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(-50%, -50%) translate(${Math.cos(angle * Math.PI / 180) * distance}px, ${Math.sin(angle * Math.PI / 180) * distance}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: duration,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                particle.remove();
            };
        }
    }

    addRippleEffect() {
        // Effet de vague subtil quand le menu devient sticky
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 0;
        `;

        this.menu.appendChild(ripple);

        // Animer l'effet
        ripple.animate([
            { width: '0px', height: '0px', opacity: 1 },
            { width: '800px', height: '800px', opacity: 0 }
        ], {
            duration: 600,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            ripple.remove();
        };
    }
}

// NOUVEAU SYSTÈME D'ANIMATIONS AU SCROLL
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            root: null,
            rootMargin: '-50px 0px -50px 0px', // Se déclenche quand 50px de l'élément sont visibles
            threshold: 0.1 // 10% de l'élément doit être visible
        };

        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            this.observerOptions
        );

        this.init();
    }

    disableAutoAnimations() {
        // Supprimer les animations CSS automatiques en ajoutant une classe
        const elementsToDisable = [
            '.intro-text',
            '.atout-card',
            '.certification-card',
            '.transformation-combles',
            '.contact-container .Logo',
            '.contact-section .contact-title',
            '.contact-section .contact-description',
            '.contact-section .contact-btn-new',
            '.contact-section .gallery-item',
            '.nos-atouts .atout-card',
            '.nos-certifications .certification-card'
        ];

        elementsToDisable.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                element.classList.add('scroll-animation-disabled');
                // Masquer immédiatement les éléments de certaines sections
                if (selector.includes('.contact-section')) {
                    element.style.opacity = '0';
                    element.style.visibility = 'hidden';
                }
                // Masquer les cartes atouts et certifications
                if (selector.includes('.atout-card') || selector.includes('.certification-card')) {
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(50px)';
                }
            });
        });
    }

    init() {
        // Désactiver toutes les animations CSS automatiques
        this.disableAutoAnimations();

        // Observer les sections qui ont des animations
        this.observeAnimatedElements();


    }

    disableAutoAnimations() {
        // Supprimer les animations CSS automatiques en ajoutant une classe
        const elementsToDisable = [
            '.intro-text',
            '.atout-card',
            '.certification-card',
            '.transformation-combles',
            '.contact-container .Logo'
        ];

        elementsToDisable.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                element.classList.add('scroll-animation-disabled');
            });
        });
    }

    observeAnimatedElements() {
        // Observer les différentes sections
        const sectionsToObserve = [
            { selector: '.intro-section', animation: 'intro-section' },
            { selector: '.amenagement-combles', animation: 'combles' },
            { selector: '.transformation-combles', animation: 'transformation' },
            { selector: '.nos-atouts', animation: 'atouts' },
            { selector: '.nos-certifications', animation: 'certifications' },
            { selector: '.contact-section', animation: 'contact-section' }
        ];

        sectionsToObserve.forEach(section => {
            const element = document.querySelector(section.selector);
            if (element) {
                element.setAttribute('data-animation', section.animation);
                this.observer.observe(element);
            }
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const animationType = entry.target.getAttribute('data-animation');
                this.triggerAnimation(entry.target, animationType);
                entry.target.classList.add('animated'); // Éviter de répéter l'animation
            }
        });
    }

    triggerAnimation(element, type) {
        switch (type) {
            case 'intro-section':
                this.animateIntroSection(element);
                break;
            case 'certifications':
                this.animateCertifications(element);
                break;
            case 'combles':
                this.animateCombles(element);
                break;
            case 'transformation':
                this.animateTransformation(element);
                break;
            case 'atouts':
                this.animateAtouts(element);
                break;
            case 'contact-section':
                this.animateContactSection(element);
                break;
        }
    }

    animateIntroText(element) {
        // Animer le texte d'introduction
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });

        // Animer le soulignement
        setTimeout(() => {
            element.classList.add('show-underline');
        }, 500);
    }




    animateIntroSection(element) {
        const introText = element.querySelector('.intro-text');
        const introMap = element.querySelector('.intro-map');

        if (introText) {
            introText.classList.add('animated');
        }

        if (introMap) {
            setTimeout(() => {
                introMap.classList.add('animated');
            }, 200);
        }
    }




    animateCertifications(element) {
        const cards = element.querySelectorAll('.certification-card');
        const title = element.querySelector('.certifications-header h2');
        const subtitle = element.querySelector('.certifications-subtitle');

        // Animer le titre - durée rallongée
        if (title) {
            title.style.opacity = '0';
            title.style.transform = 'translateY(-30px)';
            title.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Augmenté de 0.8s à 1.2s

            setTimeout(() => {
                title.style.opacity = '1';
                title.style.transform = 'translateY(0)';
            }, 150); // Délai initial légèrement augmenté
        }

        // Animer le sous-titre - durée rallongée
        if (subtitle) {
            subtitle.style.opacity = '0';
            subtitle.style.transform = 'translateY(20px)';
            subtitle.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Augmenté de 0.8s à 1.2s

            setTimeout(() => {
                subtitle.style.opacity = '1';
                subtitle.style.transform = 'translateY(0)';
            }, 300); // Délai augmenté de 200 à 300ms
        }

        // Animer les cartes avec plus de délai et durée plus longue
        cards.forEach((card, index) => {
            // Réinitialiser les styles pour s'assurer que l'animation fonctionne
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) scale(0.9)';
            card.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Augmenté de 0.6s à 1.2s

            // Animer avec délai échelonné plus important
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, index * 250 + 600); // Délai entre cartes augmenté de 150ms à 250ms, délai initial de 400ms à 600ms
        });
    }

    animateTransformation(element) {
        const title = element.querySelector('.transformation-title');
        const text = element.querySelector('.transformation-text');
        const floatingCards = element.querySelectorAll('.floating-card');

        // Désactiver l'animation CSS automatique - durée rallongée
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'all 1.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Augmenté de 1.2s à 1.6s

        // Animer la section principale avec délai augmenté
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 400); // Délai augmenté de 300ms à 400ms

        // Animer le titre avec son soulignement - durée rallongée
        if (title) {
            const titleAfter = window.getComputedStyle(title, '::after');
            title.style.opacity = '0';
            title.style.transform = 'translateX(-50px)';
            title.style.transition = 'all 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Augmenté de 1s à 1.4s

            setTimeout(() => {
                title.style.opacity = '1';
                title.style.transform = 'translateX(0)';

                // Déclencher l'animation du soulignement avec délai augmenté
                setTimeout(() => {
                    title.classList.add('title-underline-animated');
                }, 1400); // Augmenté de 1000ms à 1400ms
            }, 700); // Délai augmenté de 500ms à 700ms
        }

        // Animer le texte - durée rallongée
        if (text) {
            text.style.opacity = '0';
            text.style.transform = 'translateY(30px)';
            text.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Augmenté de 0.8s à 1.2s

            setTimeout(() => {
                text.style.opacity = '1';
                text.style.transform = 'translateY(0)';
            }, 1300); // Délai augmenté de 1000ms à 1300ms
        }

        // Animer les cartes flottantes une par une avec plus de délai
        floatingCards.forEach((card, index) => {
            // Sauvegarder les styles originaux
            const originalTransform = window.getComputedStyle(card).transform;
            const originalRotation = card.style.transform || '';

            // État initial pour l'animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(100px) scale(0.8) rotate(0deg)';
            card.style.transition = 'all 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'; // Augmenté de 0.8s à 1.2s

            setTimeout(() => {
                card.style.opacity = '1';
                // Restaurer la rotation originale de chaque carte
                const rotations = ['rotate(-5deg)', 'rotate(8deg)', 'rotate(-3deg)', 'rotate(4deg)'];
                card.style.transform = `translateY(0) scale(1) ${rotations[index] || 'rotate(0deg)'}`;

            }, index * 600 + 1400); // Délai entre cartes augmenté de 400ms à 600ms, délai initial de 1000ms à 1400ms
        });

        // Effet spécial : faire pulsser légèrement toute la section après l'animation - délai augmenté
        setTimeout(() => {
            element.style.transform = 'translateY(0) scale(1.01)';
            setTimeout(() => {
                element.style.transform = 'translateY(0) scale(1)';
            }, 400); // Durée du pulse augmentée de 300ms à 400ms
        }, 3000); // Délai total augmenté de 2000ms à 3000ms
    }
    animateAtouts(element) {
        const cards = element.querySelectorAll('.atout-card');
        const title = element.querySelector('h2'); // Changé de h1 à h2
        const subtitle = element.querySelector('.subtitle');

        // Animer le titre en premier - durée rallongée
        if (title) {
            title.style.opacity = '0';
            title.style.transform = 'translateY(-30px)';
            title.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Augmenté de 0.8s à 1.2s

            setTimeout(() => {
                title.style.opacity = '1';
                title.style.transform = 'translateY(0)';
            }, 150); // Délai initial légèrement augmenté
        }

        // Animer le sous-titre - durée rallongée
        if (subtitle) {
            subtitle.style.opacity = '0';
            subtitle.style.transform = 'translateY(20px)';
            subtitle.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Augmenté de 0.8s à 1.2s

            setTimeout(() => {
                subtitle.style.opacity = '1';
                subtitle.style.transform = 'translateY(0)';
            }, 300); // Délai augmenté de 200 à 300ms
        }

        // Animer les cartes avec plus de délai et durée plus longue
        cards.forEach((card, index) => {
            // Réinitialiser les styles
            card.style.opacity = '0';
            card.style.transform = 'translateY(60px) rotateX(15deg)';
            card.style.transition = 'all 1.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'; // Augmenté de 0.8s à 1.4s

            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) rotateX(0deg)';
            }, index * 350 + 600); // Délai entre cartes augmenté de 200ms à 350ms, délai initial de 400ms à 600ms
        });
    }

    animateCombles(element) {
        const title = element.querySelector('.combles-title');
        const text = element.querySelector('.combles-text');
        const location = element.querySelector('.combles-location');
        const cards = element.querySelectorAll('.visual-card');

        // Animer le titre - durée un peu plus réduite
        if (title) {
            title.style.opacity = '0';
            title.style.transform = 'translateX(-50px)';
            title.style.transition = 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Réduit de 0.8s à 0.7s
            setTimeout(() => {
                title.style.opacity = '1';
                title.style.transform = 'translateX(0)';
            }, 120); // Délai réduit de 150ms à 120ms
        }

        // Animer le texte - durée un peu plus réduite
        if (text) {
            text.style.opacity = '0';
            text.style.transform = 'translateY(30px)';
            text.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Réduit de 0.7s à 0.6s
            setTimeout(() => {
                text.style.opacity = '1';
                text.style.transform = 'translateY(0)';
            }, 250); // Délai réduit de 300ms à 250ms
        }

        // Animer la localisation - durée un peu plus réduite
        if (location) {
            location.style.opacity = '0';
            location.style.transform = 'scale(0.8)';
            location.style.transition = 'all 0.45s cubic-bezier(0.68, -0.55, 0.265, 1.55)'; // Réduit de 0.5s à 0.45s
            setTimeout(() => {
                location.style.opacity = '1';
                location.style.transform = 'scale(1)';
            }, 380); // Délai réduit de 450ms à 380ms
        }

        // Animer les cartes visuelles - garder les délais originaux
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) rotate(0deg)';
            card.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)'; // Durée originale maintenue

            setTimeout(() => {
                card.style.opacity = '1';
                // Restaurer la rotation originale de chaque carte
                const rotations = ['-5deg', '8deg', '-3deg'];
                card.style.transform = `translateY(0) rotate(${rotations[index] || '0deg'})`;
            }, index * 150 + 800); // Délais originaux maintenus : 150ms entre cartes, délai initial 800ms
        });
    }

    animateContactSection(element) {
        const title = element.querySelector('.contact-title');
        const description = element.querySelector('.contact-description');
        const button = element.querySelector('.contact-btn-new');
        const galleryItems = element.querySelectorAll('.gallery-item');
        const galleryImages = element.querySelectorAll('.gallery-image');

        // Masquer tous les éléments immédiatement
        [title, description, button, ...galleryItems].forEach(el => {
            if (el) {
                el.style.visibility = 'visible';
                el.style.opacity = '0';
                // Position initiale pour l'animation
                if (el === title || el === description) {
                    el.style.transform = 'translateX(-50px)';
                } else if (el === button) {
                    el.style.transform = 'translateY(30px) scale(0.8)';
                } else {
                    el.style.transform = 'translateY(50px) scale(0.95)';
                }
            }
        });

        // Fonction pour démarrer les animations après chargement des images
        const startAnimations = () => {
            // Animation du titre
            if (title) {
                title.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

                setTimeout(() => {
                    title.style.opacity = '1';
                    title.style.transform = 'translateX(0)';
                }, 100);
            }

            // Animation de la description
            if (description) {
                description.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

                setTimeout(() => {
                    description.style.opacity = '1';
                    description.style.transform = 'translateX(0)';
                }, 300);
            }

            // Animation du bouton
            if (button) {
                button.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';

                setTimeout(() => {
                    button.style.opacity = '1';
                    button.style.transform = 'translateY(0) scale(1)';
                }, 500);
            }

            // Animation des cartes de la galerie - délais très espacés pour disposition 3+1
            console.log('💳 Nombre de cartes trouvées :', galleryItems.length);

            galleryItems.forEach((item, index) => {
                // Délais spéciaux : plus grand écart avant la 4e carte
                let delay;
                if (index === 0) delay = 400;      // Carte 1: 700ms
                else if (index === 1) delay = 600; // Carte 2: 1100ms (+400ms)
                else if (index === 2) delay = 1000; // Carte 3: 1500ms (+400ms)
                else if (index === 3) delay = 1700; // Carte 4: 2200ms (+700ms) - grand écart

                console.log(`🎯 Carte ${index + 1} - Délai: ${delay}ms`);

                item.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

                setTimeout(() => {
                    console.log(`✨ Animation carte ${index + 1}`);
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0) scale(1)';
                }, delay);
            });
        };

        // Attendre le chargement des images WebP
        const imagePromises = Array.from(galleryImages).map(img => {
            return new Promise((resolve) => {
                if (img.complete && img.naturalWidth > 0) {
                    resolve();
                } else {
                    const handleLoad = () => {
                        img.removeEventListener('load', handleLoad);
                        img.removeEventListener('error', handleLoad);
                        resolve();
                    };

                    img.addEventListener('load', handleLoad, { once: true });
                    img.addEventListener('error', handleLoad, { once: true });

                    // Timeout de sécurité plus court
                    setTimeout(() => {
                        img.removeEventListener('load', handleLoad);
                        img.removeEventListener('error', handleLoad);
                        resolve();
                    }, 2000);
                }
            });
        });

        // Démarrer les animations une fois que tout est prêt
        Promise.all(imagePromises).then(() => {
            // Petit délai pour s'assurer que tout est en place
            requestAnimationFrame(() => {
                setTimeout(startAnimations, 50);
            });
        });
    }
}

// Initialiser le menu sticky quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    new StickyMenu();
    new ScrollAnimations(); // Initialiser le système d'animations au scroll
});

// Fonction pour fermer le menu mobile en cliquant sur un lien
document.addEventListener('DOMContentLoaded', () => {
    const menuLinks = document.querySelectorAll('.menu a');
    const mobileMenuToggle = document.getElementById('mobile-menu');
    const menu = document.querySelector('.menu');

    if (menuLinks && mobileMenuToggle && menu) {
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768 && menu.classList.contains('active')) {
                    menu.classList.remove('active');

                    // Remettre le burger à l'état normal
                    const spans = mobileMenuToggle.querySelectorAll('span');
                    spans.forEach(span => {
                        span.style.transform = '';
                        span.style.opacity = '';
                    });
                }
            });
        });
    }
});






















/* 
 * JavaScript pour gérer les 3 carousels avec support tactile complet
 * Fonctionnalités :
 * - Swipe gauche/droite sur mobile
 * - Drag & drop sur desktop
 * - Lightbox avec navigation tactile
 * - Feedback visuel pendant le glissement
 */
class CharpenteCarousel {
    constructor(wrapper, index) {
        this.wrapper = wrapper;
        this.track = wrapper.querySelector('.charpente-carousel-track');
        this.items = wrapper.querySelectorAll('.charpente-carousel-item');
        this.prevBtn = wrapper.querySelector('.charpente-carousel-prev');
        this.nextBtn = wrapper.querySelector('.charpente-carousel-next');
        this.indicators = wrapper.querySelectorAll('.charpente-indicator');
        this.currentSlideSpan = wrapper.querySelector('.current-slide');
        this.totalSlidesSpan = wrapper.querySelector('.total-slides');
        this.images = wrapper.querySelectorAll('.charpente-carousel-item img');

        this.currentIndex = 0;
        this.totalSlides = this.items.length;

        // Variables pour la gestion tactile
        this.startX = 0;
        this.currentX = 0;
        this.isDragging = false;
        this.minSwipeDistance = 50; // Distance minimale pour déclencher un swipe

        this.init();
    }

    init() {
        // Mise à jour du compteur
        this.totalSlidesSpan.textContent = this.totalSlides;
        this.updateCounter();

        // Event listeners pour navigation par boutons
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Indicateurs
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });

        // Lightbox sur clic des images - désactiver navigation automatique sur mobile
        this.images.forEach((img, index) => {
            img.addEventListener('click', (e) => {
                // Empêcher la navigation automatique si on est sur mobile
                if (this.isMobile()) {
                    // Garder l'index actuel sans changer
                    openLightbox(img.src, this, this.currentIndex);
                } else {
                    openLightbox(img.src, this, index);
                }
            });
        });

        // Ajouter les événements tactiles
        this.initTouchEvents();
    }

    // Initialisation des événements tactiles
    initTouchEvents() {
        // Events pour le touch/swipe
        this.track.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
        this.track.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
        this.track.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });

        // Curseur de grab pour indiquer que c'est déplaçable (sans fonctionnalité)
        this.track.style.cursor = 'default';
    }

    // Gestion du début du touch
    handleTouchStart(e) {
        this.startX = e.touches[0].clientX;
        this.isDragging = true;
        this.track.style.transition = 'none';
    }

    // Gestion du mouvement du touch
    handleTouchMove(e) {
        if (!this.isDragging) return;

        this.currentX = e.touches[0].clientX;
        const diffX = this.currentX - this.startX;

        // Empêcher le scroll horizontal de la page
        if (Math.abs(diffX) > 10) {
            e.preventDefault();
        }

        // Effet visuel de glissement
        const currentTransform = -this.currentIndex * 100;
        const dragPercentage = (diffX / this.track.offsetWidth) * 100;
        this.track.style.transform = `translateX(${currentTransform + dragPercentage}%)`;
    }

    // Gestion de la fin du touch
    handleTouchEnd(e) {
        if (!this.isDragging) return;

        this.isDragging = false;
        this.track.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        const diffX = this.currentX - this.startX;

        // Déterminer la direction du swipe
        if (Math.abs(diffX) > this.minSwipeDistance) {
            if (diffX > 0) {
                // Swipe vers la droite - image précédente
                this.previousSlide();
            } else {
                // Swipe vers la gauche - image suivante
                this.nextSlide();
            }
        } else {
            // Retour à la position actuelle si le swipe n'est pas assez long
            this.updateSlider();
        }

        this.startX = 0;
        this.currentX = 0;
    }

    // Détection si on est sur mobile
    isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
            ('ontouchstart' in window) ||
            (window.innerWidth <= 768);
    }

    updateSlider() {
        const translateX = -this.currentIndex * 100;
        this.track.style.transform = `translateX(${translateX}%)`;

        // Mise à jour des indicateurs
        this.indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentIndex);
        });

        this.updateCounter();
    }

    updateCounter() {
        this.currentSlideSpan.textContent = this.currentIndex + 1;
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
        this.updateSlider();
    }

    previousSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlider();
    }

    goToSlide(index) {
        this.currentIndex = index;
        this.updateSlider();
    }
}

// Variables globales pour le lightbox avec support tactile
let currentLightboxCarousel = null;
let currentLightboxIndex = 0;
let lightboxStartX = 0;
let lightboxCurrentX = 0;
let lightboxIsDragging = false;

// Fonctions du lightbox avec support tactile
function openLightbox(imgSrc, carousel, imageIndex) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCurrent = document.getElementById('lightbox-current');
    const lightboxTotal = document.getElementById('lightbox-total');

    // Stocker les références
    currentLightboxCarousel = carousel;
    currentLightboxIndex = imageIndex;

    // Mettre à jour l'affichage
    lightboxImg.src = imgSrc;
    lightboxCurrent.textContent = imageIndex + 1;
    lightboxTotal.textContent = carousel.totalSlides;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Ajouter les événements tactiles au lightbox
    initLightboxTouchEvents();
}

function initLightboxTouchEvents() {
    const lightboxImg = document.getElementById('lightbox-img');

    // Touch events seulement (pas de mouse events pour desktop)
    lightboxImg.addEventListener('touchstart', handleLightboxTouchStart, { passive: true });
    lightboxImg.addEventListener('touchmove', handleLightboxTouchMove, { passive: false });
    lightboxImg.addEventListener('touchend', handleLightboxTouchEnd, { passive: true });
}

function handleLightboxTouchStart(e) {
    lightboxStartX = e.touches[0].clientX;
    lightboxIsDragging = true;
}

function handleLightboxTouchMove(e) {
    if (!lightboxIsDragging) return;

    lightboxCurrentX = e.touches[0].clientX;
    const diffX = lightboxCurrentX - lightboxStartX;

    // Empêcher le scroll si on fait un swipe horizontal
    if (Math.abs(diffX) > 10) {
        e.preventDefault();
    }
}

function handleLightboxTouchEnd(e) {
    if (!lightboxIsDragging) return;

    lightboxIsDragging = false;
    const diffX = lightboxCurrentX - lightboxStartX;

    if (Math.abs(diffX) > 50) { // 50px minimum de swipe
        if (diffX > 0) {
            // Swipe vers la droite - image précédente
            navigateLightbox('prev');
        } else {
            // Swipe vers la gauche - image suivante
            navigateLightbox('next');
        }
    }

    lightboxStartX = 0;
    lightboxCurrentX = 0;
}

// Fonctions lightbox simplifiées - pas de drag sur desktop
function handleLightboxMouseStart(e) {
    // Fonction supprimée - pas de drag sur desktop
}

function handleLightboxMouseMove(e) {
    // Fonction supprimée - pas de drag sur desktop  
}

function handleLightboxMouseEnd(e) {
    // Fonction supprimée - pas de drag sur desktop
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    lightbox.classList.remove('active');
    document.body.style.overflow = '';

    // Nettoyer uniquement les événements tactiles (pas de mouse events)
    lightboxImg.removeEventListener('touchstart', handleLightboxTouchStart);
    lightboxImg.removeEventListener('touchmove', handleLightboxTouchMove);
    lightboxImg.removeEventListener('touchend', handleLightboxTouchEnd);

    // Nettoyer les références
    currentLightboxCarousel = null;
    currentLightboxIndex = 0;
}

function navigateLightbox(direction) {
    if (!currentLightboxCarousel) return;

    const totalSlides = currentLightboxCarousel.totalSlides;

    if (direction === 'next') {
        currentLightboxIndex = (currentLightboxIndex + 1) % totalSlides;
    } else if (direction === 'prev') {
        currentLightboxIndex = (currentLightboxIndex - 1 + totalSlides) % totalSlides;
    }

    // Mettre à jour l'image et les infos
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCurrent = document.getElementById('lightbox-current');
    const newImageSrc = currentLightboxCarousel.images[currentLightboxIndex].src;

    lightboxImg.src = newImageSrc;
    lightboxCurrent.textContent = currentLightboxIndex + 1;
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function () {
    // Initialisation des carousels
    const carouselWrappers = document.querySelectorAll('.charpente-carousel-wrapper');
    carouselWrappers.forEach((wrapper, index) => {
        new CharpenteCarousel(wrapper, index);
    });

    // Initialisation du lightbox
    const lightboxClose = document.getElementById('lightbox-close');
    const lightbox = document.getElementById('lightbox');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    if (lightboxClose && lightbox && lightboxPrev && lightboxNext) {
        // Event listeners pour fermer le lightbox
        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Navigation dans le lightbox
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox('prev');
        });

        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox('next');
        });

        // Fermer avec la touche Escape et naviguer avec les flèches
        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('active')) {
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowLeft') {
                    navigateLightbox('prev');
                } else if (e.key === 'ArrowRight') {
                    navigateLightbox('next');
                }
            }
        });
    }
});