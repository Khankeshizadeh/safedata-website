"use client";

import { motion } from "framer-motion";

/**
 * PageHeader — top-of-page hero for interior pages.
 *
 * Design intent:
 *  - Uses a sunken surface tone to visually demarcate the header band from
 *    the page body below, with a hairline divider rather than a heavy border.
 *  - Architectural grid masked to fade downward into the body.
 *  - Eyebrow + tight-tracked headline + secondary-weight subtitle establish
 *    hierarchy through typography rather than color or shadow.
 */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--divider)] bg-[var(--surface-sunken)]">
      <div
        className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="container-page relative py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-brand" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-pretty text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
