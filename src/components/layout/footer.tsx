"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Mail, Phone, MapPin, Clock, Linkedin, Github, Twitter } from "lucide-react";
import { Logo, LogoMark } from "./logo";
import { mainNav } from "@/config/navigation";
import { serviceCategories } from "@/config/services";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[var(--divider)] bg-[var(--surface-sunken)]">
      <div className="container-page py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
              aria-label={t("brand.name")}
            >
              <Logo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("footer.about")}
            </p>
            <div className="mt-5 flex items-center gap-2">
              <SocialLink
                href={siteConfig.social.linkedin}
                label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </SocialLink>
              <SocialLink href={siteConfig.social.github} label="GitHub">
                <Github className="h-4 w-4" aria-hidden="true" />
              </SocialLink>
              <SocialLink href={siteConfig.social.twitter} label="Twitter">
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </SocialLink>
            </div>
          </div>

          {/* Services column */}
          <nav className="lg:col-span-3" aria-label={t("footer.servicesTitle")}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {t("footer.servicesTitle")}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {serviceCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/services#${cat.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(cat.navKey)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-sm font-medium text-accent-brand transition-colors hover:opacity-80"
                >
                  {t("nav.viewAllServices")}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Company column */}
          <nav className="lg:col-span-2" aria-label={t("footer.companyTitle")}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {t("footer.companyTitle")}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {mainNav
                .filter((item) => item.href !== "")
                .map((item) => (
                  <li key={item.labelKey}>
                    <Link
                      href={`/${item.href}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {t(item.labelKey)}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          {/* Contact column */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {t("footer.contactTitle")}
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-brand" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  dir="ltr"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-brand" aria-hidden="true" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-brand" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-brand" aria-hidden="true" />
                <span>{siteConfig.contact.hours[locale]}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <LogoMark className="h-4 w-4" aria-hidden="true" />
            <span>
              © {year} {t("brand.name")}. {t("footer.rights")}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-foreground">
              {t("footer.privacy")}
            </span>
            <span className="hover:text-foreground">
              {t("footer.terms")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-accent-brand hover:text-accent-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
    >
      {children}
    </a>
  );
}
