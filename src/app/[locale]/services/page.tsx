import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CtaSection } from "@/components/sections/cta-section";
import { serviceCategories, getServicesByCategory } from "@/config/services";
import { siteConfig } from "@/config/site";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicesPage" });
  const url = `${siteConfig.url}/${locale}/services`;
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: url,
      languages: {
        fa: `${siteConfig.url}/fa/services`,
        en: `${siteConfig.url}/en/services`,
        "x-default": `${siteConfig.url}/fa/services`,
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

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "servicesPage" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tRoot = await getTranslations({ locale });

  return (
    <>
      <PageHeader
        eyebrow={tNav("services")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      {serviceCategories.map((cat, catIdx) => {
        const CatIcon = cat.icon;
        const servicesInCat = getServicesByCategory(cat.slug);
        return (
          <Section
            key={cat.slug}
            id={cat.slug}
            tone={catIdx % 2 === 1 ? "sunken" : "default"}
          >
            {/* Category header */}
            <div className="flex flex-col gap-4 border-b border-[var(--divider)] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <CatIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-numeric text-xs uppercase tracking-wider text-accent-brand">
                    {String(catIdx + 1).padStart(2, "0")} / {String(serviceCategories.length).padStart(2, "0")}
                  </span>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {t(`categories.${cat.slug === "web-mobile" ? "webMobile" : cat.slug}.name`)}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t(`categories.${cat.slug === "web-mobile" ? "webMobile" : cat.slug}.description`)}
                  </p>
                </div>
              </div>
            </div>

            {/* Service cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicesInCat.map((s) => {
                const ServiceIcon = s.icon;
                return (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="group relative flex flex-col rounded-xl border border-[var(--divider)] bg-[var(--surface)] p-5 transition-all hover:-translate-y-0.5 hover:border-accent-brand/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand">
                        <ServiceIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-[var(--text-muted)] transition-all group-hover:translate-x-0.5 group-hover:text-accent-brand rtl-flip rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-foreground">
                      {tRoot(`${s.i18nKey}.title`)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {tRoot(`${s.i18nKey}.shortDescription`)}
                    </p>
                  </Link>
                );
              })}
            </div>
          </Section>
        );
      })}

      <CtaSection />
    </>
  );
}
