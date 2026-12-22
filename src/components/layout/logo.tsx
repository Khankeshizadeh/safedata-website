import Image from "next/image";
import { cn } from "@/lib/utils";
import combinationMark from "@/assets/brand/safedata-combination-mark.svg";

/**
 * SAFE DATA logo — the official brand combination mark (shield icon +
 * "SAFEDATA" wordmark + Persian tagline) shipped as a single SVG asset and
 * rendered as-is. Replaces the previously hand-built mark + text wordmark.
 *
 * Sizing: the asset's viewBox was normalized to its artwork bounds
 * (161.3 239.63 630.18 197.17 — empty canvas margins cropped, every path
 * untouched), so the intrinsic aspect ratio (≈3.29:1) drives layout.
 * Callers may override the height class (defaults to h-9) via `className`.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src={combinationMark}
      alt="SAFE DATA"
      className={cn("h-9 w-auto", className)}
    />
  );
}
