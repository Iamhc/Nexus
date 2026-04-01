# 🏥 Nexus Clinic — Redesigned Landing Page

> A complete frontend redesign of [nexus-clinic.com](https://nexus-clinic.com/en/) — built with React + Vite. Focused on UX, SEO, performance, and conversion.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square&logo=vercel)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🚀 Quick Start

```bash
git clone https://github.com/Iamhc/Nexus.git
cd Nexus
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Build & Deploy

```bash
# Production build
npm run build

# Preview production build locally
npm run preview
```

### Deploy to Vercel
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **Import Project**
3. Select this repo — Vercel auto-detects Vite
4. Hit **Deploy** ✅

---

## 🔍 What I Improved Over the Original

### ✦ UX & Design
| Issue (Original) | Fix (Redesign) |
|---|---|
| Intrusive popup on page load | Removed — CTA moved to banner + hero |
| Basic static navbar | Sticky navbar with blur on scroll |
| Cluttered hero section | Split layout — copy left, trust card right |
| Flat, boring service list | Hover-lift cards with icons |
| Static "Why Nexus" text | Interactive accordion |
| No strong final CTA | Dark contrast section before footer |
| Not mobile responsive | Fully responsive with hamburger menu |

### ✦ Copywriting
- **Headline** — Shortened and punched up for instant clarity
- **Trust badge** — *"Not aestheticians. Not nurses. Actual doctors."* — hits the core anxiety head-on
- **CTA reframe** — *"Your assessment starts the conversation — not a commitment."* — removes purchase friction
- **Service descriptions** — Rewritten to be benefit-led, not feature-led

### ✦ SEO
- Keyword-rich `<title>` targeting *"aesthetic clinic KL"*, *"medical weight loss Kuala Lumpur"*
- `<meta description>` with long-tail keywords: Botox KL, Ozempic Malaysia, Sculptra, laser treatment
- `<link rel="canonical">` to prevent duplicate content penalties
- **JSON-LD structured data** — `MedicalClinic` schema for Google rich results
- Open Graph tags for social sharing previews
- `robots` meta tag set to `index, follow`

### ✦ Performance
- Google Fonts loaded with `preconnect` → faster TTFB
- Zero heavy image assets — pure CSS gradients
- CSS transitions instead of heavy JS animation libraries
- `IntersectionObserver` for scroll-triggered fade-ins (lazy, no layout shift)
- Vite auto code-splits and tree-shakes on build

---

## 🛠 Tech Stack

| Tech | Usage |
|---|---|
| React 18 | UI components |
| Vite 5 | Build tool & dev server |
| CSS-in-JS (inline styles) | No external UI library — zero bloat |
| IntersectionObserver API | Scroll animations |
| JSON-LD | SEO structured data |

---

## 📁 Project Structure

```
Nexus/
├── public/
├── src/
│   ├── App.jsx       # Main component — all sections
│   └── main.jsx      # React entry point
├── index.html        # SEO meta tags + JSON-LD schema
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
└── README.md
```

---

## 📸 Sections

- **Top Banner** — Offer + CTA
- **Navbar** — Sticky, blur on scroll, mobile hamburger menu
- **Hero** — Headline, trust tags, stats card
- **Services** — 6 treatment cards with hover effects
- **Why Nexus** — Interactive accordion
- **CTA Banner** — Dark, high-contrast conversion section
- **Footer** — Links + branding

---

*Built as part of a web development internship assessment.*
