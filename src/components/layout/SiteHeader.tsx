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
  currentPath?: "" | "/armada";
}

export function SiteHeader({ locale, currentPath = "" }: SiteHeaderProps) {
  const dict = getDictionary(locale);
  const homePath = withLocalePath(locale);
  const fleetPath = withLocalePath(locale, "/armada");
  const isFleetActive = currentPath === "/armada";

  return (
    <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
      <Link
        href={homePath}
        className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={siteConfig.logoPath}
          alt={dict.home.logoAlt}
          width={168}
          height={110}
          preload
          className="h-10 w-auto object-contain sm:h-14"
        />
      </Link>

      <div className="flex items-center gap-3 sm:gap-6">
        <Link
          href={fleetPath}
          aria-current={isFleetActive ? "page" : undefined}
          className={`sm:hidden rounded-full border px-3 py-1.5 text-sm font-medium transition-[color,border-color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isFleetActive
              ? "border-primary/50 bg-primary/15 text-primary"
              : "border-border bg-card text-foreground hover:border-primary/40"
          }`}
        >
          {dict.nav.fleet}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex"
        >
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
            href={`${homePath}#services`}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.services}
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
          className="flex items-center gap-1 rounded-full border border-border bg-card p-1 text-sm"
        >
          {LOCALES.map((targetLocale) => {
            const active = targetLocale === locale;
            return (
              <Link
                key={targetLocale}
                href={withLocalePath(targetLocale, currentPath)}
                hrefLang={LOCALE_META[targetLocale].hreflang}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-1 font-medium transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
