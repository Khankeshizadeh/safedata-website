import type { Metadata } from "next";
import "./globals.css";

/**
 * Root layout — metadata + global CSS only.
 *
 * NOTE: This layout deliberately does NOT render <html> and <body>.
 * The document <html lang dir> and <body> are rendered by the nested
 * locale layout (src/app/[locale]/layout.tsx), which is the sole renderer
 * of the document root. Rendering <html> here as well would produce a
 * duplicate <html> tag and the locale-specific lang/dir attributes would
 * be dropped by the HTML parser (the first <html> wins).
 *
 * The root layout exists to:
 *  - export global metadata defaults
 *  - import globals.css so it's bundled for all routes
 */

export const metadata: Metadata = {
  title: {
    default: "SAFE DATA — Engineering Reliable Digital Infrastructure",
    template: "%s | SAFE DATA",
  },
  description:
    "SAFE DATA designs, implements, and maintains enterprise IT infrastructure, secure networks, and custom software for businesses scaling their technology.",
  keywords: [
    "IT infrastructure",
    "network architecture",
    "cybersecurity",
    "software engineering",
    "cloud infrastructure",
    "server management",
    "virtualization",
    "enterprise software",
    "web applications",
    "mobile applications",
    "IT consulting",
    "SAFE DATA",
  ],
  authors: [{ name: "SAFE DATA" }],
  creator: "SAFE DATA",
  icons: {
    icon: { url: "/logo.svg", type: "image/svg+xml" },
  },
  openGraph: {
    title: "SAFE DATA",
    description:
      "Engineering reliable digital infrastructure — IT, networking, security, and software.",
    siteName: "SAFE DATA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAFE DATA",
    description:
      "Engineering reliable digital infrastructure — IT, networking, security, and software.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
