import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Briefcase,
  Car,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Plane,
} from "lucide-react";
import { FleetPreview } from "@/components/fleet/FleetPreview";
import { HeroHazeglow } from "@/components/hero/HeroHazeglow";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FLEET_VEHICLES } from "@/lib/fleet";
import {
  getDictionary,
  isValidLocale,
  withLocalePath,
  type ServiceItem,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";
import { buildFaqPageJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

const SERVICE_ICONS: Record<ServiceItem["id"], typeof Car> = {
  "car-rental": Car,
  airport: Plane,
  tour: Mountain,
  business: Briefcase,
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
    pathname: "",
    title: dict.seo.title,
    description: dict.seo.description,
    keywords: dict.seo.keywords,
    useTitleTemplate: false,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const previewVehicles = FLEET_VEHICLES.filter(
    (v) => v.vehicleType === "motorcycle" || v.featured
  );

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <JsonLd data={buildFaqPageJsonLd(locale)} />
      <SiteHeader locale={locale} currentPath="" overlay />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative flex min-h-[75svh] flex-col justify-center overflow-hidden pt-24 pb-28 sm:pt-32 sm:pb-36">
          <HeroHazeglow />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 text-center">
            <h1 className="mx-auto max-w-4xl text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-foreground drop-shadow-[0_2px_16px_rgba(11,13,16,0.65)]">
              {dict.home.heroLine1}
              <br />
              {dict.home.heroLine2}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground/85 drop-shadow-[0_1px_12px_rgba(11,13,16,0.65)] sm:text-lg">
              {dict.home.heroSubtitle}
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                className="h-11 rounded-full px-7 text-sm font-semibold"
              >
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.home.heroCta}
                  <ChevronRight className="size-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Fleet Preview */}
        <div className="relative z-10 -mt-16 sm:-mt-20">
          <FleetPreview
            locale={locale}
            vehicles={previewVehicles}
            totalCount={FLEET_VEHICLES.length}
          />
        </div>

        {/* Services */}
        <section
          id="services"
          className="mx-auto w-full max-w-6xl px-6 pt-4 pb-20"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              {dict.home.servicesHeading}
            </h2>

            <Button
              asChild
              variant="outline"
              className="h-10 rounded-full border-border bg-transparent px-6 text-sm text-foreground hover:bg-secondary"
            >
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dict.home.servicesCta}
                <ChevronRight className="size-4" />
              </a>
            </Button>
          </div>

          <div className="mt-8 -mx-6 flex gap-4 overflow-x-auto px-6 pb-2 snap-x snap-mandatory scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {dict.home.services.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              return (
                <Card
                  key={service.id}
                  className="w-[80%] max-w-[300px] shrink-0 snap-start gap-0 border border-border bg-card py-0 ring-0 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary/40 sm:w-auto sm:max-w-none sm:shrink"
                >
                  <div className="flex h-28 items-center justify-center border-b border-border bg-secondary/70 bg-[radial-gradient(circle_at_center,rgba(212,168,83,0.12),transparent_70%)]">
                    <Icon
                      className="size-10 fill-primary/35 text-primary"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <CardContent className="flex flex-1 flex-col justify-between gap-2.5 p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-base font-semibold text-foreground">
                        {service.title}
                      </h3>
                      <span className="shrink-0 text-sm font-medium text-primary">
                        {service.tag}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    {service.id === "car-rental" && (
                      <Link
                        href={withLocalePath(locale, "/armada")}
                        className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:underline"
                      >
                        <span>{dict.home.serviceLinks.carRental}</span>
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </Link>
                    )}
                    {service.id === "tour" && (
                      <Link
                        href={withLocalePath(locale, "/paket-wisata")}
                        className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:underline"
                      >
                        <span>{dict.home.serviceLinks.tour}</span>
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </Link>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Self-Drive FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="mx-auto w-full max-w-6xl px-6 pt-4 pb-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.4fr] lg:items-start lg:gap-12">
            <div>
              <h2
                id="faq-heading"
                className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
              >
                {dict.home.faq.heading}
              </h2>
              <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                {dict.home.faq.subtitle}
              </p>
            </div>

            <div className="space-y-3">
              {dict.home.faq.items.map((item, index) => (
                <details
                  key={item.id}
                  open={index === 0}
                  className="group rounded-xl border border-border bg-card transition-[border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/40 open:border-primary/40"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 text-left select-none [&::-webkit-details-marker]:hidden focus-visible:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <div>
                      <span className="block text-sm font-medium text-primary">
                        {item.category}
                      </span>
                      <span className="mt-1 block text-base font-semibold leading-snug text-foreground">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180 group-open:text-primary"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* About & Contact */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-border bg-card py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <h2 id="about-heading" className="sr-only">
              {dict.nav.about}
            </h2>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <p className="max-w-2xl text-2xl leading-snug font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
                {dict.home.aboutStatement}
              </p>

              <Button
                asChild
                variant="outline"
                className="h-10 shrink-0 rounded-full border-border bg-transparent px-6 text-sm text-foreground hover:bg-secondary"
              >
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.home.aboutCta}
                  <ChevronRight className="size-4" />
                </a>
              </Button>
            </div>

            <div
              id="contact"
              className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0"
            >
              <div className="space-y-2 lg:pr-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <MapPin className="size-4" aria-hidden="true" />
                  <span>{dict.home.contactLabels.address}</span>
                </div>
                <address className="not-italic text-sm leading-relaxed text-muted-foreground">
                  {siteConfig.address.full}
                </address>
              </div>

              <div className="space-y-2 lg:border-l lg:border-border lg:px-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Phone className="size-4" aria-hidden="true" />
                  <span>{dict.home.contactLabels.reservation}</span>
                </div>
                <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                  {siteConfig.contact.displayPhones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+62${phone.replace(/[^0-9]/g, "").replace(/^0/, "")}`}
                      className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-2 lg:border-l lg:border-border lg:px-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Mail className="size-4" aria-hidden="true" />
                  <span>{dict.home.contactLabels.email}</span>
                </div>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="block text-sm text-muted-foreground transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="space-y-2 lg:border-l lg:border-border lg:pl-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <ExternalLink className="size-4" aria-hidden="true" />
                  <span>{dict.home.contactLabels.instagram}</span>
                </div>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block break-all text-sm text-muted-foreground transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
                >
                  {siteConfig.social.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
