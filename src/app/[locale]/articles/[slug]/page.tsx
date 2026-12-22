import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CtaSection } from "@/components/sections/cta-section";
import { getArticleBySlug, getArticleSlugs } from "@/config/articles";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const t = await getTranslations({
    locale,
    namespace: `articles.${article.i18nKey}`,
  });
  const title = t("title");
  const description = t("excerpt");
  const url = `${siteConfig.url}/${locale}/articles/${slug}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fa: `${siteConfig.url}/fa/articles/${slug}`,
        en: `${siteConfig.url}/en/articles/${slug}`,
        "x-default": `${siteConfig.url}/fa/articles/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const activeLocale = locale as Locale;
  setRequestLocale(activeLocale);
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const t = await getTranslations({
    locale,
    namespace: `articles.${article.i18nKey}`,
  });
  const tPage = await getTranslations({ locale, namespace: "articlesPage" });

  const dateLabel = new Intl.DateTimeFormat(
    activeLocale === "fa" ? "fa-IR" : "en-US",
    { dateStyle: "long" },
  ).format(new Date(`${article.date}T00:00:00`));

  return (
    <>
      <PageHeader
        eyebrow={tPage("eyebrow")}
        title={t("title")}
        subtitle={t("excerpt")}
      />

      <Section tone="default" containerClassName="max-w-3xl">
        {/* Meta line */}
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--text-muted)]">
          <span>{tPage("publishedLabel")}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.date}>{dateLabel}</time>
          <span aria-hidden="true">·</span>
          <span>{t("readingTime")}</span>
        </p>

        {/* Body blocks, with posters placed after their matching block */}
        <div className="mt-8">
          {article.blocks.map((block) => {
            const figure = article.figures.find((f) => f.after === block.key);
            return (
              <div key={block.key} className="mt-10 first:mt-0">
                {block.withHeading && (
                  <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground">
                    {t(`blocks.${block.key}.heading`)}
                  </h2>
                )}
                <p className="mt-4 text-pretty leading-8 text-[var(--text-secondary)]">
                  {t(`blocks.${block.key}.p1`)}
                </p>
                <p className="mt-4 text-pretty leading-8 text-[var(--text-secondary)]">
                  {t(`blocks.${block.key}.p2`)}
                </p>
                {figure && (
                  <figure className="mt-8">
                    <div className="overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--surface-sunken)]">
                      <Image
                        src={figure.src}
                        alt={figure.alt[activeLocale]}
                        sizes="(min-width: 768px) 768px, calc(100vw - 2rem)"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {figure.caption[activeLocale]}
                    </figcaption>
                  </figure>
                )}
              </div>
            );
          })}
        </div>

        {/* Back link */}
        <div className="mt-12 border-t border-[var(--divider)] pt-6">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-brand transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4 rtl-flip" aria-hidden="true" />
            {tPage("backToArticles")}
          </Link>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
