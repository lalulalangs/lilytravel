import {
  getDictionary,
  LOCALE_META,
  LOCALES,
  withLocalePath,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";
import { toAbsoluteUrl } from "@/lib/seo/metadata";

export type JsonLdObject = Record<string, unknown>;

export function buildTravelAgencyJsonLd(locale: Locale): JsonLdObject {
  const dict = getDictionary(locale);
  const sameAs = [siteConfig.social.instagram].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: toAbsoluteUrl(siteConfig.logoPath),
    description: dict.seo.description,
    availableLanguage: LOCALES.map((loc) => LOCALE_META[loc].languageName),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.telephone,
    areaServed: ["Sidoarjo", "Surabaya", "Jawa Timur"],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      addressCountry: siteConfig.address.addressCountry,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteJsonLd(locale: Locale): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: toAbsoluteUrl(withLocalePath(locale)),
    inLanguage: LOCALE_META[locale].hreflang,
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}
