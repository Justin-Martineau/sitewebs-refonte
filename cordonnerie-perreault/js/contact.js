/**
 * Cordonnerie Perreault - Contact Page JavaScript
 * Form validation, submission, FAQ interactions
 */

(function() {
    'use strict';

    // ========================================
    // DOM Elements
    // ========================================
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn?.querySelector('.btn-text');
    const btnLoader = submitBtn?.querySelector('.btn-loader');
    const formSuccess = document.getElementById('form-success');
    const formError = document.getElementById('form-error');
    const resetFormBtn = document.getElementById('reset-form');
    const retryFormBtn = document.getElementById('retry-form');
    const faqItems = document.querySelectorAll('.faq-item');

    // ========================================
    // Form Validation
    // ========================================
    const validators = {
        nom: (value) => value.trim().length >= 2 ? '' : 'Veuillez entrer votre nom (min. 2 caractères)',
        telephone: (value) => !value || /^[\d\s\-\(\)\+]{10,}$/.test(value) ? '' : 'Numéro de téléphone invalide',
        courriel: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Adresse courriel invalide',
        sujet: (value) => value ? '' : 'Veuillez choisir un sujet',
        message: (value) => value.trim().length >= 10 ? '' : 'Veuillez décrire votre besoin (min. 10 caractères)',
        confidentialite: (checked) => checked ? '' : 'Vous devez accepter la politique de confidentialité'
    };

    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        const errorEl = formGroup?.querySelector('.form-error');
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.style.display = message ? 'block' : 'none';
        }
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (message) {
            formGroup.classList.add('has-error');
        } else {
            formGroup.classList.remove('has-error');
        }
    }

    function validateField(input) {
        const name = input.name;
        const validator = validators[name];
        if (!validator) return true;

        const value = input.type === 'checkbox' ? input.checked : input.value;
        const error = validator(value);
        showError(input, error);
        return !error;
    }

    function validateForm() {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        return isValid;
    }

    // ========================================
    // Form Submission
    // ========================================
    async function handleSubmit(e) {
        e.preventDefault();

        if (!validateForm()) {
            // Focus first invalid field
            const firstInvalid = form.querySelector('[aria-invalid="true"]');
            firstInvalid?.focus();
            return;
        }

        setLoading(true);

        // Simulate API call - replace with actual endpoint
        try {
            // For demo: simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Simulate random success/failure for demo
            // In production, replace with actual fetch:
            /*
            const formData = new FormData(form);
            const response = await fetch('/api/contact', {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            if (!response.ok) throw new Error('Erreur serveur');
            */

            // Demo: always succeed
            showSuccess();
        } catch (error) {
            showError();
        } finally {
            setLoading(false);
        }
    }

    function setLoading(loading) {
        submitBtn.disabled = loading;
        btnText.style.display = loading ? 'none' : 'inline';
        btnLoader.style.display = loading ? 'inline-block' : 'none';
        submitBtn.setAttribute('aria-busy', loading);
    }

    function showSuccess() {
        form.hidden = true;
        formError.hidden = true;
        formSuccess.hidden = false;
        formSuccess.focus();
        // Announce to screen readers
        announce('Message envoyé avec succès');
    }

    function showError() {
        formError.hidden = false;
        formError.focus();
        announce('Erreur lors de l\'envoi du message');
    }

    function resetForm() {
        form.reset();
        form.hidden = false;
        formSuccess.hidden = true;
        formError.hidden = true;
        // Clear all error states
        form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));
        form.querySelectorAll('.form-error').forEach(e => {
            e.textContent = '';
            e.style.display = 'none';
        });
        form.querySelectorAll('[aria-invalid]').forEach(i => i.setAttribute('aria-invalid', 'false'));
        // Focus first field
        form.querySelector('input[name="nom"]')?.focus();
        announce('Formulaire réinitialisé');
    }

    // ========================================
    // Accessibility Helpers
    // ========================================
    function announce(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        setTimeout(() => announcement.remove(), 1000);
    }

    // ========================================
    // FAQ Interactions
    // ========================================
    function initFAQ() {
        faqItems.forEach((item, index) => {
            const summary = item.querySelector('summary');
            if (!summary) return;

            // Add keyboard support
            summary.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.open = !item.open;
                }
            });

            // Smooth height animation
            item.addEventListener('toggle', () => {
                const content = item.querySelector('p');
                if (item.open && content) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else if (content) {
                    content.style.maxHeight = '0';
                }
            });

            // Initialize max-height for closed state
            const content = item.querySelector('p');
            if (content && !item.open) {
                content.style.maxHeight = '0';
                content.style.overflow = 'hidden';
                content.style.transition = 'max-height 0.3s ease';
            }
        });
    }

    // ========================================
    // Map Placeholder Interaction
    // ========================================
    function initMapPlaceholder() {
        const mapPlaceholder = document.getElementById('map-placeholder');
        if (!mapPlaceholder) return;

        mapPlaceholder.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = mapPlaceholder.querySelector('.map-link');
                link?.click();
            }
        });

        // Make it focusable
        mapPlaceholder.setAttribute('tabindex', '0');
        mapPlaceholder.setAttribute('role', 'button');
        mapPlaceholder.setAttribute('aria-label', 'Voir la localisation sur Google Maps');
    }

    // ========================================
    // Input Formatting
    // ========================================
    function initPhoneFormatting() {
        const phoneInput = document.getElementById('telephone');
        if (!phoneInput) return;

        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 10) value = value.slice(0, 10);

            let formatted = '';
            if (value.length > 0) {
                if (value.length <= 3) {
                    formatted = `(${value}`;
                } else if (value.length <= 6) {
                    formatted = `(${value.slice(0, 3)}) ${value.slice(3)}`;
                } else {
                    formatted = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
                }
            }
            e.target.value = formatted;
        });
    }

    // ========================================
    // Initialize
    // ========================================
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        if (form) {
            form.addEventListener('submit', handleSubmit);

            // Real-time validation on blur
            form.querySelectorAll('input, select, textarea').forEach(input => {
                input.addEventListener('blur', () => validateField(input));
                input.addEventListener('input', () => {
                    if (input.getAttribute('aria-invalid') === 'true') {
                        validateField(input);
                    }
                });
            });
        }

        if (resetFormBtn) resetFormBtn.addEventListener('click', resetForm);
        if (retryFormBtn) retryFormBtn.addEventListener('click', () => {
            formError.hidden = true;
            form.hidden = false;
            form.querySelector('input[name="nom"]')?.focus();
        });

        initFAQ();
        initMapPlaceholder();
        initPhoneFormatting();
    }

    init();

})();