import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/routing";

import poster1 from "@/assets/articles/layer-sample-pic-1.jpg";
import poster2 from "@/assets/articles/layer-sample-pic-2.jpg";
import poster3 from "@/assets/articles/layer-sample-pic-3.jpg";
import poster4 from "@/assets/articles/layer-sample-pic-4.png";

/**
 * Articles — editorial posts for the Articles section.
 *
 * Content lives in the i18n messages under `articles.<i18nKey>`; this config
 * only holds routing, ordering, the publication date, and the poster
 * figures (with neutral bilingual alt text / captions that describe what
 * each poster actually depicts).
 */
export type ArticleFigure = {
  src: StaticImageData;
  /** The figure renders directly after the block with this key. */
  after: string;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
};

export type ArticleBlock = {
  key: string;
  withHeading: boolean;
};

export type Article = {
  slug: string;
  /** i18n namespace holding the article content: articles.<i18nKey> */
  i18nKey: string;
  /** Publication date (ISO yyyy-mm-dd). */
  date: string;
  blocks: ArticleBlock[];
  figures: ArticleFigure[];
};

export const articles: Article[] = [
  {
    slug: "data-center-network-infrastructure",
    i18nKey: "dataCenterInfrastructure",
    date: "2026-12-22",
    blocks: [
      { key: "intro", withHeading: false },
      { key: "facility", withHeading: true },
      { key: "cabling", withHeading: true },
      { key: "operations", withHeading: true },
      { key: "workplace", withHeading: true },
      { key: "closing", withHeading: true },
    ],
    figures: [
      {
        src: poster1,
        after: "facility",
        alt: {
          en: "Illuminated server rack aisle inside a data center",
          fa: "راهروی رک‌های سرور روشن درون یک داده‌کاوه",
        },
        caption: {
          en: "A data center hall: rack rows, status LEDs and structured cable trays.",
          fa: "سالن داده‌کاوه: ردیف رک‌ها، چراغ‌های وضعیت و سینی‌های کابل ساخت‌یافته.",
        },
      },
      {
        src: poster2,
        after: "cabling",
        alt: {
          en: "Close-up of neatly cabled patch panels and network switches",
          fa: "نمای نزدیک پنل‌های پچ و سوئیچ‌های شبکه با کابل‌کشی مرتب",
        },
        caption: {
          en: "Structured cabling up close — patch panels, switches and tidy cable runs.",
          fa: "کابل‌کشی ساخت‌یافته از نزدیک — پنل پچ، سوئیچ و مسیرهای منظم کابل.",
        },
      },
      {
        src: poster3,
        after: "operations",
        alt: {
          en: "Network operations center with a large monitoring video wall",
          fa: "مرکز عملیات شبکه با دیوارنمایش بزرگ پایش",
        },
        caption: {
          en: "A network operations center (NOC), where services are watched and incidents are handled.",
          fa: "مرکز عملیات شبکه (NOC)؛ جایی که سرویس‌ها پایش و رخدادها مدیریت می‌شوند.",
        },
      },
      {
        src: poster4,
        after: "workplace",
        alt: {
          en: "Large open-plan office floor with staff working at long desks",
          fa: "طبقه‌ی اداری باز بزرگ با کارکنان در پشت میزهای کاری",
        },
        caption: {
          en: "The same layered infrastructure, delivered all the way to the workplace.",
          fa: "همان زیرساخت لایه‌ای، تا محیط کار سازمانی ارائه می‌شود.",
        },
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticleSlugs(): string[] {
  return articles.map((article) => article.slug);
}
