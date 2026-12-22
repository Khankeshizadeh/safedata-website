import Script from "next/script";

/**
 * No-flash theme script — inlined into the document `<head>` *before* any
 * body content renders. It reads the persisted preference (or the OS
 * preference) and sets the `.dark` class on `<html>` synchronously,
 * preventing any flash of the wrong theme on first paint.
 *
 * The script body is a string so it can be rendered server-side as a
 * blocking inline script without causing hydration mismatches.
 *
 * The storage key MUST match the `storageKey` passed to ThemeProvider.
 */
const THEME_STORAGE_KEY = "safedata-theme";

export const themeScript = `
(function () {
  try {
    var key = ${JSON.stringify(THEME_STORAGE_KEY)};
    var stored = localStorage.getItem(key);
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored || (prefersDark ? "dark" : "light");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    try {
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (prefersDark) document.documentElement.classList.add("dark");
      document.documentElement.style.colorScheme = prefersDark ? "dark" : "light";
    } catch (_) {}
  }
})();
`.trim();

/**
 * ThemeScript — render this once inside `<head>` of the root document.
 *
 * Uses Next.js's `<Script>` component from `next/script` instead of a raw
 * `<script>` JSX element. This is the canonical Next.js pattern for
 * inline scripts and avoids the React 19 dev warning:
 *
 *   "Encountered a script tag while rendering React component. Scripts
 *    inside React components are never executed when rendering on the
 *    client. Consider using template tag instead."
 *
 * Next.js dedupes the script by `id` and handles SSR + client hydration
 * correctly. The script body is rendered inline in the SSR HTML so the
 * browser executes it during HTML parsing (before paint), preventing
 * any flash of the wrong theme. Next.js then skips re-executing it on
 * hydration.
 *
 * Note: we deliberately use the default strategy (`afterInteractive`)
 * rather than `beforeInteractive`, because in the App Router
 * `beforeInteractive` is only supported in the root layout that renders
 * `<html>` — and here the document root is rendered by the locale
 * layout. For inline scripts (with `dangerouslySetInnerHTML`) the
 * strategy does not change when the browser executes the script: it is
 * always executed during HTML parsing, which is what we need for the
 * no-flash theme behavior.
 */
export function ThemeScript() {
  return (
    <Script
      id="safedata-theme-script"
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}
