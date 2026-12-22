"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Server, Cpu, Network } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Hero — editorial split layout.
 *
 * Design intent:
 *  - Asymmetric 7/5 grid: long-form copy on the inline-start, a layered
 *    "operations console" visual on the inline-end.
 *  - The console panel uses semantic surface tokens (var(--surface-elevated)
 *    + var(--brand-deep) accents) so it reads correctly in both themes —
 *    no hardcoded navy rectangle.
 *  - Eyebrow uses a live status dot, heading uses tight tracking and text
 *    balance, stats use a vertical hairline divider instead of card tiles.
 *  - Background uses a masked architectural grid that fades into the page,
 *    plus a soft accent glow positioned with logical properties (rtl-safe).
 */
export function HeroSection() {
  const t = useTranslations("hero");

  const stats: Array<{ key: string; value: string }> = [
    { key: "services", value: "servicesValue" },
    { key: "categories", value: "categoriesValue" },
    { key: "languages", value: "languagesValue" },
    { key: "approach", value: "approachValue" },
  ].map((s) => ({
    key: s.key,
    value: t(`stats.${s.value}` as const),
  }));

  return (
    <section className="relative overflow-hidden border-b border-[var(--divider)] bg-background">
      {/* Architectural grid backdrop, masked to fade into the page edges */}
      <div
        className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        aria-hidden="true"
      />
      {/* Soft accent glow, positioned with logical properties (rtl-safe) */}
      <div
        className="absolute -top-40 start-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-accent-brand/10 blur-3xl rtl:translate-x-1/2"
        aria-hidden="true"
      />

      <div className="container-page relative grid grid-cols-1 gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="eyebrow rounded-full border border-[var(--divider)] bg-[var(--surface-sunken)] px-3 py-1 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-brand" />
            </span>
            {t("badge")}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: "easeOut" }}
            className="mt-5 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
          >
            {t("title")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {t("subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/services">
                {t("primaryCta")}
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">{t("secondaryCta")}</Link>
            </Button>
          </motion.div>

          {/* Stats — vertical hairline dividers instead of card tiles */}
          <motion.dl
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
            className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--divider)] pt-6 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.key} className="border-s-2 border-accent-brand/50 ps-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {t(`stats.${s.key}` as const)}
                </dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight text-foreground font-numeric">
                  {s.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative lg:col-span-5"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

function HeroVisual() {
  const t = useTranslations("hero.console");
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
      {/* Outer ring — uses semantic surface tokens, theme-aware */}
      <div className="absolute inset-0 rounded-2xl border border-[var(--divider)] bg-[var(--surface-sunken)]" />

      {/* Inner panel — deep brand surface, adapts via --brand-deep token */}
      <div className="absolute inset-4 overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--brand-deep)] p-6 text-[var(--primary-foreground)] shadow-lg">
        {/* Top status bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent-brand" />
            <span className="text-[11px] font-semibold tracking-wider text-white/70 font-numeric">
              {t("systemStatus")}
            </span>
          </div>
          <span className="text-[11px] font-numeric text-accent-brand">{t("operational")}</span>
        </div>

        {/* Metric tiles */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <MetricTile icon={Server} label={t("metricServers")} value="247" trend="+12" />
          <MetricTile icon={Network} label={t("metricUptime")} value="99.98%" trend="+0.2%" />
          <MetricTile icon={ShieldCheck} label={t("metricThreats")} value="0" trend="blocked" />
          <MetricTile icon={Cpu} label={t("metricAvgLoad")} value="34%" trend="-6%" />
        </div>

        {/* Mini waveform */}
        <div className="mt-4 flex h-14 items-end gap-1">
          {[40, 55, 35, 70, 50, 80, 60, 45, 65, 50, 75, 40, 60, 55, 70, 45, 60, 50, 65, 40].map(
            (h, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-sm bg-gradient-to-t from-accent-brand/30 to-accent-brand"
                initial={{ height: 4 }}
                animate={{ height: `${h}%` }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + i * 0.04,
                  ease: "easeOut",
                }}
              />
            ),
          )}
        </div>

        {/* Bottom indicator strip */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] font-numeric text-white/50">
          <span>{t("nodePrefix")}-A1</span>
          <span>{t("nodePrefix")}-A2</span>
          <span>{t("nodePrefix")}-B1</span>
          <span>{t("nodePrefix")}-B2</span>
        </div>
      </div>

      {/* Floating accent chip — theme-aware via surface-elevated token */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute -bottom-4 -end-4 rounded-xl border border-[var(--divider)] bg-[var(--surface-elevated)] p-3 shadow-md"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="text-xs font-semibold text-foreground">{t("securedTitle")}</div>
            <div className="text-[10px] text-[var(--text-muted)]">{t("securedSubtitle")}</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function MetricTile({
  icon: Icon,
  label,
  value,
  trend,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
      <div className="flex items-center justify-between">
        <Icon className="h-4 w-4 text-accent-brand" />
        <span className="text-[10px] font-numeric text-accent-brand">{trend}</span>
      </div>
      <div className="mt-2 text-lg font-bold tracking-tight text-white font-numeric">{value}</div>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
        {label}
      </div>
    </div>
  );
}
