import { FLEET_VEHICLES } from "@/lib/fleet";
import { STANDARD_TOUR_PACKAGES } from "@/lib/tours";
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
          "@type": vehicle.vehicleType === "motorcycle" ? "Motorcycle" : "Car",
          name: vehicle.name,
          bodyType: vehicle.bodyType,
          ...(vehicle.seats !== undefined
            ? { seatingCapacity: vehicle.seats }
            : {}),
          vehicleTransmission: dict.fleet.transmissions[vehicle.transmission],
          image: toAbsoluteUrl(vehicle.imagePath),
          offers,
        },
      };
    }),
  };
}

export function buildTourPackagesItemListJsonLd(locale: Locale): JsonLdObject {
  const dict = getDictionary(locale);

  const bromoTrip = {
    "@type": "TouristTrip",
    name: dict.tours.bromo.title,
    description: dict.tours.bromo.subtitle,
    touristType: locale === "id" ? "Private Trip" : "Private Tour",
    provider: {
      "@id": ORGANIZATION_ID,
    },
    itinerary: {
      "@type": "Place",
      name: "Gunung Bromo, Jawa Timur",
    },
  };

  const standardTrips = STANDARD_TOUR_PACKAGES.map((pkg) => ({
    "@type": "TouristTrip",
    name: pkg.name[locale],
    description: pkg.description[locale],
    touristType: pkg.category,
    provider: {
      "@id": ORGANIZATION_ID,
    },
    itinerary: {
      "@type": "Place",
      name: pkg.placeName,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "IDR",
      price: pkg.priceIdr,
      offeredBy: {
        "@id": ORGANIZATION_ID,
      },
    },
  }));

  const allTrips = [bromoTrip, ...standardTrips];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: dict.tours.pageHeading,
    description: dict.tours.seo.description,
    url: toAbsoluteUrl(withLocalePath(locale, "/paket-wisata")),
    numberOfItems: allTrips.length,
    itemListElement: allTrips.map((trip, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: trip,
    })),
  };
}
