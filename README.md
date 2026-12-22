# SAFE DATA — Corporate Website

A production-ready, bilingual (Persian / English) corporate website for **SAFE DATA**, an IT & ICT solutions company. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui, and next-intl. Persian is the application default locale.

---

## Features

- **Bilingual (FA / EN)** with full RTL support, locale-prefixed routing (`/fa`, `/en`) — Persian is the default
- **27 service detail pages** across 4 practice areas, all generated from a single config
- **Enterprise-grade design system**: deep navy + electric cyan, Inter (Latin) + Vazirmatn (Persian)
- **Validated contact form** (React Hook Form + Zod) with accessible error messaging
- **SEO**: per-page metadata, hreflang alternates, sitemap.xml, robots.txt, JSON-LD structured data
- **Accessibility**: semantic HTML, ARIA labels, keyboard navigation, visible focus rings, reduced-motion support
- **Performance**: Server Components by default, client components only where interaction requires them, font optimization via `next/font`

---

## Tech Stack

| Concern           | Choice                                             |
| ----------------- | -------------------------------------------------- |
| Framework         | Next.js 16 (App Router, Turbopack)                 |
| Language          | TypeScript 5 (strict)                              |
| Styling           | Tailwind CSS 4 + shadcn/ui (New York style)       |
| Icons             | lucide-react                                       |
| Animation         | Framer Motion (subtle, motion-reduced by default) |
| i18n              | next-intl v4 (`always` locale prefix)              |
| Forms             | react-hook-form + Zod                              |
| Fonts             | Inter + Vazirmatn via `next/font/google`           |

---

## Project Structure

```
src/
  app/
    [locale]/
      layout.tsx           # Locale-aware root layout (sets <html lang dir>)
      page.tsx             # Homepage
      about/page.tsx       # About Us
      services/
        page.tsx           # Services overview
        [slug]/page.tsx    # Service detail (27 routes, statically generated)
      contact/page.tsx     # Contact page with validated form
    layout.tsx             # Root HTML shell (fonts, Toaster)
    page.tsx               # "/" → redirect to /fa (default locale)
    robots.ts              # Dynamic robots.txt
    sitemap.ts             # Multilingual sitemap.xml with hreflang
  components/
    layout/                # Header, Footer, MobileNav, LanguageSwitcher, Logo
    sections/              # Hero, Services, Why, Approach, Technology, CTA
    shared/                # Section, SectionHeading, PageHeader
    services/              # (reserved for service components)
    contact/               # ContactForm (RHF + Zod)
    seo/                   # OrganizationJsonLd
    ui/                    # shadcn/ui component library
  config/
    site.ts                # Brand, contact, social placeholders (env-driven)
    navigation.ts          # Nav structure + localizedHref helper
    services.ts            # 4 categories + 27 services + helpers
  i18n/
    routing.ts             # Locales (fa default), defaultLocale, navigation helpers
    request.ts             # Server-side message loader
  messages/
    fa.json                # Persian translations (incl. all 27 service bodies)
    en.json                # English translations (incl. all 27 service bodies)
  lib/
    utils.ts               # cn() class merge helper
    validations.ts         # contactFormSchema (Zod)
  proxy.ts                 # next-intl locale routing + cookie persistence (Next.js 16 proxy)
  styles / globals.css     # Design tokens + base styles
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (or Bun 1.1+)
- npm / pnpm / bun

### Install

```bash
bun install
# or
npm install
```

### Configure environment

Copy the example file and fill in real values:

```bash
cp .env.example .env.local
```

Required variables (see `.env.example` for the full list):

- `NEXT_PUBLIC_SITE_URL` — canonical site URL
- `NEXT_PUBLIC_CONTACT_EMAIL` — public business email
- `NEXT_PUBLIC_CONTACT_PHONE` — public business phone
- `NEXT_PUBLIC_CONTACT_ADDRESS` — office address
- `NEXT_PUBLIC_SOCIAL_LINKEDIN` / `NEXT_PUBLIC_SOCIAL_GITHUB` / `NEXT_PUBLIC_SOCIAL_TWITTER`
- `CONTACT_FORM_ENDPOINT` — (optional) backend URL for the contact form

> **Note:** Contact details and social URLs ship as **clearly-marked placeholders**. Replace them before going to production.

### Run the dev server

```bash
bun run dev
# or
npm run dev
```

Visit `http://localhost:3000/` — the root path redirects to the default locale (`/fa`, Persian).

### Production build

```bash
bun run build
bun run start
```

---

## Internationalization

- Locales: `fa` (default), `en`
- Routing: `always` locale prefix — every route is under `/fa` or `/en`
- Persian pages set `dir="rtl"` on `<html>` automatically; layouts use logical CSS properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`)
- Language switcher preserves the current page when a translation exists
- All user-facing copy is sourced from `src/messages/{fa,en}.json` — no hardcoded strings in components

### Locale resolution strategy

First-time visitors always receive Persian (the application default) regardless of their browser's `Accept-Language` setting — the `Accept-Language` header is never consulted. An explicitly-selected language is persisted in the `NEXT_LOCALE` cookie by the proxy middleware (`src/proxy.ts`), so returning visitors continue to see their chosen language across navigations and refreshes.

The proxy middleware (Next.js 16 `proxy.ts`, the renamed `middleware.ts`) handles locale resolution:

1. If the URL has a locale prefix (`/fa/...` or `/en/...`) → next-intl middleware handles it and syncs the cookie to the URL prefix.
2. If the URL has no locale prefix (e.g. `/` or `/about`):
   - Read the `NEXT_LOCALE` cookie.
   - If a valid cookie exists → redirect to that locale.
   - Otherwise → redirect to the default locale (Persian).

To change the default locale, edit `src/i18n/routing.ts`:

```ts
export const defaultLocale: Locale = "fa"; // change to "en" if desired
```

---

## Services Architecture

All 27 services are defined in `src/config/services.ts`. Each service has:

- `slug` — URL segment (`/en/services/server-architecture`)
- `category` — one of `infrastructure`, `networking`, `software`, `web-mobile`
- `icon` — Lucide icon component
- `i18nKey` — points to the translation block in `messages/{locale}.json`

The service detail page at `src/app/[locale]/services/[slug]/page.tsx` is a **single reusable template** — adding a new service is a one-line change in `services.ts` plus the matching i18n entries.

---

## SEO

- Per-page `generateMetadata` with title, description, canonical, OpenGraph, Twitter, hreflang alternates
- `src/app/sitemap.ts` — multilingual sitemap with hreflang `alternates.languages` for every route
- `src/app/robots.ts` — dynamic robots.txt pointing to the sitemap
- `OrganizationJsonLd` — schema.org Organization structured data on the homepage

---

## Accessibility (WCAG 2.2 AA targets)

- Semantic HTML (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`)
- ARIA labels on icon-only buttons (mobile menu toggle, language switcher, scroll-to-top)
- Visible focus rings (`focus-visible:ring-2`)
- Keyboard-accessible dropdowns, sheets, accordions (Radix UI primitives)
- Color contrast targets AA in both light and dark modes
- `prefers-reduced-motion` honored globally (CSS + Framer Motion)

---

## Contact Form

The form is a **frontend UI** that validates with Zod and React Hook Form. It does **not** submit to a backend by default — submitting shows a success state after a simulated delay.

To wire it to a real backend:

1. Implement `POST /api/contact` (or any endpoint of your choice)
2. Set `CONTACT_FORM_ENDPOINT` in `.env.local`
3. Update `onSubmit` in `src/components/contact/contact-form.tsx` to `fetch()` that endpoint

---

## Deployment

This is a standard Next.js 16 App Router project — deploy on Vercel, Netlify, or any Node-compatible host.

For Vercel:

```bash
vercel deploy
```

Set the environment variables from `.env.example` in the Vercel dashboard.

For a self-hosted build:

```bash
bun run build
bun run start  # serves the standalone build
```

---

## Known Limitations

1. **Contact form** does not deliver messages yet — requires a backend endpoint to be wired up (clearly documented in `.env.example`).
2. **Contact info, social links, and address** are placeholders — replace before production.
3. **Open Graph images** are referenced but not generated. Add a custom OG image at `public/og.png` or implement `ImageResponse` for dynamic OG generation.

---

## License

© SAFE DATA. All rights reserved.
