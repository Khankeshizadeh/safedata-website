import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

/**
 * Tailwind v4 uses CSS-first configuration via `@theme` in globals.css.
 * The color tokens, radius scale, fonts and dark-mode variant are all
 * defined there as CSS variables. This JS config is kept only for the
 * animate plugin and content paths; color definitions live in CSS to
 * avoid `hsl(var(--...))` vs `oklch(var(--...))` conflicts.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  plugins: [tailwindcssAnimate],
};
export default config;
