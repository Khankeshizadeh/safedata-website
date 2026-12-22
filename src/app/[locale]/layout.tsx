import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, getMessages, setRequestLocale } from "next-intl/server";
import { routing, type Locale, defaultLocale } from "@/i18n/routing";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ThemeScript } from "@/components/theme/theme-script";

type PageProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<PageProps, "children">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: hasLocale(routing.locales, locale) ? locale : defaultLocale, namespace: "meta" });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://safedata.example";

  return {
    title: {
      default: t("defaultTitle"),
      template: t("titleTemplate"),
    },
    description: t("defaultDescription"),
    keywords: t("keywords")
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean),
    authors: [{ name: "SAFE DATA" }],
    creator: "SAFE DATA",
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        fa: `${siteUrl}/fa`,
        en: `${siteUrl}/en`,
        "x-default": `${siteUrl}/fa`,
      },
    },
    openGraph: {
      title: t("defaultTitle"),
      description: t("defaultDescription"),
      url: siteUrl,
      siteName: t("siteName"),
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("defaultTitle"),
      description: t("defaultDescription"),
    },
    robots: { index: true, follow: true },
    icons: { icon: { url: "/logo.svg", type: "image/svg+xml" } },
  };
}

export default async function LocaleLayout({ children, params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const activeLocale: Locale = locale;
  // Enable static rendering for this locale
  setRequestLocale(activeLocale);
  const messages = await getMessages();

  const dir = activeLocale === "fa" ? "rtl" : "ltr";

  return (
    <html lang={activeLocale} dir={dir} suppressHydrationWarning>
      <head>
        {/* No-flash theme script — runs before paint to set the .dark class. */}
        <ThemeScript />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <ScrollToTop />
            <Toaster />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
