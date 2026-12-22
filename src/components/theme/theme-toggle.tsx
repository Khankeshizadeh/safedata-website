"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Returns true once the component has hydrated on the client. Uses
 * `useSyncExternalStore` (the React-recommended primitive for reading
 * client-only state) instead of the `useEffect + setState` pattern, which
 * avoids cascading renders and satisfies react-hooks/set-state-in-effect.
 *
 * Server snapshot is `false`; client snapshot becomes `true` after mount.
 */
function useHydrated(): boolean {
  return useSyncExternalStore(
    // subscribe — no external subscription needed; React handles re-render.
    () => () => {},
    // client snapshot
    () => true,
    // server snapshot
    () => false,
  );
}

/**
 * ThemeToggle — accessible, keyboard-navigable light/dark toggle.
 *
 * Behavior:
 *  - Renders a placeholder button until hydrated to avoid hydration mismatch
 *    (the resolved theme is only known client-side).
 *  - Cycles between "light" and "dark". When the current resolved theme is
 *    "system", the toggle resolves to the actual displayed theme and then
 *    pins a concrete choice, so the user always gets a deterministic flip.
 *  - Persists via next-themes (localStorage key "safedata-theme").
 *  - Respects prefers-reduced-motion via CSS (transition disabled in
 *    globals.css media query).
 *  - Sun icon shows in light mode (click → dark), Moon shows in dark mode
 *    (click → light), with a subtle rotate/scale transition between them.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useHydrated();

  const isDark = resolvedTheme === "dark";

  function toggle() {
    // Pin a concrete theme — if currently following system, resolvedTheme
    // gives the actual displayed value, so the first click is deterministic.
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      disabled={!mounted}
      className={cn(
        "relative inline-flex h-9 w-9 items-center justify-center rounded-md",
        "text-foreground/70 hover:text-foreground hover:bg-secondary",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "transition-colors duration-200",
        "disabled:cursor-default disabled:opacity-0",
        className,
      )}
    >
      {/* Sun — visible in light mode */}
      <Sun
        className={cn(
          "absolute h-[18px] w-[18px] transition-all duration-300",
          mounted && !isDark
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-0 opacity-0",
        )}
        aria-hidden="true"
      />
      {/* Moon — visible in dark mode */}
      <Moon
        className={cn(
          "absolute h-[18px] w-[18px] transition-all duration-300",
          mounted && isDark
            ? "rotate-0 scale-100 opacity-100"
            : "rotate-90 scale-0 opacity-0",
        )}
        aria-hidden="true"
      />
      {/* Filled placeholder while not mounted — keeps layout stable */}
      {!mounted && (
        <span className="h-[18px] w-[18px] opacity-0" aria-hidden="true">
          &middot;
        </span>
      )}
    </button>
  );
}
