"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/shared/section";
import { serviceCategories } from "@/config/services";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Services overview section.
 *
 * Design intent:
 *  - Avoids a uniform 4-card grid. Instead the first category is given an
 *    editorial "feature" treatment (wide, with a larger icon and a side
 *    rule), while the remaining categories use a tighter 3-up layout.
 *  - Cards use a left-aligned accent stripe on hover (not a top stripe),
 *    reinforcing the editorial / index-card metaphor.
 *  - Numbered with `font-numeric` mono labels for technical credibility.
 */
export function ServicesSection() {
  const t = useTranslations();
  const [feature, ...rest] = serviceCategories;

  return (
    <Section tone="default">
      <SectionHeading
        eyebrow={t("servicesSection.eyebrow")}
        title={t("servicesSection.title")}
        subtitle={t("servicesSection.subtitle")}
      />

      {/* Feature card — first category, wide */}
      <FeatureCategoryCard slug={feature.slug} i18nKey={feature.i18nKey} icon={feature.icon} index={0} />

      {/* Remaining categories — 3-up */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((cat, idx) => {
          const CatIcon = cat.icon;
          return (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--surface)] p-6 transition-all hover:-translate-y-0.5 hover:border-accent-brand/40 hover:shadow-md"
            >
              {/* Left accent stripe on hover — editorial index-card metaphor */}
              <div
                className="absolute inset-y-0 start-0 w-0.5 origin-top scale-y-0 bg-accent-brand transition-transform duration-300 group-hover:scale-y-100"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand">
                  <CatIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-numeric text-xs text-[var(--text-muted)]">
                  {String(idx + 2).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {t(`${cat.i18nKey}.name`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t(`${cat.i18nKey}.description`)}
              </p>
              <Link
                href={`/services#${cat.slug}`}
                className={cn(
                  "mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-brand",
                  "transition-opacity hover:opacity-80",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-md",
                )}
              >
                {t("servicesSection.learnMore")}
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl-flip rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/services">
            {t("servicesSection.viewAll")}
            <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}

function FeatureCategoryCard({
  slug,
  i18nKey,
  icon: Icon,
  index,
}: {
  slug: string;
  i18nKey: string;
  icon: React.ComponentType<{ className?: string }>;
  index: number;
}) {
  const t = useTranslations();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group relative mt-12 overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--surface)] transition-all hover:border-accent-brand/40 hover:shadow-md"
    >
      <div className="grid grid-cols-1 gap-0 md:grid-cols-12">
        {/* Left accent column — a vertical rule with the icon + number */}
        <div className="flex items-center gap-4 border-b border-[var(--divider)] p-6 md:border-b-0 md:border-e md:p-8 md:col-span-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent-brand/10 text-accent-brand">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <div className="font-numeric text-xs text-[var(--text-muted)]">
              {String(index + 1).padStart(2, "0")} / {String(serviceCategories.length).padStart(2, "0")}
            </div>
            <div className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-accent-brand">
              {t("servicesSection.eyebrow")}
            </div>
          </div>
        </div>
        {/* Right content */}
        <div className="p-6 md:p-8 md:col-span-8">
          <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {t(`${i18nKey}.name`)}
          </h3>
          <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-[var(--text-secondary)]">
            {t(`${i18nKey}.description`)}
          </p>
          <Link
            href={`/services#${slug}`}
            className={cn(
              "mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-brand",
              "transition-opacity hover:opacity-80",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-md",
            )}
          >
            {t("servicesSection.learnMore")}
            <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
