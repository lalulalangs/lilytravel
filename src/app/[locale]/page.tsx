import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Briefcase,
  Car,
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Plane,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  getDictionary,
  isValidLocale,
  LOCALE_META,
  LOCALES,
  withLocalePath,
  type ServiceItem,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";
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

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background bg-[radial-gradient(ellipse_80%_450px_at_50%_0%,rgba(212,168,83,0.10),transparent_70%)] text-foreground">
      {/* Header */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href={withLocalePath(locale)}
            className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              src={siteConfig.logoPath}
              alt={dict.home.logoAlt}
              width={150}
              height={98}
              priority
              className="h-12 w-auto object-contain sm:h-14"
            />
          </Link>

          <div className="flex items-center gap-6">
            <nav
              aria-label="Primary"
              className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex"
            >
              <a
                href="#services"
                className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
              >
                {dict.nav.services}
              </a>
              <a
                href="#about"
                className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
              >
                {dict.nav.about}
              </a>
              <a
                href="#contact"
                className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
              >
                {dict.nav.contact}
              </a>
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
                    href={withLocalePath(targetLocale)}
                    hrefLang={LOCALE_META[targetLocale].hreflang}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-3 py-1 font-medium transition-[color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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

        <main className="flex-1">
          {/* Hero */}
          <section className="mx-auto w-full max-w-6xl px-6 pt-10 pb-20 text-center sm:pt-14 sm:pb-24">
            <h1 className="mx-auto max-w-3xl text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-foreground">
              {dict.home.heroLine1}
              <br />
              {dict.home.heroLine2}
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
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

            <div className="mx-auto"></div>
          </section>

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

          <div className="mt-8 -mx-6 flex gap-4 overflow-x-auto px-6 pb-2 snap-x snap-mandatory sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {dict.home.services.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              return (
                <Card
                  key={service.id}
                  className="w-[80%] max-w-[300px] shrink-0 snap-start gap-0 border border-border bg-card py-0 ring-0 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary/40 sm:w-auto sm:max-w-none sm:shrink"
                >
                  <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 border-b border-border bg-secondary px-5 text-center">
                    <Icon className="size-7 text-primary" aria-hidden="true" />
                    <p
                      aria-hidden="true"
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      {service.placeholder}
                    </p>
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
                  </CardContent>
                </Card>
              );
            })}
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

      <footer className="bg-card text-sm text-muted-foreground">
        <Separator className="bg-border" />
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-2 px-6 py-6 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {siteConfig.name}, {siteConfig.legalName}.{" "}
            {dict.home.footerNote}
          </p>
          <p>
            {siteConfig.address.addressLocality},{" "}
            {siteConfig.address.addressRegion}
          </p>
        </div>
      </footer>
    </div>
  );
}
