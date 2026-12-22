"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import type { Locale } from "@/i18n/routing";
import type { PortfolioItem } from "@/config/portfolio";

/**
 * PortfolioGrid — masonry-style presentation for the portfolio visuals.
 *
 * Design intent:
 *  - CSS columns keep every photo at its original aspect ratio (no forced
 *    cropping), while spacing, card chrome, and caption typography stay
 *    identical across items for a consistent presentation.
 *  - Images use next/image static imports, so intrinsic width/height are
 *    baked in and layout shift is impossible.
 *  - Column flow is direction-aware: in RTL (Persian) columns fill from
 *    the right automatically.
 *  - Captions lead with the work shown — no artificial index numbers,
 *    which read as template decoration rather than client information.
 */
export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const locale = useLocale() as Locale;

  return (
    <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
      {items.map((item, idx) => (
        <motion.figure
          key={item.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
          className="group mb-5 break-inside-avoid overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--surface)] transition-shadow hover:shadow-md"
        >
          <Image
            src={item.src}
            alt={item.label[locale]}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <figcaption className="border-t border-[var(--divider)] px-4 py-3">
            <span className="text-sm font-medium text-foreground">
              {item.label[locale]}
            </span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
