// ZEVS INCORPORATED - Main JavaScript with Multi-language Support (EN/FR/ES)

document.addEventListener('DOMContentLoaded', function() {
    // Language Management
    const LanguageManager = {
        currentLang: localStorage.getItem('zevs-language') || 'en',
        
        init() {
            this.setLanguage(this.currentLang);
            this.setupLanguageSwitchers();
        },
        
        setLanguage(lang) {
            this.currentLang = lang;
            localStorage.setItem('zevs-language', lang);
            document.documentElement.lang = lang;
            
            // Update all elements with data-en, data-fr, and data-es attributes
            const elements = document.querySelectorAll('[data-en][data-fr]');
            elements.forEach(el => {
                const text = el.getAttribute(`data-${lang}`);
                if (text) {
                    if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                        el.placeholder = text;
                    } else if (text.includes('<')) {
                        el.innerHTML = text;
                    } else {
                        el.textContent = text;
                    }
                }
            });
            
            // Handle inputs with data-placeholder attributes
            const inputs = document.querySelectorAll('input[data-placeholder-en]');
            inputs.forEach(input => {
                const placeholder = input.getAttribute(`data-placeholder-${lang}`);
                if (placeholder) {
                    input.placeholder = placeholder;
                }
            });
            
            // Update language switcher buttons
            document.querySelectorAll('.lang-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang === lang);
            });
            
            // Update title
            const titles = {
                en: 'ZEVS INCORPORATED — Premium Windows & Doors',
                fr: 'ZEVS INCORPORATED — Fenêtres et Portes Premium',
                es: 'ZEVS INCORPORATED — Ventanas y Puertas Premium'
            };
            document.title = titles[lang];
        },
        
        setupLanguageSwitchers() {
            document.querySelectorAll('.lang-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const lang = e.target.dataset.lang;
                    this.setLanguage(lang);
                });
            });
        }
    };
    
    LanguageManager.init();

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    });

    // BUTTON HANDLERS - Fixed and Improved
    
    // 1. "Get a Quote" buttons - Scroll to contact section
    document.querySelectorAll('.btn-primary, .nav-cta, .btn-gold-large').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Skip if it's a form submit button
            if (this.type === 'submit' || this.closest('form')) {
                return;
            }
            
            const text = this.textContent.trim().toLowerCase();
            const quoteTexts = ['get a quote', 'obtenir un devis', 'solicitar presupuesto'];
            
            if (quoteTexts.some(t => text.includes(t))) {
                e.preventDefault();
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    const headerOffset = 80;
                    const elementPosition = contactSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // 2. "View Catalog" buttons - Show notification
    document.querySelectorAll('.btn-outline').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = LanguageManager.currentLang;
            const messages = {
                en: 'Catalog coming soon!',
                fr: 'Catalogue bientôt disponible!',
                es: '¡Catálogo próximamente!'
            };
            showNotification(messages[lang], 'info');
        });
    });
    
    // 3. "Learn More" buttons - Show notification
    document.querySelectorAll('.btn-gold').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Skip if already handled by other handlers
            if (this.type === 'submit' || this.closest('form')) {
                return;
            }
            
            e.preventDefault();
            const lang = LanguageManager.currentLang;
            const messages = {
                en: 'More details coming soon!',
                fr: 'Plus de détails bientôt!',
                es: '¡Más detalles próximamente!'
            };
            showNotification(messages[lang], 'info');
        });
    });

    // CTA Form handler
    const ctaForm = document.querySelector('.cta-form');
    if (ctaForm) {
        ctaForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input');
            const phone = input.value.trim();
            const lang = LanguageManager.currentLang;
            
            if (phone && isValidPhone(phone)) {
                const messages = {
                    en: 'Thank you! We will contact you soon.',
                    fr: 'Merci! Nous vous contacterons bientôt.',
                    es: '¡Gracias! Nos pondremos en contacto pronto.'
                };
                showNotification(messages[lang], 'success');
                input.value = '';
            } else {
                const errors = {
                    en: 'Please enter a valid phone number',
                    fr: 'Veuillez entrer un numéro de téléphone valide',
                    es: 'Por favor ingrese un número de teléfono válido'
                };
                showNotification(errors[lang], 'error');
            }
        });
    }

    // Phone validation helper
    function isValidPhone(phone) {
        const phoneRegex = /^[\+\d\s\-\(\)]{10,20}$/;
        return phoneRegex.test(phone);
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-text">${message}</span>
            <span class="notification-close">&times;</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #D4AF37, #B8941F)' : type === 'error' ? '#dc3545' : '#333'};
            color: ${type === 'success' ? '#0A0A0A' : '#fff'};
            padding: 16px 24px;
            border-radius: 4px;
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 10000;
            font-weight: 500;
            animation: slideIn 0.3s ease;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            max-width: 400px;
            font-family: 'Inter', sans-serif;
        `;

        document.body.appendChild(notification);

        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease forwards';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // Add notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .notification-close {
            cursor: pointer;
            font-size: 20px;
            line-height: 1;
            opacity: 0.7;
            transition: opacity 0.2s;
        }
        .notification-close:hover {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card, .feature-card, .contact-item, .about-text, .about-visual').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.lightning');
            
            parallaxElements.forEach((el, index) => {
                const speed = 0.5 + (index * 0.1);
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    console.log('%c⚡ ZEVS INCORPORATED ⚡', 'color: #D4AF37; font-size: 24px; font-weight: bold;');
    console.log('%cPremium Windows & Doors | Quality Divine', 'color: #888; font-size: 14px;');
});
