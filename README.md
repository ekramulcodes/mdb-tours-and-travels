# MDB Tours and Travels (এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস)

Official corporate website for **MDB Tours and Travels**, an established visa processing and travel agency operating from Baparipara, Khilkhet, Dhaka, Bangladesh since **1990**.

---

## Overview

Built with React, TypeScript, Vite, and Tailwind CSS, this multi-page web application presents the agency's core services, document verification standards, step-by-step processing workflow, and direct Dhaka office contact channels.

### Key Features

- **Bilingual Support (English & বাংলা):** Live language switcher in the top utility bar translating navigation, headings, checklists, FAQs, and localized Bengali digits (`০–৯`) using `Plus Jakarta Sans` and `Noto Sans Bengali`.
- **Multi-Page Architecture (`React Router`):**
  - `/` — Home page with asymmetric hero section, agency trust metrics, core services overview, proprietor's note, and quick callback inquiry form.
  - `/services` — Tabbed service breakdown (Work Permits, Tourist & Visit Visas, Document Filing, Consultation & Interview Prep) with interactive document readiness checklists and direct WhatsApp summary sharing.
  - `/process` — Structured 4-step visa workflow timeline and accordion FAQ section.
  - `/about` — Agency history since 1990, proprietor profile for Mohammad Jahurul Islam Chan, operating standards, and Dhaka office details.
  - `/contact` — Direct clickable phone cards, official email, working hours, embedded Google Maps view for Baparipara, Khilkhet, and full inquiry form.
- **Validated WhatsApp Inquiry Forms:** Enforces 11-digit Bangladeshi mobile validation (`01[3-9][0-9]{8}`), accepts both English and Bengali keyboard digits, and formats inquiries directly into a pre-filled WhatsApp message to `01300861791` with a copy-to-clipboard fallback.
- **Responsive Corporate UI:** Built on a structured Navy (`#0D2C6C`), Sunset Orange (`#F47721`), Crisp White (`#FFFFFF`), and Slate (`#F5F7FA`) palette with mobile drawer navigation.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS v4 + DaisyUI
- **Icons:** React Icons
- **Typography:** Plus Jakarta Sans (English) & Noto Sans Bengali (Bangla)

---

## Project Structure

```text
├── index.html                  # HTML entry point, SEO metadata, Google Fonts
├── vercel.json                 # SPA route rewrite rules for Vercel deployment
├── vite.config.ts              # Vite configuration
├── public/                     # Static public image assets
└── src/
    ├── main.tsx                # Application bootstrap with BrowserRouter
    ├── App.tsx                 # Route definitions and global layout shell
    ├── index.css               # Tailwind CSS, DaisyUI config, typography rules
    ├── context/
    │   └── LanguageContext.tsx # Persistent English / Bangla language state
    ├── data/
    │   ├── business.ts         # Business contact details, asset paths, digit helpers
    │   └── translations.ts     # Complete English and Bangla copy
    ├── components/
    │   ├── Navbar.tsx          # Top utility bar and sticky navigation bar
    │   ├── Footer.tsx          # 4-column corporate footer
    │   ├── InquiryForm.tsx     # Validated visa inquiry form with WhatsApp output
    │   ├── FloatingWhatsApp.tsx# Subtle fixed WhatsApp desk shortcut
    │   ├── SafeImage.tsx       # Image component with graceful fallback state
    │   └── ScrollToTop.tsx     # Automatic scroll reset on route navigation
    └── pages/
        ├── HomePage.tsx
        ├── ServicesPage.tsx
        ├── ProcessPage.tsx
        ├── AboutPage.tsx
        └── ContactPage.tsx
```

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/ekramulcodes/MDB-Tours-and-Travels.git
cd MDB-Tours-and-Travels

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

The application will be available at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on port `3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |

---

## Deployment (Vercel)

This project is ready for static deployment on Vercel:

1. Import the GitHub repository into Vercel with the **Vite** framework preset.
2. Keep the default build command (`npm run build`) and output directory (`dist`).
3. No environment variables are required.
4. `vercel.json` is included so client-side routes (`/services`, `/process`, `/about`, `/contact`) resolve cleanly on direct refresh.

---

## Office & Contact Information

- **Agency:** MDB Tours and Travels (এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস)
- **Proprietor:** Mohammad Jahurul Islam Chan (Jahirul Islam Chan)
- **Established:** 1990
- **Address:** Baparipara, Khilkhet, Dhaka-1229, Bangladesh
- **Phone / WhatsApp:** `01300861791`, `01805831042`
- **Email:** `mdjahurulislamchand1971@gmail.com`
- **Facebook:** [MDB Tours and Travels](https://www.facebook.com/profile.php?id=61592525713837)
- **Office Hours:** Saturday – Thursday, 10:00 AM – 6:00 PM

---

© 1990–2026 MDB Tours and Travels. All rights reserved.
