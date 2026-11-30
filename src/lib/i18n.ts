export const LOCALES = ["id", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "id";

export const LOCALE_META: Record<
  Locale,
  {
    hreflang: string;
    ogLocale: string;
    label: string;
    shortLabel: string;
    languageName: string;
  }
> = {
  id: {
    hreflang: "id-ID",
    ogLocale: "id_ID",
    label: "Indonesia",
    shortLabel: "ID",
    languageName: "Indonesian",
  },
  en: {
    hreflang: "en-US",
    ogLocale: "en_US",
    label: "English",
    shortLabel: "EN",
    languageName: "English",
  },
};

export function isValidLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

/**
 * Picks the best supported locale from an Accept-Language header,
 * falling back to DEFAULT_LOCALE when no match is found.
 */
export function detectLocaleFromHeader(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const candidates = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, qPart] = part.trim().split(";");
      const q = qPart?.startsWith("q=") ? Number.parseFloat(qPart.slice(2)) : 1;
      const primary = tag.toLowerCase().split("-")[0];
      return { primary, q: Number.isFinite(q) ? q : 0 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { primary } of candidates) {
    if (isValidLocale(primary)) {
      return primary;
    }
  }

  return DEFAULT_LOCALE;
}

/**
 * Normalizes a route pathname with the given locale prefix and no trailing slash.
 */
export function withLocalePath(locale: Locale, pathname = ""): string {
  const cleaned = pathname.replace(/^\/+|\/+$/g, "");
  return cleaned ? `/${locale}/${cleaned}` : `/${locale}`;
}

export interface ServiceItem {
  id: "car-rental" | "airport" | "tour" | "business";
  title: string;
  tag: string;
  description: string;
  placeholder: string;
}

export interface Dictionary {
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    services: string;
    about: string;
    contact: string;
    languageLabel: string;
  };
  home: {
    logoAlt: string;
    heroLine1: string;
    heroLine2: string;
    heroSubtitle: string;
    heroCta: string;
    heroVisualLabel: string;
    heroVisualPlaceholder: string;
    servicesHeading: string;
    servicesCta: string;
    services: ServiceItem[];
    aboutStatement: string;
    aboutCta: string;
    contactLabels: {
      address: string;
      reservation: string;
      email: string;
      instagram: string;
    };
    footerNote: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backId: string;
    backEn: string;
  };
}

const DICTIONARIES: Record<Locale, Dictionary> = {
  id: {
    seo: {
      title:
        "Lily Global Travel — Rental Mobil Sidoarjo, Bandara Juanda & Paket Wisata",
      description:
        "Lily Global Travel (CV Lily Global Group) di Waru, Sidoarjo menyediakan sewa mobil harian/mingguan/bulanan, antar-jemput Bandara Juanda, Tour Bromo, dan perjalanan bisnis.",
      keywords: [
        "Lily Global Travel",
        "CV Lily Global Group",
        "rental mobil Sidoarjo",
        "sewa mobil Surabaya",
        "antar jemput Bandara Juanda",
        "paket Tour Bromo",
        "rental mobil Waru Sidoarjo",
      ],
    },
    nav: {
      services: "Layanan",
      about: "Tentang",
      contact: "Kontak",
      languageLabel: "Bahasa",
    },
    home: {
      logoAlt: "Logo Lily Global Travel",
      heroLine1: "Siap untuk setiap",
      heroLine2: "perjalanan Anda",
      heroSubtitle:
        "Rental mobil, antar-jemput Bandara Juanda, dan paket wisata dari Waru, Sidoarjo.",
      heroCta: "Reservasi Sekarang",
      heroVisualLabel: "Hero Visual Placeholder",
      heroVisualPlaceholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      servicesHeading: "Layanan Utama",
      servicesCta: "Hubungi Yuly",
      services: [
        {
          id: "car-rental",
          title: "SEWA MOBIL",
          tag: "Harian / Bulanan",
          description:
            "Sewa harian, mingguan, dan bulanan dengan pilihan sopir atau lepas kunci.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "airport",
          title: "ANTAR-JEMPUT BANDARA",
          tag: "Bandara Juanda",
          description:
            "Layanan penjemputan dan pengantaran tepat waktu termasuk rute Bandara Juanda.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "tour",
          title: "PAKET TOUR & WISATA",
          tag: "Tour Bromo",
          description:
            "Paket perjalanan wisata terencana untuk keluarga dan rombongan, termasuk Tour Bromo.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "business",
          title: "MEETING & BUSINESS TRIP",
          tag: "Korporasi",
          description:
            "Armada nyaman dan terjadwal untuk kebutuhan meeting maupun perjalanan dinas.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
      ],
      aboutStatement:
        "Lily Global Travel di bawah naungan CV Lily Global Group melayani jasa rental mobil, antar-jemput Bandara Juanda, serta paket wisata dan perjalanan bisnis dari Waru, Sidoarjo.",
      aboutCta: "Chat WhatsApp",
      contactLabels: {
        address: "Alamat",
        reservation: "Reservasi (Yuly)",
        email: "Email",
        instagram: "Instagram",
      },
      footerNote: "Hak cipta dilindungi.",
    },
    notFound: {
      code: "404",
      title: "Halaman Tidak Ditemukan",
      description:
        "Halaman yang Anda cari belum tersedia atau telah dipindahkan.",
      backId: "Beranda (ID)",
      backEn: "Home (EN)",
    },
  },
  en: {
    seo: {
      title:
        "Lily Global Travel — Sidoarjo Car Rental, Juanda Airport & Tour Packages",
      description:
        "Lily Global Travel (CV Lily Global Group) in Waru, Sidoarjo offers daily/weekly/monthly car rental, Juanda Airport transfers, Mount Bromo tours, and business travel.",
      keywords: [
        "Lily Global Travel",
        "CV Lily Global Group",
        "Sidoarjo car rental",
        "Surabaya car rental",
        "Juanda Airport transfer",
        "Mount Bromo tour package",
      ],
    },
    nav: {
      services: "Services",
      about: "About",
      contact: "Contact",
      languageLabel: "Language",
    },
    home: {
      logoAlt: "Lily Global Travel Logo",
      heroLine1: "Be prepared for",
      heroLine2: "every journey",
      heroSubtitle:
        "Car rental, Juanda Airport transfers, and curated tour packages from Waru, Sidoarjo.",
      heroCta: "Book Now",
      heroVisualLabel: "Hero Visual Placeholder",
      heroVisualPlaceholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      servicesHeading: "Main Services",
      servicesCta: "Contact Yuly",
      services: [
        {
          id: "car-rental",
          title: "CAR RENTAL",
          tag: "Daily / Monthly",
          description:
            "Daily, weekly, and monthly car rental available with driver or self-drive.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "airport",
          title: "AIRPORT TRANSFER",
          tag: "Juanda Route",
          description:
            "Punctual airport pick-up and drop-off services covering Juanda Airport.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "tour",
          title: "TOUR & TRAVEL PACKAGES",
          tag: "Bromo Tour",
          description:
            "Curated leisure trips for families and groups, including Mount Bromo tours.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "business",
          title: "MEETING & BUSINESS TRIP",
          tag: "Corporate",
          description:
            "Reliable scheduled transport for executive meetings and corporate travel.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
      ],
      aboutStatement:
        "Lily Global Travel under CV Lily Global Group provides car rental, Juanda Airport transfers, and tour or business travel services based in Waru, Sidoarjo, East Java.",
      aboutCta: "WhatsApp Us",
      contactLabels: {
        address: "Address",
        reservation: "Reservation (Yuly)",
        email: "Email",
        instagram: "Instagram",
      },
      footerNote: "All rights reserved.",
    },
    notFound: {
      code: "404",
      title: "Page Not Found",
      description:
        "The page you are looking for does not exist or has been moved.",
      backId: "Beranda (ID)",
      backEn: "Home (EN)",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
