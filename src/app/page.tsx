import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/routing";

// Root "/" redirects to the default locale prefix (e.g. /fa).
// The locale-aware layout lives under src/app/[locale]/layout.tsx.
// The custom proxy in src/proxy.ts handles cookie-based persistence
// for returning visitors who previously chose a non-default locale.
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
