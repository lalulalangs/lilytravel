import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FLEET_VEHICLES, formatIdr } from "@/lib/fleet";
import { getDictionary, withLocalePath, type Locale } from "@/lib/i18n";
import { buildSpokeWhatsappUrl, type SpokePageData } from "@/lib/seo-pages";

interface SpokeLandingViewProps {
  locale: Locale;
  page: SpokePageData;
}

export function SpokeLandingView({ locale, page }: SpokeLandingViewProps) {
  const dict = getDictionary(locale);
  const homePath = withLocalePath(locale);
  const parentPath = withLocalePath(
    locale,
    page.kind === "rental" ? "/armada" : "/paket-wisata"
  );
  const parentLabel =
    page.kind === "rental" ? dict.nav.fleet : dict.nav.tours;
  const whatsappHref = buildSpokeWhatsappUrl(page.whatsappMessage[locale]);

  const recommendedVehicles = page.recommendedVehicleIds
    .map((id) => FLEET_VEHICLES.find((v) => v.id === id))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const selfDriveVehicles = page.showSelfDriveRates
    ? FLEET_VEHICLES.filter(
        (v) => v.vehicleType === "car" && v.priceIdr !== null
      )
    : [];

  const ctaLabel =
    page.kind === "rental"
      ? locale === "id"
        ? "Tanya unit & jadwal via WhatsApp"
        : "Check availability on WhatsApp"
      : locale === "id"
        ? "Konsultasi paket ini via WhatsApp"
        : "Plan this tour on WhatsApp";

  const fleetSectionTitle =
    locale === "id"
      ? "Rekomendasi armada untuk rute ini"
      : "Recommended vehicles for this route";

  const selfDriveSectionTitle =
    locale === "id"
      ? "Daftar harga mulai sewa harian (Lepas Kunci)"
      : "Starting daily self-drive rates";

  const faqHeading =
    locale === "id" ? "Pertanyaan yang sering ditanyakan" : "Frequently asked questions";

  const relatedHeading =
    locale === "id" ? "Layanan & destinasi terkait" : "Related services & destinations";

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background bg-[radial-gradient(ellipse_80%_420px_at_50%_0%,rgba(212,168,83,0.09),transparent_70%)] text-foreground">
      <SiteHeader
        locale={locale}
        currentPath={page.kind === "rental" ? "/armada" : "/paket-wisata"}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-6 pb-20 sm:pt-10 sm:pb-24">
        <nav
          aria-label={dict.fleet.breadcrumbAria}
          className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
        >
          <Link
            href={homePath}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {dict.nav.home}
          </Link>
          <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
          <Link
            href={parentPath}
            className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
          >
            {parentLabel}
          </Link>
          <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
          <span aria-current="page" className="font-medium text-foreground">
            {page.placeName}
          </span>
        </nav>

        <section className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-12">
          <div>
            <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-foreground">
              {page.h1[locale]}
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
              {page.intro[locale]}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Button
                asChild
                size="lg"
                className="h-11 rounded-full px-6 text-sm font-semibold"
              >
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{ctaLabel}</span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <Link
                href={withLocalePath(locale, "/armada")}
                className="text-sm font-medium text-primary hover:underline"
              >
                {dict.home.serviceLinks.carRental}
              </Link>
            </div>
          </div>

          <div
            className={`relative mx-auto w-full overflow-hidden rounded-xl border border-border ${
              page.kind === "tour"
                ? "aspect-square max-w-[380px] bg-secondary"
                : "aspect-[4/3] max-w-[460px] bg-[#E5E7EB]"
            }`}
          >
            <Image
              src={page.imagePath}
              alt={page.imageAlt[locale]}
              fill
              preload
              sizes={
                page.kind === "tour"
                  ? "(max-width: 639px) 92vw, 380px"
                  : "(max-width: 1023px) 92vw, 460px"
              }
              className="object-cover object-center"
            />
          </div>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-8 border-t border-border pt-12 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
              {page.highlightsTitle[locale]}
            </h2>
            <ul className="mt-5 space-y-3 text-base leading-relaxed text-muted-foreground">
              {page.highlights[locale].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
              {page.logisticsTitle[locale]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {page.logistics[locale]}
            </p>
          </div>
        </section>

        {selfDriveVehicles.length > 0 && (
          <section className="mt-14 border-t border-border pt-12">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
              {selfDriveSectionTitle}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {selfDriveVehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {vehicle.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {vehicle.seats} {dict.fleet.card.seatsUnit}
                    </p>
                  </div>
                  <p className="text-base font-semibold text-primary tabular-nums">
                    {formatIdr(vehicle.priceIdr!)}
                    <span className="text-sm font-normal text-muted-foreground">
                      {" "}
                      {dict.fleet.card.perDay}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-14 border-t border-border pt-12">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
              {fleetSectionTitle}
            </h2>
            <Link
              href={withLocalePath(locale, "/armada")}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              <span>{dict.fleet.seeAllCta}</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {recommendedVehicles.map((vehicle) => (
              <Card
                key={vehicle.id}
                className="overflow-hidden rounded-xl border border-border bg-card py-0 ring-0"
              >
                <div className="relative aspect-[4/3] w-full border-b border-border bg-[#E5E7EB]">
                  <Image
                    src={vehicle.imagePath}
                    alt={`${vehicle.name} - ${dict.fleet.card.imageAltSuffix}`}
                    fill
                    sizes="(max-width: 639px) 92vw, 360px"
                    className="object-cover object-center"
                  />
                </div>
                <CardContent className="p-4">
                  <p className="text-base font-semibold text-foreground">
                    {vehicle.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {vehicle.bodyType} · {vehicle.seats} {dict.fleet.card.seatsUnit}
                  </p>
                  <p className="mt-2 text-sm font-medium text-primary tabular-nums">
                    {vehicle.priceIdr !== null
                      ? `${dict.fleet.card.startFrom} ${formatIdr(vehicle.priceIdr)} ${dict.fleet.card.perDay}`
                      : vehicle.withDriverPriceIdr !== undefined
                        ? `${dict.fleet.card.startFromWithDriver} ${formatIdr(vehicle.withDriverPriceIdr)} ${dict.fleet.card.perDay}`
                        : dict.fleet.card.priceInquiryValue}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-border pt-12">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
            {faqHeading}
          </h2>
          <div className="mt-6 space-y-3">
            {page.faqs[locale].map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-xl border border-border bg-card transition-[border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/40 open:border-primary/40"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 text-left select-none [&::-webkit-details-marker]:hidden focus-visible:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="text-base font-semibold leading-snug text-foreground">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180 group-open:text-primary"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12 border-t border-border pt-10">
          <h2 className="text-base font-semibold text-foreground">
            {relatedHeading}
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {page.relatedLinks.map((ref) => (
              <Link
                key={ref.href}
                href={withLocalePath(locale, ref.href)}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-[border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/50 hover:text-primary"
              >
                <span>{ref.label[locale]}</span>
                <ChevronRight className="size-4" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
