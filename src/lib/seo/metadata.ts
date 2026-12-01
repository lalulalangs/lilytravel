import type { Metadata } from "next";
import {
  DEFAULT_LOCALE,
  getDictionary,
  LOCALE_META,
  LOCALES,
  withLocalePath,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export function toAbsoluteUrl(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${siteConfig.url}${normalized}`;
}

/**
 * Generates canonical and hreflang alternate URLs for a given locale and route path.
 */
export function buildAlternates(
  locale: Locale,
  pathname = ""
): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};

  for (const loc of LOCALES) {
    languages[LOCALE_META[loc].hreflang] = toAbsoluteUrl(
      withLocalePath(loc, pathname)
    );
  }

  languages["x-default"] = toAbsoluteUrl(
    withLocalePath(DEFAULT_LOCALE, pathname)
  );

  return {
    canonical: toAbsoluteUrl(withLocalePath(locale, pathname)),
    languages,
  };
}

/**
 * Builds root metadata for `src/app/[locale]/layout.tsx`.
 */
export function buildBaseMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const { verification } = siteConfig;

  const verificationConfig: Metadata["verification"] = {};
  if (verification.google) {
    verificationConfig.google = verification.google;
  }
  if (verification.bing) {
    verificationConfig.other = { "msvalidate.01": verification.bing };
  }

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: dict.seo.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: dict.seo.description,
    applicationName: siteConfig.name,
    keywords: dict.seo.keywords,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: buildAlternates(locale),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: dict.seo.title,
      description: dict.seo.description,
      url: toAbsoluteUrl(withLocalePath(locale)),
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map(
        (l) => LOCALE_META[l].ogLocale
      ),
    },
    twitter: {
      card: "summary_large_image",
      title: dict.seo.title,
      description: dict.seo.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: [{ url: siteConfig.iconPath, type: "image/webp" }],
      apple: [{ url: siteConfig.iconPath, type: "image/webp" }],
    },
    ...(Object.keys(verificationConfig).length > 0
      ? { verification: verificationConfig }
      : {}),
  };
}

export interface PageMetadataOptions {
  locale: Locale;
  pathname?: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  useTitleTemplate?: boolean;
}

/**
 * Reusable metadata helper for individual localized pages.
 */
export function buildPageMetadata({
  locale,
  pathname = "",
  title,
  description,
  keywords,
  image,
  noIndex = false,
  useTitleTemplate = true,
}: PageMetadataOptions): Metadata {
  const url = toAbsoluteUrl(withLocalePath(locale, pathname));
  const ogImageUrl = toAbsoluteUrl(
    image ?? withLocalePath(locale, "/opengraph-image")
  );

  return {
    title: useTitleTemplate ? title : { absolute: title },
    description,
    ...(keywords ? { keywords } : {}),
    alternates: buildAlternates(locale, pathname),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url,
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map(
        (l) => LOCALE_META[l].ogLocale
      ),
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
