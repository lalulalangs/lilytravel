import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Car, ChevronRight, Clock, MapPin, Users } from "lucide-react";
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
} from "@/lib/tours";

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
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background bg-[radial-gradient(ellipse_80%_420px_at_50%_0%,rgba(212,168,83,0.09),transparent_70%)] text-foreground">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: dict.nav.home, path: homePath },
          { name: dict.nav.tours, path: toursPath },
        ])}
      />
      <JsonLd data={buildTourPackagesItemListJsonLd(locale)} />

      <SiteHeader locale={locale} currentPath="/paket-wisata" />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-6 pt-6 pb-12 sm:pt-10 sm:pb-16">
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
            <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-foreground">
              {dict.tours.pageHeading}
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              {dict.tours.pageSubtitle}
            </p>
          </header>
        </div>

        {/* Mount Bromo Editorial Band */}
        <section
          aria-labelledby="bromo-tour-heading"
          className="border-y border-border bg-card bg-[radial-gradient(ellipse_60%_90%_at_90%_0%,rgba(212,168,83,0.10),transparent_65%)] py-14 sm:py-16"
        >
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-10">
            <div className="space-y-4">
              <h2
                id="bromo-tour-heading"
                className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
              >
                {dict.tours.bromo.title}
              </h2>

              <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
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

            <div className="flex flex-col gap-4 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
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
          className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20"
        >
          <div>
            <h2
              id="standard-tours-heading"
              className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
            >
              {dict.tours.standardHeading}
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-muted-foreground sm:text-lg">
              {dict.tours.standardSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {STANDARD_TOUR_PACKAGES.map((pkg) => {
              const whatsappHref = buildTourWhatsappUrl(pkg, locale);

              return (
                <Card
                  key={pkg.id}
                  className="flex flex-col gap-0 rounded-xl border border-border bg-card p-3.5 ring-0 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary/40 sm:p-6"
                >
                  <CardContent className="flex flex-1 flex-col justify-between gap-3.5 p-0 sm:gap-5">
                    <div className="space-y-1.5 sm:space-y-2.5">
                      <p className="text-xs font-medium text-primary sm:text-sm">
                        {pkg.category}
                      </p>

                      <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                        {pkg.name[locale]}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground sm:gap-2 sm:text-sm">
                        <Clock
                          className="size-3.5 shrink-0 sm:size-4"
                          aria-hidden="true"
                        />
                        <span>{pkg.duration[locale]}</span>
                      </div>

                      <div className="flex items-start gap-1.5 text-xs text-muted-foreground sm:items-center sm:gap-2 sm:text-sm">
                        <Users
                          className="mt-0.5 size-3.5 shrink-0 sm:mt-0 sm:size-4"
                          aria-hidden="true"
                        />
                        <span>
                          {dict.tours.maxPassengersPrefix} {pkg.seats}{" "}
                          {dict.tours.paxUnit} · {pkg.unitInfo}
                        </span>
                      </div>

                      <p className="pt-0.5 text-xs leading-relaxed text-muted-foreground sm:pt-1 sm:text-sm">
                        {pkg.description[locale]}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5 border-t border-border pt-3 sm:gap-3 sm:pt-4">
                      <div>
                        <p className="text-xs text-muted-foreground sm:text-sm">
                          {dict.tours.startFrom}
                        </p>
                        <p className="mt-1 flex flex-wrap items-baseline gap-x-1">
                          <span className="text-base font-semibold tracking-[-0.02em] text-foreground tabular-nums whitespace-nowrap sm:text-2xl">
                            {formatIdr(pkg.priceIdr)}
                          </span>
                          <span className="text-xs font-normal text-muted-foreground sm:text-sm">
                            {dict.tours.perPackage}
                          </span>
                        </p>
                      </div>

                      <Button
                        asChild
                        variant="outline"
                        className="h-9 w-full rounded-full border-border bg-secondary/60 px-2.5 text-xs font-medium text-foreground transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary hover:bg-primary hover:text-primary-foreground sm:h-10 sm:px-4 sm:text-sm"
                      >
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{dict.tours.bookCta}</span>
                          <ChevronRight className="size-3.5 sm:size-4" aria-hidden="true" />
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

        {/* Focused Reading Strip: Transparency & Fleet Cross-Link */}
        <section
          aria-labelledby="tours-clarity-heading"
          className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-6 py-16 md:grid-cols-[1fr_1.6fr] md:gap-10"
        >
          <div className="space-y-3">
            <h2
              id="tours-clarity-heading"
              className="text-2xl font-semibold tracking-[-0.02em] text-foreground"
            >
              {dict.tours.clarityTitle}
            </h2>
            <p className="text-sm text-muted-foreground">
              {dict.tours.fleetCrossLinkPrompt}{" "}
              <Link
                href={withLocalePath(locale, "/armada")}
                className="font-medium text-primary hover:underline"
              >
                {dict.tours.fleetCrossLinkLabel}
              </Link>
            </p>
          </div>

          <ul className="space-y-3 text-base leading-relaxed text-muted-foreground">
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
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
