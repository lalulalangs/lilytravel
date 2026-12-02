import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarDays,
  Car,
  ChevronRight,
  Clock,
  MapPin,
  Sun,
  Users,
} from "lucide-react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { CustomTripBuilder } from "@/components/tours/CustomTripBuilder";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatIdr } from "@/lib/fleet";
import { getDictionary, isValidLocale, withLocalePath } from "@/lib/i18n";
import {
  buildBreadcrumbJsonLd,
  buildTourPackagesItemListJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBromoWhatsappUrl,
  buildTourWhatsappUrl,
  STANDARD_TOUR_PACKAGES,
  type TourPackageIcon,
} from "@/lib/tours";

const TOUR_ICONS: Record<TourPackageIcon, typeof MapPin> = {
  "map-pin": MapPin,
  sun: Sun,
  calendar: CalendarDays,
  users: Users,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale,
    pathname: "/paket-wisata",
    title: dict.tours.seo.title,
    description: dict.tours.seo.description,
    keywords: dict.tours.seo.keywords,
    useTitleTemplate: false,
  });
}

export default async function PaketWisataPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const homePath = withLocalePath(locale);
  const toursPath = withLocalePath(locale, "/paket-wisata");
  const bromoWhatsappHref = buildBromoWhatsappUrl(locale);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: dict.nav.home, path: homePath },
          { name: dict.nav.tours, path: toursPath },
        ])}
      />
      <JsonLd data={buildTourPackagesItemListJsonLd(locale)} />

      <SiteHeader locale={locale} currentPath="/paket-wisata" />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-6 pb-20 sm:pt-10 sm:pb-24">
        <nav
          aria-label={dict.fleet.breadcrumbAria}
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Link
            href={homePath}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.home}
          </Link>
          <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
          <span aria-current="page" className="font-medium text-foreground">
            {dict.nav.tours}
          </span>
        </nav>

        <header className="mt-4 max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.08]">
            {dict.tours.pageHeading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {dict.tours.pageSubtitle}
          </p>
        </header>

        {/* Featured Mount Bromo Spotlight */}
        <section
          aria-labelledby="bromo-tour-heading"
          className="relative mt-8 overflow-hidden rounded-2xl border border-primary/35 bg-card bg-[radial-gradient(ellipse_70%_90%_at_90%_0%,rgba(212,168,83,0.12),transparent_65%)] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-8">
            <div className="space-y-4">
              <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {dict.tours.bromo.badge}
              </span>

              <h2
                id="bromo-tour-heading"
                className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
              >
                {dict.tours.bromo.title}
              </h2>

              <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground">
                {dict.tours.bromo.subtitle}
              </p>

              <ul className="grid grid-cols-1 gap-3 pt-1 text-sm text-muted-foreground sm:grid-cols-2">
                {dict.tours.bromo.highlights.map((item, idx) => {
                  const Icon =
                    idx === 0
                      ? MapPin
                      : idx === 1
                        ? Clock
                        : idx === 2
                          ? Users
                          : Car;
                  return (
                    <li key={item} className="flex items-start gap-2.5">
                      <Icon
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-border bg-secondary/40 p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  {dict.tours.bromo.priceLabel}
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-foreground">
                  {dict.tours.bromo.priceValue}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {dict.tours.bromo.priceNote}
                </p>
              </div>

              <Button
                asChild
                size="lg"
                className="h-11 w-full rounded-full px-6 text-sm font-semibold"
              >
                <a
                  href={bromoWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{dict.tours.bromo.cta}</span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </a>
              </Button>

              <a
                href="#custom-trip"
                className="text-center text-sm text-muted-foreground transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
              >
                {dict.tours.bromo.customLinkLabel}
              </a>
            </div>
          </div>
        </section>

        {/* Standard Tour Packages Grid */}
        <section
          aria-labelledby="standard-tours-heading"
          className="mt-14"
        >
          <div>
            <h2
              id="standard-tours-heading"
              className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
            >
              {dict.tours.standardHeading}
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-muted-foreground">
              {dict.tours.standardSubtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STANDARD_TOUR_PACKAGES.map((pkg) => {
              const Icon = TOUR_ICONS[pkg.icon];
              const whatsappHref = buildTourWhatsappUrl(pkg, locale);

              return (
                <Card
                  key={pkg.id}
                  className="flex flex-col gap-0 rounded-xl border border-border bg-card p-5 ring-0 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-sm font-medium text-foreground">
                      {pkg.category}
                    </span>
                  </div>

                  <CardContent className="mt-4 flex flex-1 flex-col justify-between gap-4 px-0">
                    <div className="space-y-2.5">
                      <h3 className="text-base font-semibold leading-snug text-foreground">
                        {pkg.name[locale]}
                      </h3>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{pkg.duration[locale]}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {dict.tours.maxPassengersPrefix} {pkg.seats}{" "}
                          {dict.tours.paxUnit} · {pkg.unitInfo}
                        </span>
                      </div>

                      <p className="pt-1 text-sm leading-relaxed text-muted-foreground">
                        {pkg.description[locale]}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 border-t border-border pt-4">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {dict.tours.startFrom}
                        </p>
                        <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                          <span className="text-2xl font-semibold tracking-[-0.02em] text-foreground tabular-nums whitespace-nowrap">
                            {formatIdr(pkg.priceIdr)}
                          </span>
                          <span className="text-sm font-normal text-muted-foreground">
                            {dict.tours.perPackage}
                          </span>
                        </p>
                      </div>

                      <Button
                        asChild
                        variant="outline"
                        className="h-10 w-full rounded-full border-border bg-secondary/60 text-sm font-medium text-foreground transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{dict.tours.bookCta}</span>
                          <ChevronRight className="size-4" aria-hidden="true" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Interactive Custom Trip Builder */}
        <CustomTripBuilder locale={locale} />

        {/* Transparency & Fleet Cross-Link */}
        <section
          aria-labelledby="tours-clarity-heading"
          className="mt-8 rounded-xl border border-border bg-card p-6"
        >
          <h2
            id="tours-clarity-heading"
            className="text-base font-semibold text-foreground"
          >
            {dict.tours.clarityTitle}
          </h2>
          <ul className="mt-3 space-y-2 text-base leading-relaxed text-muted-foreground">
            {dict.tours.clarityPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
            {dict.tours.fleetCrossLinkPrompt}{" "}
            <Link
              href={withLocalePath(locale, "/armada")}
              className="font-medium text-primary hover:underline"
            >
              {dict.tours.fleetCrossLinkLabel}
            </Link>
          </p>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
