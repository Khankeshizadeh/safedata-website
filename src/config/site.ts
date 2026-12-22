/**
 * Centralized site configuration.
 * Values that are placeholders (clearly marked) should be replaced with real
 * company data before production deployment.
 */
export const siteConfig = {
  name: "SAFE DATA",
  shortName: "SAFE DATA",
  description:
    "SAFE DATA designs, implements, and maintains enterprise IT infrastructure, secure networks, and custom software for businesses scaling their technology.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://safedata.example",
  ogImage: "/og.png",

  // ── Replaceable contact placeholders ────────────────────────────────
  contact: {
    // PLACEHOLDER — replace with the real business email before production.
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@safedata.example",
    // PLACEHOLDER — replace with the real business phone before production.
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+98 21 0000 0000",
    // PLACEHOLDER — replace with the real office address before production.
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS ?? "Tehran, Iran",
    hours: {
      en: "Sun–Thu, 9:00–18:00",
      fa: "یکشنبه تا پنجشنبه، ۹:۰۰–۱۸:۰۰",
    },
  },

  // ── Replaceable social placeholders ──────────────────────────────────
  social: {
    // PLACEHOLDER — replace with real social URLs before production.
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN ?? "https://www.linkedin.com",
    github: process.env.NEXT_PUBLIC_SOCIAL_GITHUB ?? "https://www.github.com",
    twitter: process.env.NEXT_PUBLIC_SOCIAL_TWITTER ?? "https://www.twitter.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
