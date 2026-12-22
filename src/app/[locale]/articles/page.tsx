import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CtaSection } from "@/components/sections/cta-section";
import { articles } from "@/config/articles";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "articlesPage" });
  const url = `${siteConfig.url}/${locale}/articles`;
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: url,
      languages: {
        fa: `${siteConfig.url}/fa/articles`,
        en: `${siteConfig.url}/en/articles`,
        "x-default": `${siteConfig.url}/fa/articles`,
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

function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", {
    dateStyle: "long",
  }).format(new Date(`${iso}T00:00:00`));
}

export default async function ArticlesPage({ params }: PageProps) {
  const { locale } = await params;
  const activeLocale = locale as Locale;
  setRequestLocale(activeLocale);
  const t = await getTranslations({ locale, namespace: "articlesPage" });
  const articlesWithT = await Promise.all(
    articles.map(async (article) => ({
      article,
      tArticle: await getTranslations({
        locale,
        namespace: `articles.${article.i18nKey}`,
      }),
    })),
  );

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <Section tone="default">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articlesWithT.map(({ article, tArticle }) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--surface)] transition-all hover:-translate-y-0.5 hover:border-accent-brand/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <div className="overflow-hidden border-b border-[var(--divider)]">
                <Image
                  src={article.figures[0].src}
                  alt={article.figures[0].alt[activeLocale]}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {formatDate(article.date, activeLocale)}
                </p>
                <h2 className="mt-2 text-lg font-semibold text-foreground">
                  {tArticle("title")}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tArticle("excerpt")}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-accent-brand">
                  {t("readArticle")}
                  <ArrowRight
                    className="h-4 w-4 rtl-flip transition-transform group-hover:translate-x-0.5 group-hover:rtl:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
