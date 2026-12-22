import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CtaSection } from "@/components/sections/cta-section";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { portfolioItems } from "@/config/portfolio";
import { siteConfig } from "@/config/site";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "portfolioPage" });
  const url = `${siteConfig.url}/${locale}/portfolio`;
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: url,
      languages: {
        fa: `${siteConfig.url}/fa/portfolio`,
        en: `${siteConfig.url}/en/portfolio`,
        "x-default": `${siteConfig.url}/fa/portfolio`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("subtitle"),
      url,
      type: "website",
    },
  };
}

export default async function PortfolioPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "portfolioPage" });

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <Section tone="default">
        <PortfolioGrid items={portfolioItems} />
      </Section>

      <CtaSection />
    </>
  );
}
