import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/**
 * ThemeProvider — wraps next-themes with project defaults.
 *
 * Persistence strategy:
 *  - Stores the resolved theme ("light" | "dark") in localStorage under the
 *    key configured by next-themes (default "theme").
 *  - When no user preference exists, respects the operating system's
 *    `prefers-color-scheme` setting via `enableSystem`.
 *  - The class strategy toggles `.dark` on <html>, which our CSS variables
 *    in globals.css respond to.
 *  - `disableTransitionOnChange` prevents the flash of intermediate colors
 *    during the brief moment theme-switch re-paints.
 *
 * The matching no-flash inline script (theme-script.tsx) is rendered
 * *before* hydration in the locale layout so the correct theme class is
 * present on first paint — no FOUC, no hydration mismatch.
 */
type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="safedata-theme"
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
