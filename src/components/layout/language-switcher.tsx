"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { Globe, ChevronDown, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { locales, localeLabels, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const t = useTranslations("languageSwitcher");

  function onSelect(next: Locale) {
    if (next === locale) return;
    startTransition(() => {
      // Replace the current route with the same path under the new locale.
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          disabled={isPending}
          className={cn(
            "gap-1.5 px-2.5 font-medium",
            "text-[var(--text-secondary)] hover:text-foreground",
            "focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
          )}
          aria-label={t("label")}
        >
          <Globe className="h-4 w-4" aria-hidden="true" />
          <span className="text-sm">{localeLabels[locale]}</span>
          <ChevronDown className="h-3 w-3 opacity-60" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-[10rem]"
        sideOffset={4}
      >
        {locales.map((l) => (
          <DropdownMenuItem
            key={l}
            onSelect={() => onSelect(l)}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-2",
              l === locale && "font-semibold",
            )}
          >
            <span>{localeLabels[l]}</span>
            {l === locale && (
              <Check className="h-4 w-4 text-accent-brand" aria-hidden="true" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
