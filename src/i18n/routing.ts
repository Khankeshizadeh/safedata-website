import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const locales = ["fa", "en"] as const;
export type Locale = (typeof locales)[number];

/**
 * Persian (`fa`) is the application default locale.
 *
 * `localeDetection: false` tells the next-intl middleware to never
 * negotiate the locale from the `Accept-Language` header. The custom
 * proxy in `src/proxy.ts` adds cookie-based persistence on top of this:
 *   - First-time visitors (no `NEXT_LOCALE` cookie) → default locale (fa)
 *   - Returning visitors with a saved preference → their chosen locale
 *
 * Both layers together satisfy the requirement that Persian is the
 * actual default, while an explicitly-selected English preference is
 * preserved across navigations and refreshes.
 */
export const defaultLocale: Locale = "fa";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "always",
  localeDetection: false,
});

/**
 * Name of the cookie used by next-intl to persist the user's last
 * explicitly-selected locale. Kept in sync by the proxy middleware.
 */
export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  fa: "فارسی",
};

// Lightweight navigation helpers typed against our route map.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
