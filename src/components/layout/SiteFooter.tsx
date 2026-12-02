import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { getDictionary, withLocalePath, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

interface SiteFooterProps {
  locale: Locale;
}

const FOOTER_RENTAL_LINKS = [
  {
    path: "/layanan/sewa-mobil-surabaya",
    label: { id: "Sewa Mobil Surabaya", en: "Surabaya Car Rental" },
  },
  {
    path: "/layanan/sewa-mobil-jawa-timur",
    label: { id: "Sewa Mobil Jawa Timur", en: "East Java Car Rental" },
  },
  {
    path: "/layanan/sewa-mobil-malang",
    label: { id: "Sewa Mobil Malang", en: "Malang Car Rental" },
  },
  {
    path: "/layanan/rental-mobil-tanpa-supir",
    label: { id: "Rental Tanpa Supir", en: "Self-Drive Rental" },
  },
] as const;

const FOOTER_TOUR_LINKS = [
  { path: "/paket-wisata/bromo", label: "Trip Bromo" },
  { path: "/paket-wisata/ijen", label: "Trip Ijen" },
  { path: "/paket-wisata/bali", label: "Trip Bali" },
  { path: "/paket-wisata/karimunjawa", label: "Trip Karimunjawa" },
  { path: "/paket-wisata/jogja", label: "Trip Jogja" },
  { path: "/paket-wisata/bandung", label: "Trip Bandung" },
  { path: "/paket-wisata/dieng", label: "Trip Dieng" },
] as const;

export function SiteFooter({ locale }: SiteFooterProps) {
  const dict = getDictionary(locale);
  const homePath = withLocalePath(locale);

  return (
    <footer className="bg-card text-sm text-muted-foreground">
      <Separator className="bg-border" />
      <div className="mx-auto w-full max-w-6xl space-y-5 px-6 py-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-4">
          {FOOTER_RENTAL_LINKS.map((item) => (
            <Link
              key={item.path}
              href={withLocalePath(locale, item.path)}
              className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
            >
              {item.label[locale]}
            </Link>
          ))}
          {FOOTER_TOUR_LINKS.map((item) => (
            <Link
              key={item.path}
              href={withLocalePath(locale, item.path)}
              className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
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
      </div>
    </footer>
  );
}
