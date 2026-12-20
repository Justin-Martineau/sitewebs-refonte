# Cordonnerie Perreault - Modern Website Redesign

A complete, modern, and accessible redesign of the Cordonnerie Perreault website (since 1959), featuring a clean minimalist aesthetic with warm earthy tones.

## 🎨 Design Philosophy

- **Modern & Minimalist**: Clean typography, generous whitespace, purposeful visual hierarchy
- **Accessible First**: WCAG 2.1 AA compliant, semantic HTML, keyboard navigation, screen reader support
- **Performance Oriented**: Lightweight (no frameworks), optimized assets, lazy loading, minimal JS
- **Responsive**: Mobile-first approach, works beautifully on all device sizes

## 🛠 Tech Stack

- **HTML5** - Semantic, accessible markup
- **CSS3** - Custom properties, Grid/Flexbox, modern animations
- **Vanilla JavaScript** - ES6+, no dependencies
- **SVG** - Scalable vector graphics for all icons and illustrations

## 📁 Project Structure

```
cordonnerie-perreault/
├── index.html           # Accueil
├── services.html        # Page Services (nos-services)
├── contact.html         # Page Contact / Rencontrez-nous
├── manifest.json        # PWA manifest
├── robots.txt           # SEO robots file
├── sitemap.xml          # SEO sitemap
├── css/
│   └── styles.css       # All styles (35KB)
├── js/
│   ├── main.js          # Core JavaScript (10KB)
│   └── contact.js       # Contact form validation (10KB)
├── images/
│   ├── favicon.svg      # App icon
│   ├── hero-workshop.svg # Hero illustration
│   ├── founder.svg      # Founder portrait illustration
│   ├── hero-workshop.jpg # Hero photo (atelier)
│   ├── hero-video.mp4   # Hero video (Instagram)
│   ├── founder-bw.jpg   # Founder photo (B&W)
│   └── logo-perreault.png # Logo officiel (fourni par le client)
└── fonts/               # (Empty - using Google Fonts)
```

## ✨ Features

### Design
- **Typography**: DM Serif Display (headings) + DM Sans (body) via Google Fonts
- **Color Palette**: Warm earth tones (sepia, cream, dark brown, gold accent)
- **Logo officiel** : `logo-perreault.png` fourni par le client (utilisé dans header, footer, favicon)
- **Custom Illustrations**: Hand-crafted SVGs for hero, founder, and icons
- **Smooth Animations**: Fade-in, slide-up, counter animations (respects `prefers-reduced-motion`)

### Accessibility
- Skip to main content link
- Semantic HTML5 landmarks (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`)
- ARIA labels and roles throughout
- Focus visible states
- Sufficient color contrast ratios
- Keyboard-navigable mobile menu
- Screen reader optimized

### Performance
- Critical CSS inlined concept (single file)
- Lazy-loaded images with loading states
- IntersectionObserver for scroll animations
- Throttled scroll handlers
- No external JS dependencies
- Preconnect to Google Fonts

### SEO & Meta
- Complete Open Graph / Twitter Card meta tags
- JSON-LD LocalBusiness structured data
- Sitemap.xml and robots.txt
- Semantic heading hierarchy
- Descriptive alt texts

### PWA Ready
- Web App Manifest
- SVG favicon (maskable)
- Theme color defined
- Offline-capable structure

## 🚀 Getting Started

Simply open `index.html` in a browser, or serve with any static server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari (iOS 14+)
- Chrome for Android

## 🎯 Key Sections

### Accueil (index.html)
1. **Hero** - Compelling headline, philosophy quote, dual CTAs, animated stats counter
2. **Philosophy** - Three pillars: Durability, Savoir-faire, Transmission
3. **Story** - Founder history with artistic portrait illustration
4. **Services Preview** - Four service categories with icons
5. **CTA** - Contact conversion section
6. **Footer** - Navigation, contact info, social links, legal

### Contact (contact.html)
1. **Page Hero** - Branded header with tagline "Rencontrez-nous"
2. **Contact Info** - Address & phone (icon cards) — *pas d'email, conforme au site original*
3. **Hours** - Structured opening hours (Mardi-Vendredi 9h-17h, Samedi 1/2 9h-13h, Dim/Lun fermé)
4. **Social Links** - Facebook & Instagram
5. **Contact Form** - Validated, accessible form with:
   - Real-time validation on blur
   - Phone number auto-formatting (format 450) 000-0000
   - Checkbox for privacy consent
   - Loading state & success/error feedback
   - Screen reader announcements (aria-live)
6. **Google Maps intégré** - iframe embed de l'adresse 147 Rue Notre Dame, L'Assomption
7. **Footer** - Consistent avec la page d'accueil (logo officiel, pas d'email)

### Services (services.html)
1. **Page Hero** - Branded header "Tous nos services"
2. **Chaussures** - 7 services détaillés :
   - Réparation talons hauts (6 sous-services)
   - Remise à neuf sacs à mains (6 sous-services)
   - Restauration bottes (6 sous-services)
   - Agrandissement chaussures
   - Remplacement fermeture éclair & velcro
   - Reconditionnement suède (3 sous-services)
   - Ourlets & réparations mineures
3. **Accessoires & Maroquinerie** - 4 services :
   - Ceintures vente & confection sur mesure
   - Double de clés (standards + auto sur devis)
   - Aiguisage divers (couteaux, outils jardin, haches)
   - Aiguisage patins (hockey, artistique, plaisance)
4. **Produits d'entretien** - 4 catégories + lien boutique
5. **CTA final** - Contact / diagnostic gratuit
6. **Footer** - Consistent avec autres pages

## 🔧 Customization

### Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --color-bg: #FAF8F5;
    --color-bg-dark: #3D2B1F;
    --color-accent: #C49A6C;
    /* ... */
}
```

### Content
Edit `index.html` directly - all content is in the HTML for easy modification.

### Fonts
Change Google Fonts import in `<head>` and update `--font-display` / `--font-body` variables.

## 📄 License

Created for Cordonnerie Perreault. All rights reserved.

---

*Built with care, respecting the 65+ year legacy of artisanal craftsmanship.*