import { FLEET_VEHICLES } from "@/lib/fleet";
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

const ORGANIZATION_ID = `${siteConfig.url}/#organization`;

export function buildTravelAgencyJsonLd(locale: Locale): JsonLdObject {
  const dict = getDictionary(locale);
  const sameAs = [siteConfig.social.instagram].filter(Boolean);
  const availableLanguage = LOCALES.map(
    (loc) => LOCALE_META[loc].languageName
  );

  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: toAbsoluteUrl(siteConfig.logoPath),
    image: toAbsoluteUrl(withLocalePath(locale, "/opengraph-image")),
    description: dict.seo.description,
    availableLanguage,
    email: siteConfig.contact.email,
    telephone: [...siteConfig.contact.telephones],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "reservations",
      name: siteConfig.contact.contactName,
      telephone: [...siteConfig.contact.telephones],
      email: siteConfig.contact.email,
      availableLanguage,
    },
    areaServed: ["Sidoarjo", "Surabaya", "Jawa Timur"],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      addressCountry: siteConfig.address.addressCountry,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.home.servicesHeading,
      itemListElement: dict.home.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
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
    publisher: {
      "@id": ORGANIZATION_ID,
    },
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

export function buildFleetItemListJsonLd(locale: Locale): JsonLdObject {
  const dict = getDictionary(locale);

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: dict.fleet.catalogHeading,
    description: dict.fleet.seo.description,
    url: toAbsoluteUrl(withLocalePath(locale, "/armada")),
    numberOfItems: FLEET_VEHICLES.length,
    itemListElement: FLEET_VEHICLES.map((vehicle, index) => {
      const offers = [
        {
          "@type": "Offer",
          name: dict.fleet.serviceModes["self-drive"],
          priceCurrency: "IDR",
          price: vehicle.selfDrivePriceIdr,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: vehicle.selfDrivePriceIdr,
            priceCurrency: "IDR",
            unitCode: "DAY",
          },
          offeredBy: {
            "@id": ORGANIZATION_ID,
          },
        },
      ];

      if (vehicle.withDriverPriceIdr !== null) {
        offers.push({
          "@type": "Offer",
          name: dict.fleet.serviceModes["with-driver"],
          priceCurrency: "IDR",
          price: vehicle.withDriverPriceIdr,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: vehicle.withDriverPriceIdr,
            priceCurrency: "IDR",
            unitCode: "DAY",
          },
          offeredBy: {
            "@id": ORGANIZATION_ID,
          },
        });
      }

      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Car",
          name: vehicle.name,
          bodyType: vehicle.bodyType,
          seatingCapacity: vehicle.seats,
          vehicleTransmission: dict.fleet.transmissions[vehicle.transmission],
          image: toAbsoluteUrl(vehicle.imagePath),
          offers,
        },
      };
    }),
  };
}
