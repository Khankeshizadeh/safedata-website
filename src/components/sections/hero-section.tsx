"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero/home-page-1.png";

/**
 * Hero — full-bleed image-led banner built around the brand hero asset.
 *
 * Design intent:
 *  - The supplied hero visual (src/assets/hero/home-page-1.png) is the primary
 *    element: it fills the entire band and the headline content is overlaid
 *    directly on top of it — not in a separate section above or below.
 *  - Contrast is guaranteed by layered scrims (see globals.css): a uniform
 *    tint, a directional gradient anchored to the inline-start side (flips for
 *    RTL via [dir="rtl"]), and a bottom fade for the stats strip. The scrims
 *    are tuned for the bright dusk cityscape and ease off toward the lower
 *    inline-end corner so the branded building stays visible.
 *  - `object-[center_62%]` biases the crop to keep the tower and the branded
 *    building in frame on wide viewports; on mobile the directional scrim
 *    becomes a vertical gradient so full-width copy stays readable.
 *  - Typographic hierarchy: eyebrow pill (company label) → dominant H1
 *    (headline) → description → CTAs → glass stats strip.
 */
export function HeroSection() {
  const t = useTranslations("hero");

  const stats: Array<{ key: string; value: string }> = [
    { key: "services", value: "servicesValue" },
    { key: "categories", value: "categoriesValue" },
    { key: "approach", value: "approachValue" },
  ].map((s) => ({
    key: s.key,
    value: t(`stats.${s.value}` as const),
  }));

  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--divider)] bg-[var(--brand-deep)]">
      {/* Primary visual — the brand hero asset fills the band */}
      <Image
        src={heroImage}
        alt=""
        aria-hidden="true"
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        quality={88}
        className="object-cover object-[center_62%]"
      />

      {/* Scrims — image contrast without obscuring it (see globals.css) */}
      <div className="hero-overlay-tint absolute inset-0" aria-hidden="true" />
      <div className="hero-overlay-start absolute inset-0" aria-hidden="true" />
      <div className="hero-overlay-bottom absolute inset-x-0 bottom-0 h-44" aria-hidden="true" />

      <div className="container-page relative flex min-h-[600px] flex-col justify-center py-16 sm:min-h-[640px] md:py-20 lg:min-h-[700px] lg:py-24">
        {/* Company label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md sm:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-brand opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-brand" />
          </span>
          {t("badge")}
        </motion.div>

        {/* Main headline — visually dominant */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: "easeOut" }}
          className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.25] tracking-tight text-white drop-shadow-sm sm:text-5xl sm:leading-[1.2] lg:text-6xl lg:leading-[1.15]"
        >
          {t("title")}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg lg:leading-relaxed"
        >
          {t("subtitle")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Button
            asChild
            size="lg"
            className="bg-white text-[var(--brand-deep)] shadow-md hover:bg-white/90"
          >
            <Link href="/services">
              {t("primaryCta")}
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
          >
            <Link href="/contact">{t("secondaryCta")}</Link>
          </Button>
        </motion.div>

        {/* Stats — glass strip anchored near the bottom of the band */}
        {/* <motion.dl
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
          className="mt-14 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-5 rounded-xl border border-white/15 bg-white/[0.08] px-6 py-5 backdrop-blur-md sm:grid-cols-3 sm:gap-x-4 lg:mt-16"
        >
          {stats.map((s) => (
            <div key={s.key} className="border-s-2 border-accent-brand/60 ps-3">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-white/65">
                {t(`stats.${s.key}` as const)}
              </dt>
              <dd className="mt-1 text-xl font-bold tracking-tight text-white font-numeric sm:text-2xl">
                {s.value}
              </dd>
            </div>
          ))}
        </motion.dl> */}
      </div>
    </section>
  );
}
