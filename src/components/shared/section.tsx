import { cn } from "@/lib/utils";

/**
 * Section — enforces consistent vertical rhythm and a sensible max width
 * across the marketing site. Accepts a `tone` to alternate surface
 * treatments so consecutive sections have visual variation without every
 * section being identical.
 */
export function Section({
  className,
  containerClassName,
  id,
  tone = "default",
  children,
}: {
  className?: string;
  containerClassName?: string;
  id?: string;
  tone?: "default" | "sunken" | "elevated";
  children: React.ReactNode;
}) {
  const toneClass =
    tone === "sunken"
      ? "bg-[var(--surface-sunken)]"
      : tone === "elevated"
        ? "bg-[var(--surface-elevated)]"
        : "bg-background";
  return (
    <section id={id} className={cn("section-padding", toneClass, className)}>
      <div className={cn("container-page", containerClassName)}>{children}</div>
    </section>
  );
}

/**
 * Standard eyebrow + title + subtitle header used at the top of most sections.
 * Uses the `.eyebrow` utility class for a consistent accent-dot label.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-brand" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
