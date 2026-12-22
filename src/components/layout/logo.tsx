import { cn } from "@/lib/utils";

/**
 * SAFE DATA logo — a custom geometric mark evoking a shield + stacked data
 * layers, paired with the wordmark.
 *
 * Theme adaptation:
 *  - The shield body uses `currentColor` so it inherits the surrounding
 *    text color (foreground), which flips automatically between light and
 *    dark themes.
 *  - The data-layer accent uses the brand accent token via a CSS variable,
 *    so the cyan signal stays consistent in both themes.
 *  - When `variant="light"` is requested (e.g. on the dark CTA band), the
 *    shield fills with a luminous near-white regardless of theme.
 */
export function Logo({
  className,
  showWordmark = true,
  variant = "auto",
}: {
  className?: string;
  showWordmark?: boolean;
  variant?: "auto" | "light" | "dark";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark variant={variant} className="h-8 w-8 shrink-0" />
      {showWordmark && (
        <span
          className={cn(
            "text-lg font-bold tracking-tight",
            variant === "light" ? "text-white" : "text-foreground",
          )}
        >
          SAFE<span className="text-accent-brand"> DATA</span>
        </span>
      )}
    </span>
  );
}

export function LogoMark({
  className,
  variant = "auto",
}: {
  className?: string;
  variant?: "auto" | "light" | "dark";
}) {
  // The shield body inherits currentColor (auto) or is pinned to a luminous
  // near-white when explicitly requested for use on dark brand bands.
  const shieldFill =
    variant === "light"
      ? "oklch(0.96 0.006 250)"
      : "currentColor";
  const shieldOpacity = variant === "light" ? 1 : 0.92;

  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="presentation"
    >
      {/* Shield outline — inherits currentColor so it adapts to theme */}
      <path
        d="M16 2.5 L28 6.5 V15 C28 22 22.5 27.5 16 29.5 C9.5 27.5 4 22 4 15 V6.5 Z"
        fill={shieldFill}
        fillOpacity={shieldOpacity}
        stroke={shieldFill}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Stacked data layers — accent brand color (cyan) */}
      <rect x="9" y="12" width="14" height="2.4" rx="0.6" fill="var(--accent-brand)" />
      <rect x="9" y="16.4" width="14" height="2.4" rx="0.6" fill="var(--accent-brand)" opacity="0.7" />
      <rect x="9" y="20.8" width="14" height="2.4" rx="0.6" fill="var(--accent-brand)" opacity="0.45" />
      {/* Top accent dot */}
      <circle cx="16" cy="8" r="1.4" fill="var(--accent-brand)" />
    </svg>
  );
}
