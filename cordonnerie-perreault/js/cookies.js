/**
 * Cordonnerie Perreault - Cookie Consent Management
 * Complies with Quebec Law 25 (Law 25)
 * Manages cookie consent, preferences, and enforcement
 */

(function() {
    'use strict';

    // ========================================
    // Cookie Consent State Management
    // ========================================
    
    const COOKIE_CONSENT_KEY = 'cordonnerie_cookie_consent';
    const COOKIE_PREFERENCES_KEY = 'cordonnerie_cookie_preferences';
    
    // Default preferences (essential only)
    const defaultPreferences = {
        essential: true,    // Always true, cannot be disabled
        analytics: false,   // Analytics cookies (Google Analytics, etc.)
        marketing: false    // Marketing/advertising cookies
    };

    // ========================================
    // Utility Functions
    // ========================================
    
    function getConsent() {
        try {
            const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
            return stored ? JSON.parse(stored) : null;
        } catch (e) {
            return null;
        }
    }
    
    function setConsent(consent) {
        localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
    }
    
    function getPreferences() {
        try {
            const stored = localStorage.getItem(COOKIE_PREFERENCES_KEY);
            return stored ? JSON.parse(stored) : { ...defaultPreferences };
        } catch (e) {
            return { ...defaultPreferences };
        }
    }
    
    function setPreferences(prefs) {
        localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(prefs));
    }
    
    function hasConsented() {
        return getConsent() !== null;
    }
    
    function getConsentStatus() {
        return getConsent();
    }
    
    // ========================================
    // Cookie Management
    // ========================================
    
    // Set a cookie with consent checking
    function setCookie(name, value, options = {}) {
        const prefs = getPreferences();
        
        // Determine cookie category
        const category = getCookieCategory(name);
        if (category && !prefs[category] && category !== 'essential') {
            return false; // Not allowed by user preferences
        }
        
        const defaults = {
            path: '/',
            sameSite: 'Lax',
            secure: window.location.protocol === 'https:'
        };
        
        const mergedOptions = { ...defaults, ...options };
        
        let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
        
        if (mergedOptions.expires) {
            if (mergedOptions.expires instanceof Date) {
                cookieString += `; expires=${mergedOptions.expires.toUTCString()}`;
            } else {
                cookieString += `; max-age=${mergedOptions.expires}`;
            }
        }
        
        if (mergedOptions.path) cookieString += `; path=${mergedOptions.path}`;
        if (mergedOptions.domain) cookieString += `; domain=${mergedOptions.domain}`;
        if (mergedOptions.secure) cookieString += '; secure';
        if (mergedOptions.sameSite) cookieString += `; samesite=${mergedOptions.sameSite}`;
        
        document.cookie = cookieString;
        return true;
    }
    
    // Get cookie category based on name
    function getCookieCategory(name) {
        const essentialCookies = ['session', 'csrf', 'auth', 'token', 'cookie_consent', 'cookie_preferences'];
        const analyticsCookies = ['_ga', '_gid', '_gat', '_ga_', '_gcl_au', '_fbp'];
        const marketingCookies = ['_fbp', '_fbc', 'ads', 'advertising', 'marketing'];
        
        const lowerName = name.toLowerCase();
        
        if (essentialCookies.some(c => lowerName.includes(c))) return 'essential';
        if (analyticsCookies.some(c => lowerName.includes(c))) return 'analytics';
        if (marketingCookies.some(c => lowerName.includes(c))) return 'marketing';
        
        return 'essential'; // Default to essential for unknown cookies
    }
    
    // Delete a cookie
    function deleteCookie(name, options = {}) {
        document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${options.path || '/'}${options.domain ? `; domain=${options.domain}` : ''}`;
    }
    
    // Delete all non-essential cookies
    function deleteNonEssentialCookies() {
        const cookies = document.cookie.split(';');
        cookies.forEach(cookie => {
            const name = cookie.split('=')[0].trim();
            const category = getCookieCategory(name);
            if (category !== 'essential') {
                deleteCookie(name);
            }
        });
    }
    
    // ========================================
    // Cookie Banner UI
    // ========================================
    
    function initCookieBanner() {
        const banner = document.getElementById('cookie-banner');
        const preferencesPanel = document.getElementById('cookie-preferences');
        
        if (!banner) {
            console.error('Cookie banner element not found!');
            return;
        }
        
        // Check if user has already consented
        if (hasConsented()) {
            applyCookiePreferences();
            return;
        }
        
        // Prevent multiple event listeners (hot reload guard)
        if (banner.dataset.listenersAttached === 'true') {
            return;
        }
        banner.dataset.listenersAttached = 'true';
        
        // Afficher la bannière
        banner.hidden = false;
        banner.style.display = 'flex';
        
        // Event listeners for main actions
        document.querySelectorAll('.cookie-accept-all').forEach(btn => {
            btn.addEventListener('click', () => acceptAllCookies());
        });
        
        document.querySelectorAll('.cookie-reject').forEach(btn => {
            btn.addEventListener('click', () => rejectAllCookies());
        });
        
        document.querySelectorAll('.cookie-customize').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                openPreferencesPanel();
            });
        });
        
        // Preferences panel actions
        const cancelBtn = document.querySelector('.cookie-preferences-cancel');
        const saveBtn = document.querySelector('.cookie-preferences-save');
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => closePreferencesPanel());
        }
        
        if (saveBtn) {
            saveBtn.addEventListener('click', () => savePreferences());
        }
        
        // Toggle switches
        document.querySelectorAll('.cookie-toggle input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const category = e.target.name.replace('cookie-', '');
                if (category !== 'essential') {
                    // Visual feedback only, saved on "Save"
                }
            });
        });
        
    }
    
    // ========================================
    // Cookie Actions
    // ========================================
    
    function acceptAllCookies() {
        const consent = {
            accepted: true,
            timestamp: new Date().toISOString(),
            version: '1.0'
        };
        
        const prefs = {
            essential: true,
            analytics: true,
            marketing: true
        };
        
        setConsent(consent);
        setPreferences(prefs);
        applyCookiePreferences();
        hideCookieBanner();
        
        // Trigger custom event for analytics initialization
        window.dispatchEvent(new CustomEvent('cookie-consent-changed', {
            detail: { consent, preferences: prefs }
        }));
    }
    
    function rejectAllCookies() {
        const consent = {
            accepted: false,
            timestamp: new Date().toISOString(),
            version: '1.0'
        };
        
        const prefs = {
            essential: true,
            analytics: false,
            marketing: false
        };
        
        setConsent(consent);
        setPreferences(prefs);
        deleteNonEssentialCookies();
        applyCookiePreferences();
        hideCookieBanner();
        
        window.dispatchEvent(new CustomEvent('cookie-consent-changed', {
            detail: { consent, preferences: prefs }
        }));
    }
    
    function hideCookieBanner() {
        const banner = document.getElementById('cookie-banner');
        if (banner) {
            banner.hidden = true;
            banner.style.display = 'none';
        }
    }
    
    function openPreferencesPanel() {
        const panel = document.getElementById('cookie-preferences');
        const banner = document.getElementById('cookie-banner');
        if (!panel) return;

        // Charger les préférences actuelles dans les interrupteurs
        const prefs = getPreferences();
        const analyticsEl = document.getElementById('cookie-analytics');
        const marketingEl = document.getElementById('cookie-marketing');
        if (analyticsEl) analyticsEl.checked = !!prefs.analytics;
        if (marketingEl) marketingEl.checked = !!prefs.marketing;

        if (banner) {
            banner.hidden = true;
            banner.style.display = 'none';
        }
        panel.hidden = false;
        panel.style.display = 'block';
    }
    
    function closePreferencesPanel() {
        const panel = document.getElementById('cookie-preferences');
        const banner = document.getElementById('cookie-banner');
        
        if (panel) {
            panel.setAttribute('hidden', '');
            panel.style.display = 'none';
        }
        
        if (banner && !hasConsented()) {
            banner.style.display = 'flex';
            banner.removeAttribute('hidden');
        }
    }
    
    function savePreferences() {
        const analytics = document.getElementById('cookie-analytics').checked;
        const marketing = document.getElementById('cookie-marketing').checked;
        
        const prefs = {
            essential: true,
            analytics: analytics,
            marketing: marketing
        };
        
        const consent = {
            accepted: true,
            timestamp: new Date().toISOString(),
            version: '1.0'
        };
        
        setPreferences(prefs);
        setConsent(consent);
        applyCookiePreferences();
        
        const panel = document.getElementById('cookie-preferences');
        if (panel) {
            panel.setAttribute('hidden', '');
            panel.style.display = 'none';
        }
        
        hideCookieBanner();
        
        window.dispatchEvent(new CustomEvent('cookie-consent-changed', {
            detail: { 
                consent: getConsent(), 
                preferences: prefs 
            }
        }));
    }
    
    // ========================================
    // Apply Cookie Preferences
    // ========================================
    
    function applyCookiePreferences() {
        const prefs = getPreferences();
        
        // Remove non-allowed cookies
        if (!prefs.analytics) {
            deleteAnalyticsCookies();
        }
        
        if (!prefs.marketing) {
            deleteMarketingCookies();
        }
        
        // Initialize allowed services
        if (prefs.analytics) {
            initAnalytics();
        }
        
        if (prefs.marketing) {
            initMarketing();
        }
    }
    
    function deleteAnalyticsCookies() {
        const analyticsCookies = ['_ga', '_gid', '_gat', '_ga_', '_gcl_au'];
        analyticsCookies.forEach(name => {
            deleteCookie(name);
            // Also try with different paths
            deleteCookie(name, { path: '/' });
        });
    }
    
    function deleteMarketingCookies() {
        const marketingCookies = ['_fbp', '_fbc', 'ads', 'advertising'];
        marketingCookies.forEach(name => {
            deleteCookie(name);
            deleteCookie(name, { path: '/' });
        });
    }
    
    // ========================================
    // Third-party Script Initialization
    // ========================================
    
    function initAnalytics() {
        // Google Analytics initialization
        if (window.gtag) return; // Already loaded
        
        // Example: Google Analytics
        // window.dataLayer = window.dataLayer || [];
        // function gtag(){dataLayer.push(arguments);}
        // gtag('js', new Date());
        // gtag('config', 'GA_MEASUREMENT_ID');
        
        console.log('Analytics initialized (consent given)');
    }
    
    function initMarketing() {
        // Facebook Pixel, Google Ads, etc.
        console.log('Marketing scripts initialized (consent given)');
    }
    
    // ========================================
    // Cookie Utilities
    // ========================================
    
    function setCookie(name, value, days = 365) {
        const prefs = getPreferences();
        if (!prefs.essential && !prefs.analytics && !prefs.marketing) {
            return false;
        }
        
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        
        document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax${window.location.protocol === 'https:' ? '; secure' : ''}`;
        return true;
    }
    
    function getCookie(name) {
        const nameEQ = `${encodeURIComponent(name)}=`;
        const cookies = document.cookie.split(';');
        
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i].trim();
            if (cookie.indexOf(nameEQ) === 0) {
                return decodeURIComponent(cookie.substring(nameEQ.length));
            }
        }
        return null;
    }
    
    // ========================================
    // Public API
    // ========================================
    
    window.CookieConsent = {
        acceptAll: acceptAllCookies,
        rejectAll: rejectAllCookies,
        openPreferences: () => openPreferencesPanel(),
        closePreferences: () => {
            const panel = document.getElementById('cookie-preferences');
            if (panel) {
                panel.hidden = true;
                panel.style.display = 'none';
            }
        },
        getConsent: getConsent,
        getPreferences: getPreferences,
        hasConsented: hasConsented,
        setCookie,
        getCookie,
        deleteCookie,
        applyPreferences: applyCookiePreferences
    };
    
    // ========================================
    // Initialize
    // ========================================
    
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initCookieBanner);
        } else {
            initCookieBanner();
        }
    }
    
    init();

})();