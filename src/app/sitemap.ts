import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { locales, defaultLocale, type Locale } from "@/i18n/routing";
import { services } from "@/config/services";
import { articles } from "@/config/articles";

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

/**
 * Generate a multilingual sitemap covering all localized routes.
 * Each entry lists hreflang alternates for `en` and `fa`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteConfig.url;
  const now = new Date();

  const staticRoutes = ["", "services", "portfolio", "articles", "about", "contact"];

  const entries: MetadataRoute.Sitemap = [];

  // Static localized routes
  for (const route of staticRoutes) {
    for (const locale of locales) {
      const path = route === "" ? `/${locale}` : `/${locale}/${route}`;
      entries.push({
        url: `${siteUrl}${path}`,
        lastModified: now,
        changeFrequency: (route === "" ? "weekly" : "monthly") as ChangeFreq,
        priority: route === "" ? 1 : route === "services" ? 0.9 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l: Locale) => [
              l,
              `${siteUrl}/${l}${route ? `/${route}` : ""}`,
            ]),
          ),
        },
      });
    }
  }

  // Service detail routes (localized)
  for (const service of services) {
    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}/services/${service.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as ChangeFreq,
        priority: 0.6,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l: Locale) => [
              l,
              `${siteUrl}/${l}/services/${service.slug}`,
            ]),
          ),
        },
      });
    }
  }

  // Article detail routes (localized)
  for (const article of articles) {
    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}/articles/${article.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as ChangeFreq,
        priority: 0.6,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l: Locale) => [
              l,
              `${siteUrl}/${l}/articles/${article.slug}`,
            ]),
          ),
        },
      });
    }
  }

  // Also include a default-locale root entry for crawlers that don't follow redirects
  entries.push({
    url: `${siteUrl}/${defaultLocale}`,
    lastModified: now,
    changeFrequency: "weekly" as ChangeFreq,
    priority: 1,
  });

  return entries;
}
