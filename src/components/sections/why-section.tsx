"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  Layers,
  ShieldCheck,
  TrendingUp,
  Wrench,
  Headphones,
  Boxes,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/shared/section";

const ITEMS = [
  { key: "endToEnd", icon: Layers },
  { key: "securityFirst", icon: ShieldCheck },
  { key: "scalable", icon: TrendingUp },
  { key: "customized", icon: Wrench },
  { key: "support", icon: Headphones },
  { key: "integrated", icon: Boxes },
] as const;

/**
 * Why section — border-separated index layout.
 *
 * Design intent: instead of 6 floating rounded cards, the six items sit on
 * a single shared surface, separated by hairline dividers (a 3×2 grid with
 * border-collapse). This reads as one structured matrix rather than six
 * isolated components — reinforcing the "integrated practice" message.
 */
export function WhySection() {
  const t = useTranslations("whySection");

  return (
    <Section tone="sunken">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--divider)] sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.key}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative bg-[var(--surface)] p-6 transition-colors hover:bg-[var(--surface-elevated)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand transition-colors group-hover:bg-accent-brand group-hover:text-[var(--accent-foreground)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-numeric text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {t(`items.${item.key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t(`items.${item.key}.description`)}
              </p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
