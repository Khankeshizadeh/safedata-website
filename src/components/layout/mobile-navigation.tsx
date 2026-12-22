"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Menu, ArrowRight, ChevronDown } from "lucide-react";
import { Logo, LogoMark } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { mainNav } from "@/config/navigation";
import { serviceCategories, getServicesByCategory } from "@/config/services";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/routing";

export function MobileNavigation() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string): boolean {
    const target = href === "" ? `/${locale}` : `/${locale}/${href}`;
    if (href === "") return pathname === `/${locale}`;
    return pathname === target || pathname.startsWith(`${target}/`);
  }

  // In RTL the menu slides in from the left; in LTR from the right.
  const sheetSide = locale === "fa" ? "left" : "right";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10"
          aria-label={t("nav.servicesOverview")}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side={sheetSide}
        className="flex w-full max-w-xs flex-col gap-0 p-0 sm:max-w-sm"
      >
        <SheetHeader className="flex flex-row items-center justify-between border-b border-border px-5 py-4">
          <SheetTitle asChild>
            <Link href="/" onClick={() => setOpen(false)} aria-label={t("brand.name")}>
              <Logo />
            </Link>
          </SheetTitle>
          <SheetClose
            className="rounded-md p-1.5 text-foreground/60 hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t("common.close")}
          />
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-2 py-3">
          <nav className="flex flex-col gap-1" aria-label={t("nav.mobileMenu")}>
            {/* Home */}
            <SheetClose asChild>
              <Link
                href="/"
                className={cn(
                  "rounded-md px-3 py-2.5 text-base font-medium transition-colors",
                  isActive("")
                    ? "bg-secondary text-foreground"
                    : "text-foreground/80 hover:bg-secondary hover:text-foreground",
                )}
              >
                {t("nav.home")}
              </Link>
            </SheetClose>

            {/* Services accordion */}
            <Accordion type="multiple" className="w-full">
              <AccordionItem value="services" className="border-b-0">
                <AccordionTrigger
                  className={cn(
                    "rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:bg-secondary hover:no-underline",
                    isActive("services")
                      ? "text-foreground"
                      : "text-foreground/80",
                  )}
                >
                  <span className="flex w-full items-center justify-between">
                    {t("nav.services")}
                    <ChevronDown
                      className="h-4 w-4 opacity-60"
                      aria-hidden="true"
                    />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-1 pt-1">
                  <div className="flex flex-col gap-1 ps-3">
                    {serviceCategories.map((cat) => {
                      const servicesInCat = getServicesByCategory(cat.slug);
                      const CatIcon = cat.icon;
                      return (
                        <div key={cat.slug} className="py-1">
                          <SheetClose asChild>
                            <Link
                              href={`/services#${cat.slug}`}
                              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-foreground/90 transition-colors hover:bg-secondary"
                            >
                              <CatIcon
                                className={cn("h-4 w-4 text-accent-brand")}
                                aria-hidden="true"
                              />
                              {t(cat.navKey)}
                            </Link>
                          </SheetClose>
                          <ul className="mt-0.5 flex flex-col">
                            {servicesInCat.map((s) => {
                              const ServiceIcon = s.icon;
                              return (
                                <li key={s.slug}>
                                  <SheetClose asChild>
                                    <Link
                                      href={`/services/${s.slug}`}
                                      className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-foreground/65 transition-colors hover:bg-secondary hover:text-foreground"
                                    >
                                      <ServiceIcon
                                        className="h-3.5 w-3.5 shrink-0 text-accent-brand"
                                        aria-hidden="true"
                                      />
                                      {t(`${s.i18nKey}.title`)}
                                    </Link>
                                  </SheetClose>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* About + Contact */}
            {mainNav
              .filter((item) => ["about", "contact"].includes(item.href))
              .map((item) => (
                <SheetClose asChild key={item.labelKey}>
                  <Link
                    href={`/${item.href}`}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-base font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-secondary text-foreground"
                        : "text-foreground/80 hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                </SheetClose>
              ))}
          </nav>
        </div>

        <div className="border-t border-border px-5 py-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <LogoMark className="me-1.5 inline-block h-4 w-4 align-text-bottom" />
              {t("brand.name")}
            </span>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </div>
          <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/contact" onClick={() => setOpen(false)}>
              {t("nav.contactTeam")}
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
