import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { getDictionary, withLocalePath, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const dict = getDictionary(locale);
  const homePath = withLocalePath(locale);

  return (
    <footer className="bg-card text-sm text-muted-foreground">
      <Separator className="bg-border" />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center">
        <p>
          &copy; 2026 {siteConfig.name}, {siteConfig.legalName}.{" "}
          {dict.home.footerNote}
        </p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          <Link
            href={homePath}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.home}
          </Link>
          <Link
            href={withLocalePath(locale, "/armada")}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.fleet}
          </Link>
          <Link
            href={withLocalePath(locale, "/paket-wisata")}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.tours}
          </Link>
          <Link
            href={`${homePath}#services`}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.services}
          </Link>
          <Link
            href={`${homePath}#contact`}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.contact}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
