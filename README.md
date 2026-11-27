# NuroAI Corporate Website (v2 Redesign)

Built on a clean Vite + React 18 + Tailwind CSS architecture on the `redesign` branch (preserving the original site on `main`).

## Getting Started

```bash
npm install
npm run dev
```

## Build & Lint Verification

```bash
npm run lint
npm run build
npm run preview
```

## Configuration & Content Updates

- **Product Catalog (`src/data/products.js`):** Replace the `[Product Placeholder 01]`–`[03]` slots with official product names, pricing, real UI screenshots, and integrations.
- **Company & Customer Proof (`src/data/siteContent.js`):** Supply verified client logos, testimonials, and case studies.
- **Contact Form Endpoint (`.env`):** Copy `.env.example` to `.env` and set `VITE_CONTACT_FORM_ENDPOINT` to your backend or form handler URL.
- **SEO (`public/sitemap.xml`, `index.html`):** Update `https://example.com/` URLs in `public/sitemap.xml` and add Open Graph preview imagery before production launch.
