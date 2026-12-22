import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  Target,
  Eye,
  Compass,
  ShieldCheck,
  MessagesSquare,
  Wrench,
  Layers,
  Hourglass,
  Building2,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Section, SectionHeading } from "@/components/shared/section";
import { CtaSection } from "@/components/sections/cta-section";
import { siteConfig } from "@/config/site";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  const url = `${siteConfig.url}/${locale}/about`;
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: url,
      languages: {
        fa: `${siteConfig.url}/fa/about`,
        en: `${siteConfig.url}/en/about`,
        "x-default": `${siteConfig.url}/fa/about`,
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

const VALUES = [
  { key: "engineeringRigor", icon: Compass },
  { key: "securityFirst", icon: ShieldCheck },
  { key: "honesty", icon: MessagesSquare },
  { key: "ownership", icon: Wrench },
  { key: "pragmatism", icon: Layers },
  { key: "longTerm", icon: Hourglass },
] as const;

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "aboutPage" });

  return (
    <>
      <PageHeader
        eyebrow={t("title")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      {/* Intro */}
      <Section tone="default">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={undefined}
              title={t("intro.title")}
            />
            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {t("intro.body")}
            </p>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--divider)] bg-[var(--surface-sunken)] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Building2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-numeric text-xs uppercase tracking-wider text-accent-brand">
                    {t("title")}
                  </div>
                  <div className="text-lg font-bold text-foreground">
                    {t("sidebar.category")}
                  </div>
                </div>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--divider)] pb-3">
                  <dt className="text-[var(--text-muted)]">{t("sidebar.focus")}</dt>
                  <dd className="font-medium text-foreground">{t("sidebar.focusValue")}</dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--divider)] pb-3">
                  <dt className="text-[var(--text-muted)]">{t("sidebar.languages")}</dt>
                  <dd className="font-medium text-foreground" dir="ltr">{t("sidebar.languagesValue")}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">{t("sidebar.practiceAreas")}</dt>
                  <dd className="font-medium text-foreground font-numeric">{t("sidebar.practiceAreasValue")}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section tone="sunken">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-[var(--divider)] bg-[var(--surface)] p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {t("mission.title")}
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {t("mission.body")}
            </p>
          </article>
          <article className="rounded-xl border border-[var(--divider)] bg-[var(--surface)] p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {t("vision.title")}
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {t("vision.body")}
            </p>
          </article>
        </div>
      </Section>

      {/* Values */}
      <Section tone="default">
        <SectionHeading
          eyebrow={t("values.title")}
          title={t("values.title")}
          subtitle={t("values.subtitle")}
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v, idx) => {
            const Icon = v.icon;
            return (
              <article
                key={v.key}
                className="rounded-xl border border-[var(--divider)] bg-[var(--surface)] p-6 transition-colors hover:border-accent-brand/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-numeric text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {t(`values.items.${v.key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t(`values.items.${v.key}.description`)}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Philosophy & tech approach */}
      <Section tone="sunken">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {t("philosophy.title")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {t("philosophy.body")}
            </p>
          </article>
          <article>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {t("techApproach.title")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {t("techApproach.body")}
            </p>
          </article>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
