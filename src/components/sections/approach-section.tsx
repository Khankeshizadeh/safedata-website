"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Search, ClipboardList, PencilRuler, Hammer, RefreshCw } from "lucide-react";
import { Section, SectionHeading } from "@/components/shared/section";

const STEPS = [
  { key: "discover", icon: Search },
  { key: "analyze", icon: ClipboardList },
  { key: "design", icon: PencilRuler },
  { key: "implement", icon: Hammer },
  { key: "optimize", icon: RefreshCw },
] as const;

/**
 * Approach section — editorial step flow.
 *
 * Design intent: on desktop, the five steps form a horizontal sequence with
 * a connecting hairline rule; on mobile/tablet they collapse into a
 * vertical timeline. Each step has a mono numeric label and a circular
 * icon marker that picks up the accent on hover.
 */
export function ApproachSection() {
  const t = useTranslations("approachSection");

  return (
    <Section tone="default">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <div className="mt-14">
        {/* Desktop horizontal flow */}
        <ol className="relative hidden lg:block">
          {/* Connecting line */}
          <div
            className="absolute start-0 top-7 h-px w-full bg-gradient-to-r from-transparent via-[var(--divider)] to-transparent"
            aria-hidden="true"
          />
          <div className="grid grid-cols-5 gap-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.key}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--divider)] bg-[var(--surface)] transition-colors group-hover:border-accent-brand group-hover:text-accent-brand">
                    <Icon className="h-5 w-5 text-accent-brand" aria-hidden="true" />
                  </div>
                  <span className="mt-2 font-numeric text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t("phaseLabel")} {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {t(`steps.${step.key}.title`)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {t(`steps.${step.key}.description`)}
                  </p>
                </motion.li>
              );
            })}
          </div>
        </ol>

        {/* Mobile / tablet vertical flow */}
        <ol className="space-y-4 lg:hidden">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.key}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex gap-4 rounded-xl border border-[var(--divider)] bg-[var(--surface)] p-4"
              >
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--divider)] bg-[var(--surface-sunken)]">
                    <Icon className="h-5 w-5 text-accent-brand" aria-hidden="true" />
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div className="mt-1 h-full w-px flex-1 bg-[var(--divider)]" aria-hidden="true" />
                  )}
                </div>
                <div className="pb-2">
                  <span className="font-numeric text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t("phaseLabel")} {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-0.5 text-base font-semibold text-foreground">
                    {t(`steps.${step.key}.title`)}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t(`steps.${step.key}.description`)}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
