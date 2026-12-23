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
├── server.ts                   # Express server with /api/inquiry email handler & Vite middleware
├── .env.example                # Configurable email & optional SMTP/Resend environment variables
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
    │   ├── business.ts         # Business contact details, formRecipientEmail, asset paths, digit helpers
    │   └── translations.ts     # Complete English and Bangla copy
    ├── lib/
    │   ├── emailFormatter.ts   # Shared email title, plain-text, HTML & FormSubmit formatter
    │   └── sendInquiry.ts      # Client submission helper (server API + FormSubmit/mailto fallback)
    ├── components/
    │   ├── Navbar.tsx          # Top utility bar and sticky navigation bar
    │   ├── Footer.tsx          # 4-column corporate footer
    │   ├── InquiryForm.tsx     # Validated inquiry & checklist form with email + WhatsApp output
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
| `npm run dev` | Starts the Express + Vite server (`tsx server.ts`) on port `3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm start` | Runs the production server (`node server.ts`) serving `dist/` and `/api/inquiry` |
| `npm run preview` | Previews the static production build locally |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |

---

## Email Setup (Step-by-Step)

Whenever a visitor submits any form on the website (**Home** inquiry form, **Contact** inquiry form, or the **Services** "Send Checklist via Email" form), the submission is formatted with a clear **Title (Subject)**, applicant details, **Description / Notes**, checklist status (when applicable), Dhaka timestamp, and quick Call/WhatsApp links, then sent to **`mdai05552@gmail.com`**.

You can use **one** of the three delivery options below:

### Option 1: Default Setup — FormSubmit (No API Key Required)

Works out of the box on both full-stack servers and static hosting (Vercel / GitHub Pages).

1. Start the website (or deploy it) and leave `RESEND_API_KEY`, `SMTP_USER`, and `SMTP_PASS` empty.
2. Open the website and submit any form once with test details (e.g., from **Contact**).
3. Open the inbox for **`mdai05552@gmail.com`** (check **Spam/Promotions** if you do not see it within 1 minute).
4. Open the confirmation email from **FormSubmit** and click **Activate Form**.
5. Done! All future form submissions will arrive automatically in `mdai05552@gmail.com` formatted as a structured table with Title and Description.

### Option 2: Direct Email via Gmail / Custom SMTP (Branded HTML Email)

Use this if you want emails sent directly from your own server with the navy-and-orange branded HTML template.

1. If using Gmail, turn on **2-Step Verification** in your Google Account.
2. Create an **App Password** under **Google Account → Security → App passwords** (16-character password).
3. Copy `.env.example` to `.env` (or add these values in your hosting provider's **Environment Variables / Secrets** panel):
   ```env
   INQUIRY_RECIPIENT_EMAIL=mdai05552@gmail.com
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=your-sender-gmail@gmail.com
   SMTP_PASS=your-16-char-app-password
   SMTP_FROM="MDB Tours Website <your-sender-gmail@gmail.com>"
   ```
4. Restart the server (`npm run dev` or `npm start`). Submissions will now send directly via SMTP.

> Note: Keep `SMTP_PASS` and all API keys only in server environment variables — never commit `.env` to GitHub.

### Option 3: Direct Email via Resend API (Branded HTML Email)

1. Create an account at [Resend](https://resend.com/) and generate an API key.
2. Add these variables to `.env` (or your hosting provider's **Secrets / Environment Variables**):
   ```env
   INQUIRY_RECIPIENT_EMAIL=mdai05552@gmail.com
   RESEND_API_KEY=re_xxxxxxxxx
   RESEND_FROM=MDB Tours Website <onboarding@resend.dev>
   ```
3. *(Optional)* Verify your own domain in Resend and update `RESEND_FROM` to use it.
4. Restart the server. Resend takes priority automatically when `RESEND_API_KEY` is set.

---

## How to Change the Recipient Email in the Future

There are **two easy ways** to change where form submissions are sent:

### Method A: Change via Environment Variable (Recommended — No Code Changes)

1. Open your `.env` file (or your hosting platform's **Settings → Environment Variables / Secrets**).
2. Update this line with the new email address:
   ```env
   INQUIRY_RECIPIENT_EMAIL=new-email@example.com
   ```
3. Restart or redeploy the app. The server immediately uses the new address (note: it overrides the default in code).
4. If using **FormSubmit (Option 1)**, submit one test form and click the **Activate Form** link sent to the new email inbox.

### Method B: Change the Default Directly in Code

1. Open `src/data/business.ts`.
2. Find `formRecipientEmail` (around line 33):
   ```ts
   formRecipientEmail: 'mdai05552@gmail.com',
   ```
3. Replace `'mdai05552@gmail.com'` with the new email address:
   ```ts
   formRecipientEmail: 'new-email@example.com',
   ```
4. Save the file, rebuild (`npm run build`), and redeploy.
5. If using **FormSubmit (Option 1)**, submit one test form and click the **Activate Form** link sent to the new email inbox.

> **Important distinction inside `src/data/business.ts`:**
> - `formRecipientEmail` — controls where **all form submissions** are sent (hidden from visitors on the form).
> - `email` — controls the **public contact email** displayed in the Footer and Contact page. Change this too only if you also want to update the displayed email address.

### Customizing the Email Format (Optional)

All email formatting (Title/Subject, Description, Plain Text, HTML template, and FormSubmit table fields) lives in a single file: **`src/lib/emailFormatter.ts`**.

---

## Deployment (Vercel)

This project is ready for deployment on Vercel:

1. Import the GitHub repository into Vercel with the **Vite** framework preset.
2. Keep the default build command (`npm run build`) and output directory (`dist`).
3. No environment variables are required for the default FormSubmit email relay (just activate the first email once). To override the recipient address or use SMTP/Resend, configure the variables from `.env.example`.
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
