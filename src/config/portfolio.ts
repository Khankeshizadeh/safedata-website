import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/routing";

import portfolio1 from "@/assets/portfolio/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio/portfolio-6.jpg";
import portfolio7 from "@/assets/portfolio/portfolio-7.jpg";
import portfolio8 from "@/assets/portfolio/portfolio-8.jpg";
import portfolio9 from "@/assets/portfolio/portfolio-9.jpg";
import portfolio10 from "@/assets/portfolio/portfolio-10.jpg";
import portfolio11 from "@/assets/portfolio/portfolio-11.jpg";

/**
 * Portfolio — SafeData's completed on-site works, shown as project visuals.
 *
 * The photos carry no client names or metadata, so every label is a neutral
 * description of what the image itself shows (cabling & containment, racks
 * and servers, hardware maintenance). No clients, achievements, or technical
 * claims are invented here.
 */
export type PortfolioItem = {
  id: string;
  src: StaticImageData;
  /** Neutral bilingual label describing the work shown in the photo. */
  label: Record<Locale, string>;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    src: portfolio1,
    label: {
      en: "Office structured cabling & containment",
      fa: "کابل‌کشی ساخت‌یافته و کانال‌کشی اداری",
    },
  },
  {
    id: "2",
    src: portfolio2,
    label: {
      en: "Cabling & conduit preparation on site",
      fa: "آماده‌سازی کابل و لوله در محل پروژه",
    },
  },
  {
    id: "3",
    src: portfolio3,
    label: {
      en: "Server & UPS room installation",
      fa: "راه‌اندازی اتاق سرور و UPS",
    },
  },
  {
    id: "4",
    src: portfolio4,
    label: {
      en: "Hardware maintenance & repair",
      fa: "نگهداری و تعمیر سخت‌افزار",
    },
  },
  {
    id: "5",
    src: portfolio5,
    label: {
      en: "On-site device installation",
      fa: "نصب تجهیزات در محل",
    },
  },
  {
    id: "6",
    src: portfolio6,
    label: {
      en: "Rack server deployment",
      fa: "استقرار سرور رکی",
    },
  },
  {
    id: "7",
    src: portfolio7,
    label: {
      en: "Patch panel termination",
      fa: "پایان‌کاری پنل پچ",
    },
  },
  {
    id: "8",
    src: portfolio8,
    label: {
      en: "Network rack & switch assembly",
      fa: "مونتاژ رک شبکه و سوئیچ",
    },
  },
  {
    id: "9",
    src: portfolio9,
    label: {
      en: "Cable trunking installation",
      fa: "نصب کانال کابل",
    },
  },
  {
    id: "10",
    src: portfolio10,
    label: {
      en: "Containment & cable management",
      fa: "کانال‌کشی و مدیریت کابل",
    },
  },
  {
    id: "11",
    src: portfolio11,
    label: {
      en: "Skirting duct & termination works",
      fa: "کانال کابل و پایان‌کاری",
    },
  },
];

/** Ids featured in the homepage portfolio section (a curated subset). */
export const featuredPortfolioIds = ["1", "3", "4", "6", "8", "11"];

export function getPortfolioById(id: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => item.id === id);
}
