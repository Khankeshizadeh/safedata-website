"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/shared/section";
import { PortfolioGrid } from "./portfolio-grid";
import { featuredPortfolioIds, getPortfolioById } from "@/config/portfolio";

/**
 * Portfolio section — a curated subset of SafeData's completed works.
 * The full gallery lives on /portfolio; this section links to it, so the
 * presentation logic is shared through PortfolioGrid (no duplicate grids).
 */
export function PortfolioSection() {
  const t = useTranslations("portfolioSection");

  const featured = featuredPortfolioIds
    .map((id) => getPortfolioById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <Section tone="default">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <PortfolioGrid items={featured} />

      <div className="mt-10 flex justify-center">
        <Button asChild size="lg" variant="outline" className="border-[var(--divider)]">
          <Link href="/portfolio">
            {t("viewAll")}
            <ArrowRight className="ms-1 h-4 w-4 rtl-flip" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
