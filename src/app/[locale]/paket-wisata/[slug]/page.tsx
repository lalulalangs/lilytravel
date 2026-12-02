import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SpokeLandingView } from "@/components/seo/SpokeLandingView";
import {
  getDictionary,
  isValidLocale,
  LOCALES,
  withLocalePath,
} from "@/lib/i18n";
import { getTourSpoke, TOUR_SPOKE_SLUGS } from "@/lib/seo-pages";
import {
  buildBreadcrumbJsonLd,
  buildSpokeFaqJsonLd,
  buildSpokeOfferingJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    TOUR_SPOKE_SLUGS.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const page = getTourSpoke(slug);
  if (!page) {
    return {};
  }

  return buildPageMetadata({
    locale,
    pathname: `/paket-wisata/${page.slug}`,
    title: page.seo[locale].title,
    description: page.seo[locale].description,
    keywords: page.seo[locale].keywords,
    useTitleTemplate: false,
  });
}

export default async function TourSpokePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const page = getTourSpoke(slug);
  if (!page) {
    notFound();
  }

  const dict = getDictionary(locale);
  const homePath = withLocalePath(locale);
  const toursPath = withLocalePath(locale, "/paket-wisata");
  const currentPath = withLocalePath(locale, `/paket-wisata/${page.slug}`);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: dict.nav.home, path: homePath },
          { name: dict.nav.tours, path: toursPath },
          { name: page.h1[locale], path: currentPath },
        ])}
      />
      <JsonLd
        data={buildSpokeOfferingJsonLd({
          kind: "tour",
          name: page.h1[locale],
          description: page.seo[locale].description,
          placeName: page.placeName,
          imagePath: page.imagePath,
        })}
      />
      <JsonLd data={buildSpokeFaqJsonLd(page.faqs[locale])} />

      <SpokeLandingView locale={locale} page={page} />
    </>
  );
}
