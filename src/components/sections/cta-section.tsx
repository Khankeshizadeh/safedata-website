"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * CTA section — full-bleed brand band.
 *
 * Design intent:
 *  - Uses the deep brand surface token (--brand-deep), which adapts to the
 *    active theme (luminous near-white in dark mode, deep navy in light).
 *  - Architectural grid at low opacity, a single off-center accent glow.
 *  - Centered editorial headline with a mono eyebrow label.
 *  - The primary CTA button uses the accent-brand fill (cyan) on top of the
 *    brand band, providing strong contrast in both themes.
 */
export function CtaSection() {
  const t = useTranslations("ctaSection");

  return (
    <section className="relative overflow-hidden border-y border-[var(--divider)] bg-[var(--brand-deep)] py-16 text-[var(--primary-foreground)] md:py-24">
      {/* Background grid */}
      <div
        className="absolute inset-0 bg-grid opacity-[0.08]"
        aria-hidden="true"
      />
      {/* Accent glow */}
      <div
        className="absolute -top-24 end-1/4 h-64 w-[32rem] rounded-full bg-accent-brand/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-numeric text-xs font-semibold uppercase tracking-[0.18em] text-accent-brand backdrop-blur">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {t("eyebrow")}
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-accent-brand text-[var(--accent-foreground)] hover:bg-accent-brand/90"
            >
              <Link href="/contact">
                {t("primaryCta")}
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 bg-transparent text-white hover:bg-white/5 hover:text-white"
            >
              <Link href="/services">{t("secondaryCta")}</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
