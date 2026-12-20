/**
 * Cordonnerie Perreault - Main JavaScript
 * Modern, accessible, vanilla JS
 */

(function() {
    'use strict';

    // ========================================
    // Utility Functions
    // ========================================
    const $ = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

    const debounce = (fn, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(null, args), delay);
        };
    };

    const throttle = (fn, limit) => {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn.apply(null, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    // ========================================
    // Mobile Navigation
    // ========================================
    function initMobileNav() {
        const toggle = $('.nav-toggle');
        const menu = $('.nav-menu');
        const links = $$('.nav-link', menu);

        if (!toggle || !menu) return;

        const closeMenu = () => {
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('open');
            document.body.style.overflow = '';
        };

        const openMenu = () => {
            toggle.setAttribute('aria-expanded', 'true');
            menu.classList.add('open');
            document.body.style.overflow = 'hidden';
        };

        toggle.addEventListener('click', () => {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            isExpanded ? closeMenu() : openMenu();
        });

        // Close on link click
        links.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('open')) {
                closeMenu();
                toggle.focus();
            }
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (menu.classList.contains('open') &&
                !menu.contains(e.target) &&
                !toggle.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // ========================================
    // Header Scroll Effect
    // ========================================
    function initHeaderScroll() {
        const header = $('.header');
        if (!header) return;

        const handleScroll = throttle(() => {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, 50);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    function initSmoothScroll() {
        $$('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = $(targetId);
                if (target) {
                    e.preventDefault();
                    const headerHeight = $('.header')?.offsetHeight || 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update focus for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
            });
        });
    }

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    function initScrollAnimations() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            $$('.animate-in').forEach(el => el.style.opacity = '1');
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements with animate-in class
        $$('.animate-in').forEach(el => {
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        });

        // Also observe section elements for general fade-in
        $$('section').forEach((section, index) => {
            if (!section.classList.contains('hero')) {
                section.style.opacity = '0';
                section.style.transform = 'translateY(20px)';
                section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                section.style.transitionDelay = `${index * 100}ms`;

                const sectionObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                            sectionObserver.unobserve(entry.target);
                        }
                    });
                }, { ...observerOptions, threshold: 0.05 });

                sectionObserver.observe(section);
            }
        });
    }

    // ========================================
    // Counter Animation for Hero Stats
    // ========================================
    function initCounterAnimation() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            $$('.stat-number[data-count]').forEach(el => {
                const prefix = el.dataset.prefix || '';
                el.textContent = prefix + el.dataset.count;
            });
            return;
        }

        const counters = $$('.stat-number[data-count]');
        if (!counters.length) return;

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    function animateCounter(element) {
        const target = parseInt(element.dataset.count, 10);
        const prefix = element.dataset.prefix || '';
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = prefix + Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = prefix + target.toLocaleString();
            }
        };

        requestAnimationFrame(updateCounter);
    }

    // ========================================
    // Hero Image Parallax (subtle)
    // ========================================
    function initHeroParallax() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const heroImage = $('.hero-image-inner img');
        if (!heroImage) return;

        const handleScroll = throttle(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.15;
            heroImage.style.transform = `translateY(${rate}px)`;
        }, 16);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // ========================================
    // Active Nav Link on Scroll
    // ========================================
    function initActiveNavOnScroll() {
        const sections = $$('section[id]');
        const navLinks = $$('.nav-link:not(.nav-cta)');
        if (!sections.length || !navLinks.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `/#${id}` || link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, {
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        });

        sections.forEach(section => observer.observe(section));
    }

    // ========================================
    // Image Lazy Loading Enhancement
    // ========================================
    function initImageLoading() {
        $$('img[loading="lazy"]').forEach(img => {
            const markLoaded = () => img.classList.add('loaded');
            const markError = () => img.classList.add('error');

            // Image déjà chargée (cache) avant l'ajout des listeners : l'événement
            // 'load' ne se déclenchera jamais, donc on la marque tout de suite.
            if (img.complete) {
                if (img.naturalWidth > 0) markLoaded();
                else markError();
                return;
            }
            img.addEventListener('load', markLoaded, { once: true });
            img.addEventListener('error', markError, { once: true });
        });
    }

    // ========================================
    // Initialize All
    // ========================================
    function init() {
        // Wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        initMobileNav();
        initHeaderScroll();
        initSmoothScroll();
        initScrollAnimations();
        initCounterAnimation();
        initHeroParallax();
        initActiveNavOnScroll();
        initImageLoading();
        initBlogModals();

        // Mark body as JS-enabled
        document.body.classList.add('js-enabled');
    }

    init();

    // Expose for debugging (optional)
    window.CordonneriePerreault = {
        // Add any public methods here if needed
    };

})();

// ========================================
// Blog Modal Functionality
// ========================================
function initBlogModals() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close');

    function openModal(modalId) {
        const modal = document.getElementById('modal-' + modalId);
        if (!modal) return;

        modal.hidden = false;
        document.body.classList.add('modal-open');
        // Focus trap
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();

        // Prevent background scroll
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
    }

    function closeAllModals() {
        modals.forEach(modal => {
            modal.hidden = true;
        });
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
    }

    // Trigger elements (cards with data-modal)
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            // Don't trigger if clicking on external links inside the card
            if (e.target.closest('a[href^="http"], a[href^="mailto:"], a[href^="tel:"]')) {
                return;
            }
            e.preventDefault();
            const modalId = trigger.dataset.modal;
            openModal(modalId);
        });

        // Keyboard support for card elements
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const modalId = trigger.dataset.modal;
                openModal(modalId);
            }
        });
    });

    // Close buttons
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            closeModal(modal);
        });
    });

    // Close on overlay click
    modals.forEach(modal => {
        const overlay = modal.querySelector('.modal-overlay');
        if (overlay) {
            overlay.addEventListener('click', () => closeModal(modal));
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });

    // Trap focus in modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            const openModal = document.querySelector('.modal:not([hidden])');
            if (!openModal) return;

            const focusableElements = openModal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
}