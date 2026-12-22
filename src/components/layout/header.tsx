"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { ChevronDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { MobileNavigation } from "./mobile-navigation";
import { Logo } from "./logo";
import { mainNav } from "@/config/navigation";
import { serviceCategories, getServicesByCategory } from "@/config/services";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/routing";

export function Header() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Check if a nav item is active (homepage matches exactly; others by prefix).
  function isActive(href: string): boolean {
    const target = href === "" ? `/${locale}` : `/${locale}/${href}`;
    if (href === "") return pathname === `/${locale}`;
    return pathname === target || pathname.startsWith(`${target}/`);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-b border-[var(--divider)] bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-background/0",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
          aria-label={t("brand.name")}
        >
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={t("nav.servicesOverview")}
        >
          {mainNav.map((item) => {
            if (item.href === "services") {
              return (
                <DropdownMenu key={item.labelKey}>
                  <DropdownMenuTrigger asChild>
                    <button
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        "hover:bg-secondary hover:text-foreground",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                        isActive(item.href)
                          ? "text-foreground"
                          : "text-[var(--text-secondary)]",
                      )}
                      aria-haspopup="true"
                    >
                      {t(item.labelKey)}
                      <ChevronDown
                        className="h-3.5 w-3.5 opacity-60"
                        aria-hidden="true"
                      />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className="w-[640px] p-4"
                    sideOffset={8}
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {serviceCategories.map((cat, catIdx) => {
                        const CatIcon = cat.icon;
                        const servicesInCat = getServicesByCategory(cat.slug);
                        return (
                          <div
                            key={cat.slug}
                            className={cn(
                              "rounded-lg p-2 transition-colors hover:bg-secondary/60",
                              // Keep the panel balanced with an odd category count
                              catIdx === serviceCategories.length - 1 &&
                                serviceCategories.length % 2 === 1 &&
                                "col-span-2",
                            )}
                          >
                            <DropdownMenuLabel className="flex items-center gap-2 px-1 text-sm font-semibold">
                              <CatIcon
                                className={cn("h-4 w-4 text-accent-brand")}
                                aria-hidden="true"
                              />
                              <Link
                                href={`/services#${cat.slug}`}
                                className="hover:text-accent-brand"
                              >
                                {t(cat.navKey)}
                              </Link>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="my-1.5" />
                            <ul className="space-y-0.5">
                              {servicesInCat.slice(0, 4).map((s) => {
                                const ServiceIcon = s.icon;
                                return (
                                  <li key={s.slug}>
                                    <Link
                                      href={`/services/${s.slug}`}
                                      className="flex items-start gap-2 rounded-md px-2 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-secondary hover:text-foreground"
                                    >
                                      <ServiceIcon
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-brand"
                                        aria-hidden="true"
                                      />
                                      <span>{t(`${s.i18nKey}.title`)}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                    <DropdownMenuSeparator />
                    <Link
                      href="/services"
                      className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-accent-brand hover:bg-secondary"
                    >
                      {t("nav.viewAllServices")}
                      <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                    </Link>
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }
            return (
              <Link
                key={item.labelKey}
                href={item.href === "" ? "/" : `/${item.href}`}
                className={cn(
                  "relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  "hover:bg-secondary hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                  isActive(item.href)
                    ? "text-foreground"
                    : "text-[var(--text-secondary)]",
                )}
              >
                {t(item.labelKey)}
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent-brand"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right actions — utility cluster */}
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <span className="mx-1 hidden h-5 w-px bg-[var(--divider)] sm:block" aria-hidden="true" />
          <LanguageSwitcher />
          <Button
            asChild
            size="sm"
            className="hidden bg-primary text-primary-foreground hover:bg-primary/90 sm:inline-flex"
          >
            <Link href="/contact">{t("nav.contactTeam")}</Link>
          </Button>
          <div className="lg:hidden">
            <MobileNavigation />
          </div>
        </div>
      </div>
    </header>
  );
}
