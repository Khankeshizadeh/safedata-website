import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Wrench,
  ListChecks,
  GitBranch,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CtaSection } from "@/components/sections/cta-section";
import {
  serviceCategories,
  getServiceBySlug,
  getServiceSlugs,
  getRelatedServices,
} from "@/config/services";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const t = await getTranslations({
    locale,
    namespace: `services.items.${service.i18nKey.split(".").pop()}`,
  });
  const title = t("title");
  const description = t("shortDescription");
  const url = `${siteConfig.url}/${locale}/services/${slug}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fa: `${siteConfig.url}/fa/services/${slug}`,
        en: `${siteConfig.url}/en/services/${slug}`,
        "x-default": `${siteConfig.url}/fa/services/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const category = serviceCategories.find((c) => c.slug === service.category)!;
  const related = getRelatedServices(slug, 3);
  const serviceKey = service.i18nKey.split(".").pop()!;

  const t = await getTranslations({
    locale,
    namespace: `services.items.${serviceKey}`,
  });
  const tDetail = await getTranslations({
    locale,
    namespace: "serviceDetail",
  });
  const tNav = await getTranslations({ locale, namespace: "nav" });

  // Fetch related service titles in parallel (server-side).
  const relatedWithTitles = await Promise.all(
    related.map(async (r) => {
      const rKey = r.i18nKey.split(".").pop()!;
      const tR = await getTranslations({
        locale,
        namespace: `services.items.${rKey}`,
      });
      return { service: r, title: tR("title") };
    }),
  );

  const processSteps = [
    { titleKey: "step1Title", descKey: "step1Desc", icon: Lightbulb },
    { titleKey: "step2Title", descKey: "step2Desc", icon: ListChecks },
    { titleKey: "step3Title", descKey: "step3Desc", icon: Wrench },
    { titleKey: "step4Title", descKey: "step4Desc", icon: CheckCircle2 },
    { titleKey: "step5Title", descKey: "step5Desc", icon: GitBranch },
  ];

  return (
    <>
      <PageHeader
        eyebrow={tNav("services")}
        title={t("title")}
        subtitle={t("shortDescription")}
      />

      <Section className="bg-background">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
        >
          <Link
            href="/services"
            className="transition-colors hover:text-foreground"
          >
            {tNav("services")}
          </Link>
          <span aria-hidden="true">/</span>
          <span
            id={`category-${service.category}`}
            className="text-accent-brand"
          >
            {tNav(`megaMenu.${category.slug === "web-mobile" ? "webMobile" : category.slug}`)}
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Main content */}
          <div className="lg:col-span-8">
            {/* Overview */}
            <DetailBlock
              icon={<ListChecks className="h-5 w-5" />}
              label={tDetail("labels.overview")}
            >
              <p className="text-base leading-relaxed text-foreground/90">
                {t("overview")}
              </p>
            </DetailBlock>

            {/* Challenges */}
            <DetailBlock
              icon={<AlertTriangle className="h-5 w-5" />}
              label={tDetail("labels.challenges")}
              accent="amber"
            >
              <p className="text-base leading-relaxed text-foreground/90">
                {t("challenges")}
              </p>
            </DetailBlock>

            {/* Solution */}
            <DetailBlock
              icon={<Lightbulb className="h-5 w-5" />}
              label={tDetail("labels.solution")}
              accent="cyan"
            >
              <p className="text-base leading-relaxed text-foreground/90">
                {t("solution")}
              </p>
            </DetailBlock>

            {/* Capabilities */}
            <DetailBlock
              icon={<Wrench className="h-5 w-5" />}
              label={tDetail("labels.capabilities")}
            >
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.capabilities.map((capKey) => (
                  <li
                    key={capKey}
                    className="flex items-start gap-2.5 rounded-lg border border-[var(--divider)] bg-[var(--surface-sunken)] p-3"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-brand"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-foreground/90">
                      {t(`capabilities.${capKey}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </DetailBlock>

            {/* Process */}
            <DetailBlock
              icon={<GitBranch className="h-5 w-5" />}
              label={tDetail("labels.process")}
            >
              <ol className="relative space-y-5 border-s-2 border-border ps-6">
                {processSteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.titleKey} className="relative">
                      <span
                        className="absolute -start-[1.65rem] flex h-7 w-7 items-center justify-center rounded-full border border-[var(--divider)] bg-[var(--surface)]"
                        aria-hidden="true"
                      >
                        <Icon className="h-3.5 w-3.5 text-accent-brand" />
                      </span>
                      <span className="font-numeric text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        {tDetail("labels.phase")} {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h4 className="mt-0.5 text-base font-semibold text-foreground">
                        {tDetail(`process.${step.titleKey}`)}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {tDetail(`process.${step.descKey}`)}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </DetailBlock>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {/* Service card */}
              <div className="rounded-xl border border-[var(--divider)] bg-[var(--surface)] p-5">
                <div className="flex items-center gap-3 border-b border-[var(--divider)] pb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand">
                    <service.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-numeric text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      {tNav(`megaMenu.${category.slug === "web-mobile" ? "webMobile" : category.slug}`)}
                    </div>
                    <div className="text-sm font-semibold text-foreground">
                      {t("title")}
                    </div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="mt-4 flex items-center justify-between rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {tDetail("labels.cta")}
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
              </div>

              {/* Related services */}
              {relatedWithTitles.length > 0 && (
                <div className="rounded-xl border border-[var(--divider)] bg-[var(--surface)] p-5">
                  <h3 className="font-numeric text-xs font-semibold uppercase tracking-wider text-accent-brand">
                    {tDetail("labels.related")}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {relatedWithTitles.map(({ service: r, title }) => {
                      const RIcon = r.icon;
                      return (
                        <li key={r.slug}>
                          <Link
                            href={`/services/${r.slug}`}
                            className="group flex items-center gap-3 rounded-lg border border-[var(--divider)] bg-[var(--surface-sunken)] p-2.5 transition-colors hover:border-accent-brand/40 hover:bg-[var(--surface)]"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--surface)] text-accent-brand">
                              <RIcon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="flex-1 text-sm font-medium text-foreground/80 group-hover:text-foreground">
                              {title}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-[var(--text-muted)] transition-all group-hover:translate-x-0.5 group-hover:text-accent-brand rtl-flip rtl:group-hover:-translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Back link */}
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 rtl-flip" aria-hidden="true" />
                {tDetail("notFound.back")}
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}

function DetailBlock({
  icon,
  label,
  children,
  accent = "default",
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  accent?: "default" | "amber" | "cyan";
}) {
  const accentClass =
    accent === "amber"
      ? "text-[var(--warning)]"
      : accent === "cyan"
        ? "text-accent-brand"
        : "text-foreground";
  return (
    <section className={cn("mb-10 last:mb-0")}>
      <header className="mb-4 flex items-center gap-2.5">
        <span className={cn("flex h-8 w-8 items-center justify-center rounded-md bg-[var(--surface-sunken)]", accentClass)}>
          {icon}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {label}
        </h2>
      </header>
      <div className="ps-[2.625rem]">{children}</div>
    </section>
  );
}
