import Image from "next/image";
import Link from "next/link";
import {
  getDictionary,
  LOCALE_META,
  LOCALES,
  withLocalePath,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

interface SiteHeaderProps {
  locale: Locale;
  currentPath?: "" | "/armada" | "/paket-wisata";
}

export function SiteHeader({ locale, currentPath = "" }: SiteHeaderProps) {
  const dict = getDictionary(locale);
  const homePath = withLocalePath(locale);
  const fleetPath = withLocalePath(locale, "/armada");
  const toursPath = withLocalePath(locale, "/paket-wisata");
  const isHomeActive = currentPath === "";
  const isFleetActive = currentPath === "/armada";
  const isToursActive = currentPath === "/paket-wisata";

  return (
    <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-6 sm:py-5">
      <Link
        href={homePath}
        className="flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={siteConfig.logoPath}
          alt={dict.home.logoAlt}
          width={168}
          height={110}
          preload
          className="h-9 w-auto object-contain sm:h-14"
        />
      </Link>

      <div className="flex items-center gap-2 sm:gap-6">
        <div className="flex items-center gap-1.5 sm:hidden">
          <Link
            href={fleetPath}
            aria-current={isFleetActive ? "page" : undefined}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-[color,border-color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFleetActive
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border bg-card text-foreground hover:border-primary/40"
            }`}
          >
            {dict.nav.fleet}
          </Link>
          <Link
            href={toursPath}
            aria-current={isToursActive ? "page" : undefined}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-[color,border-color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isToursActive
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border bg-card text-foreground hover:border-primary/40"
            }`}
          >
            {dict.nav.toursShort}
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex"
        >
          <Link
            href={homePath}
            aria-current={isHomeActive ? "page" : undefined}
            className={`transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isHomeActive
                ? "font-medium text-primary"
                : "hover:text-foreground"
            }`}
          >
            {dict.nav.home}
          </Link>
          <Link
            href={fleetPath}
            aria-current={isFleetActive ? "page" : undefined}
            className={`transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFleetActive
                ? "font-medium text-primary"
                : "hover:text-foreground"
            }`}
          >
            {dict.nav.fleet}
          </Link>
          <Link
            href={toursPath}
            aria-current={isToursActive ? "page" : undefined}
            className={`transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isToursActive
                ? "font-medium text-primary"
                : "hover:text-foreground"
            }`}
          >
            {dict.nav.tours}
          </Link>
          <Link
            href={`${homePath}#about`}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.about}
          </Link>
          <Link
            href={`${homePath}#contact`}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.contact}
          </Link>
        </nav>

        <nav
          aria-label={dict.nav.languageLabel}
          className="flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-card p-1 text-sm sm:gap-1"
        >
          {LOCALES.map((targetLocale) => {
            const active = targetLocale === locale;
            return (
              <Link
                key={targetLocale}
                href={withLocalePath(targetLocale, currentPath)}
                hrefLang={LOCALE_META[targetLocale].hreflang}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2.5 py-1 font-medium transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-3 ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {LOCALE_META[targetLocale].shortLabel}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
