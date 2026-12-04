import { FLEET_VEHICLES } from "@/lib/fleet";
import { TOUR_DESTINATIONS } from "@/lib/tours";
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
    areaServed: [
      "Surabaya",
      "Sidoarjo",
      "Malang",
      "Batu",
      "Jawa Timur",
      "Bali",
      "DI Yogyakarta",
      "Jawa Tengah",
      "Jawa Barat",
    ],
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
      const offerPrice =
        vehicle.priceIdr !== null
          ? vehicle.priceIdr
          : vehicle.withDriverPriceIdr;
      const offerMode =
        vehicle.priceIdr !== null
          ? dict.fleet.serviceModes["self-drive"]
          : dict.fleet.serviceModes["with-driver"];

      const offer =
        offerPrice !== undefined
          ? {
              "@type": "Offer",
              name: offerMode,
              priceCurrency: "IDR",
              price: offerPrice,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: offerPrice,
                priceCurrency: "IDR",
                unitCode: "DAY",
              },
              offeredBy: {
                "@id": ORGANIZATION_ID,
              },
            }
          : undefined;

      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": vehicle.vehicleType === "motorcycle" ? "Motorcycle" : "Car",
          name: vehicle.name,
          bodyType: vehicle.bodyType,
          seatingCapacity: vehicle.seats,
          ...(vehicle.transmission !== null
            ? {
                vehicleTransmission:
                  dict.fleet.transmissions[vehicle.transmission],
              }
            : {}),
          ...(vehicle.isElectric ? { fuelType: "Electric" } : {}),
          image: toAbsoluteUrl(vehicle.imagePath),
          ...(offer ? { offers: offer } : {}),
        },
      };
    }),
  };
}

export function buildTourPackagesItemListJsonLd(locale: Locale): JsonLdObject {
  const dict = getDictionary(locale);

  const trips = TOUR_DESTINATIONS.map((dest) => ({
    "@type": "TouristTrip",
    name: dest.name[locale],
    description: dest.description[locale],
    touristType: dict.tours.regions[dest.region],
    image: toAbsoluteUrl(dest.imagePath),
    provider: {
      "@id": ORGANIZATION_ID,
    },
    itinerary: {
      "@type": "Place",
      name: dest.placeName,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: dict.tours.pageHeading,
    description: dict.tours.seo.description,
    url: toAbsoluteUrl(withLocalePath(locale, "/paket-wisata")),
    numberOfItems: trips.length,
    itemListElement: trips.map((trip, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: trip,
    })),
  };
}

export function buildFaqPageJsonLd(locale: Locale): JsonLdObject {
  const dict = getDictionary(locale);

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.home.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildSpokeFaqJsonLd(
  faqs: { question: string; answer: string }[]
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildSpokeOfferingJsonLd({
  kind,
  name,
  description,
  placeName,
  imagePath,
}: {
  kind: "rental" | "tour";
  name: string;
  description: string;
  placeName: string;
  imagePath: string;
}): JsonLdObject {
  if (kind === "tour") {
    return {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name,
      description,
      image: toAbsoluteUrl(imagePath),
      provider: {
        "@id": ORGANIZATION_ID,
      },
      itinerary: {
        "@type": "Place",
        name: placeName,
      },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    description,
    areaServed: placeName,
    image: toAbsoluteUrl(imagePath),
    provider: {
      "@id": ORGANIZATION_ID,
    },
  };
}
