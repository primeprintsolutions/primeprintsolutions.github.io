# Prime Print Solutions — Website

Production-ready Next.js (App Router) + Tailwind CSS website for Prime Print Solutions, a Delhi NCR-based identity and printing solutions provider for schools and corporate clients.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Project structure

- `app/` — root layout, global styles, SEO metadata, and the single-page route (`page.tsx`)
- `components/` — one component per site section (Header, Hero, Services, Gallery, FAQ, Contact, Footer, etc.)
- `lib/site-data.ts` — all editable site copy: services, FAQs, testimonials, contact info, nav links. Edit this file to update content without touching component code.

## Before deploying

1. **Replace image placeholders.** Every gallery item, the hero visual, and the About section currently show a placeholder icon box. Swap in real photos of your ID cards, badges, and printed materials (recommended: square images, optimized JPG/WebP, in `public/images/`, then update the relevant components to use `next/image`).
2. **Update business details** in `lib/site-data.ts` if phone, email, or WhatsApp number changes.
3. **Update `siteUrl`** in `app/layout.tsx` once you have a live domain, and update the same in the JSON-LD blocks in `app/page.tsx`.
4. **Connect a form backend (optional).** The quote form currently opens WhatsApp with prefilled details — no backend required. If you'd like form submissions emailed or stored instead, that needs an API route.

## Design tokens

Colors and fonts are defined in `app/globals.css`:
- Primary: `#0F172A`
- Secondary: `#1E3A8A`
- Accent: `#F97316`
- Headings: Poppins · Body: Inter (self-hosted via `@fontsource`, no external font requests)

## Deployment

This project deploys cleanly to Vercel, Netlify, or any Node.js host that supports Next.js App Router.
