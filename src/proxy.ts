import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { routing, LOCALE_COOKIE_NAME } from "./i18n/routing";

/**
 * Locale resolution strategy
 * ───────────────────────────────────────────────────────────────────────
 * Persian (`fa`) is the application default locale. We never use the
 * browser `Accept-Language` header to negotiate the locale — first-time
 * visitors always receive Persian regardless of their system language.
 *
 * An explicitly selected locale is persisted by next-intl in the
 * `NEXT_LOCALE` cookie when the user navigates to a prefixed route
 * (e.g. `/en`). On subsequent visits to a non-prefixed route (e.g. `/`
 * or `/about`), this wrapper reads the cookie and redirects to the
 * user's previously chosen locale. If no cookie exists, we redirect to
 * the default locale (Persian).
 *
 * Prefixed routes (`/fa/...`, `/en/...`) are deferred entirely to the
 * next-intl middleware, which sets/updates the cookie to match the URL
 * prefix.
 */

const intlMiddleware = createMiddleware(routing);

function hasLocalePrefix(pathname: string): boolean {
  return routing.locales.some(
    (locale) =>
      pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
}

function resolveCookieLocale(
  request: NextRequest,
): (typeof routing.locales)[number] | undefined {
  const value = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  if (value && (routing.locales as readonly string[]).includes(value)) {
    return value as (typeof routing.locales)[number];
  }
  return undefined;
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Prefixed route — defer to next-intl (it will sync the cookie to the URL).
  if (hasLocalePrefix(pathname)) {
    return intlMiddleware(request);
  }

  // Non-prefixed route — resolve from cookie or fall back to the default
  // locale. Accept-Language is deliberately NOT consulted, so first-time
  // visitors always land on Persian.
  const targetLocale = resolveCookieLocale(request) ?? routing.defaultLocale;

  const url = request.nextUrl.clone();
  const search = url.search;
  const tail = pathname === "/" ? "" : pathname;
  url.pathname = `/${targetLocale}${tail}`;
  url.search = search;

  const response = NextResponse.redirect(url);
  // Keep the cookie in sync with the resolved locale so that subsequent
  // navigations are stable.
  response.cookies.set(LOCALE_COOKIE_NAME, targetLocale, {
    path: "/",
    sameSite: "lax",
  });
  return response;
}

export const config = {
  // Match all pathnames except for
  // - /api
  // - /_next (Next.js internals)
  // - /.*\..* (files with extensions, e.g. favicon.ico, robots.txt, sitemap.xml)
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
