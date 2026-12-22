import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WhySection } from "@/components/sections/why-section";
import { ApproachSection } from "@/components/sections/approach-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { CtaSection } from "@/components/sections/cta-section";
import { OrganizationJsonLd } from "@/components/seo/organization-jsonld";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://safedata.example";
  return {
    title: t("defaultTitle"),
    description: t("defaultDescription"),
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        fa: `${siteUrl}/fa`,
        en: `${siteUrl}/en`,
        "x-default": `${siteUrl}/fa`,
      },
    },
    openGraph: {
      title: t("defaultTitle"),
      description: t("defaultDescription"),
      url: `${siteUrl}/${locale}`,
      siteName: t("siteName"),
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
    },
  };
}

export default async function HomePage({
  params,
}: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <OrganizationJsonLd />
      <HeroSection />
      <ServicesSection />
      <WhySection />
      <ApproachSection />
      <TechnologySection />
      <PortfolioSection />
      <CtaSection />
    </>
  );
}
