import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { FleetCatalog } from "@/components/fleet/FleetCatalog";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { FLEET_VEHICLES } from "@/lib/fleet";
import { getDictionary, isValidLocale, withLocalePath } from "@/lib/i18n";
import {
  buildBreadcrumbJsonLd,
  buildFleetItemListJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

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
    pathname: "/armada",
    title: dict.fleet.seo.title,
    description: dict.fleet.seo.description,
    keywords: dict.fleet.seo.keywords,
    useTitleTemplate: false,
  });
}

export default async function ArmadaPage({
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
  const fleetPath = withLocalePath(locale, "/armada");

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background bg-[radial-gradient(ellipse_80%_420px_at_50%_0%,rgba(212,168,83,0.09),transparent_70%)] text-foreground">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: dict.nav.home, path: homePath },
          { name: dict.nav.fleet, path: fleetPath },
        ])}
      />
      <JsonLd data={buildFleetItemListJsonLd(locale)} />

      <SiteHeader locale={locale} currentPath="/armada" />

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
            {dict.nav.fleet}
          </span>
        </nav>

        <header className="mt-4 max-w-3xl">
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-foreground">
            {dict.fleet.catalogHeading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {dict.fleet.catalogSubtitle}
          </p>
        </header>

        <FleetCatalog locale={locale} vehicles={FLEET_VEHICLES} />
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
