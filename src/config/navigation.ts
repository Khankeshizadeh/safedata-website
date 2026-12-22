import type { Locale } from "@/i18n/routing";

/**
 * Navigation config — labels are i18n keys, looked up at render time so the
 * structure stays locale-agnostic.
 */
export type NavItem = {
  /** i18n key under `nav.*` used for the visible label */
  labelKey: string;
  /** Pathname relative to the locale root, e.g. "services" → /en/services */
  href: string;
};

export type NavMegaMenuItem = NavItem & {
  /** i18n key under `servicesPage.categories.*.name` */
  categoryKey: string;
};

export const mainNav: NavItem[] = [
  { labelKey: "nav.home", href: "" },
  { labelKey: "nav.services", href: "services" },
  { labelKey: "nav.portfolio", href: "portfolio" },
  { labelKey: "nav.articles", href: "articles" },
  { labelKey: "nav.about", href: "about" },
  { labelKey: "nav.contact", href: "contact" },
];

/**
 * Build a localized href. Empty segment collapses to `/${locale}` (homepage).
 * Keeps the navigation logic in one place so all components stay in sync.
 */
export function localizedHref(locale: Locale, href: string): string {
  const trimmed = href.replace(/^\/+/, "").trim();
  return trimmed ? `/${locale}/${trimmed}` : `/${locale}`;
}
