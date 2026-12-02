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
    home: string;
    fleet: string;
    services: string;
    about: string;
    contact: string;
    languageLabel: string;
  };
  fleet: {
    seo: {
      title: string;
      description: string;
      keywords: string[];
    };
    previewHeading: string;
    previewSubtitle: string;
    seeAllCta: string;
    previewNoteSelfDrive: string;
    previewNoteWithDriver: string;
    catalogHeading: string;
    catalogSubtitle: string;
    breadcrumbAria: string;
    serviceToggleAria: string;
    categoryFilterAria: string;
    sortLabel: string;
    serviceModes: {
      "self-drive": string;
      "with-driver": string;
    };
    categories: {
      all: string;
      mpv: string;
      suv: string;
      "sedan-hatch": string;
    };
    sortOptions: {
      featured: string;
      "price-asc": string;
      "price-desc": string;
    };
    transmissions: {
      "auto-manual": string;
      automatic: string;
      manual: string;
    };
    card: {
      startFrom: string;
      perDay: string;
      withDriverNote: string;
      withDriverFromPrefix: string;
      seatsUnit: string;
      luggageUnit: string;
      bookCta: string;
      imageAltSuffix: string;
    };
    clarityTitle: string;
    clarityPoints: string[];
    inquiryTitle: string;
    inquirySubtitle: string;
    inquiryCta: string;
    inquiryWhatsappText: string;
  };
  home: {
    logoAlt: string;
    heroLine1: string;
    heroLine2: string;
    heroSubtitle: string;
    heroCta: string;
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
        "Lily Global Travel | Rental Mobil Sidoarjo & Bandara Juanda",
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
      home: "Beranda",
      fleet: "Armada",
      services: "Layanan",
      about: "Tentang",
      contact: "Kontak",
      languageLabel: "Bahasa",
    },
    fleet: {
      seo: {
        title: "Daftar Armada & Harga Sewa Mobil | Lily Global Travel",
        description:
          "Lihat pilihan armada mobil Lily Global Travel di Waru, Sidoarjo mulai Rp 400.000/hari. Tersedia Avanza, Innova Reborn, Zenix, Fortuner, hingga Alphard lepas kunci atau dengan sopir.",
        keywords: [
          "daftar armada Lily Global Travel",
          "harga sewa mobil Sidoarjo",
          "sewa mobil lepas kunci Sidoarjo",
          "sewa mobil dengan sopir Surabaya",
          "sewa Innova Reborn Sidoarjo",
          "sewa Alphard Surabaya",
        ],
      },
      previewHeading: "Pilihan armada unggulan",
      previewSubtitle:
        "Unit mobil terawat siap pakai untuk kebutuhan lepas kunci maupun dengan sopir.",
      seeAllCta: "Lihat semua armada",
      previewNoteSelfDrive:
        "Menampilkan 4 unit unggulan dari 9 pilihan mobil lepas kunci yang tersedia.",
      previewNoteWithDriver:
        "Menampilkan 4 paket dengan sopir. Unit lain seperti Fortuner, Camry, atau Lexus tersedia berdasarkan permintaan.",
      catalogHeading: "Daftar armada dan harga sewa mobil",
      catalogSubtitle:
        "Pilih layanan lepas kunci atau dengan sopir untuk sewa harian, mingguan, bulanan, antar-jemput Bandara Juanda, hingga perjalanan bisnis.",
      breadcrumbAria: "Breadcrumb",
      serviceToggleAria: "Pilih jenis layanan sewa",
      categoryFilterAria: "Filter kategori mobil",
      sortLabel: "Urutkan harga",
      serviceModes: {
        "self-drive": "Lepas Kunci",
        "with-driver": "Dengan Sopir",
      },
      categories: {
        all: "Semua",
        mpv: "MPV & Minivan",
        suv: "SUV",
        "sedan-hatch": "Sedan & Hatchback",
      },
      sortOptions: {
        featured: "Urutan pilihan",
        "price-asc": "Harga terendah",
        "price-desc": "Harga tertinggi",
      },
      transmissions: {
        "auto-manual": "Matic / Manual",
        automatic: "Matic",
        manual: "Manual",
      },
      card: {
        startFrom: "Mulai dari",
        perDay: "/ hari",
        withDriverNote: "Dengan sopir",
        withDriverFromPrefix: "Dengan sopir mulai",
        seatsUnit: "kursi",
        luggageUnit: "koper",
        bookCta: "Pesan via WhatsApp",
        imageAltSuffix: "Sewa mobil Sidoarjo di Lily Global Travel",
      },
      clarityTitle: "Informasi tarif dan pemesanan",
      clarityPoints: [
        "Tarif yang tertera merupakan harga mulai harian sebagai acuan awal.",
        "Penawaran sewa mingguan, bulanan, antar-jemput Bandara Juanda, Tour Bromo, dan perjalanan bisnis dikonsultasikan langsung lewat WhatsApp.",
        "Unit lain seperti Toyota Fortuner, Camry, Lexus NX - 300, Terios, dan Toyota Yaris juga dapat diatur dengan layanan sopir sesuai jadwal Anda.",
      ],
      inquiryTitle:
        "Butuh sewa mingguan, antar-jemput Bandara Juanda, atau paket Tour Bromo?",
      inquirySubtitle:
        "Hubungi Yuly untuk cek ketersediaan unit terbaru dan estimasi tarif sesuai rute perjalanan Anda.",
      inquiryCta: "Tanya Ketersediaan di WhatsApp",
      inquiryWhatsappText:
        "Halo Yuly (Lily Global Travel), saya ingin menanyakan ketersediaan unit mobil dan penawaran tarif sewa.",
    },
    home: {
      logoAlt: "Logo Lily Global Travel",
      heroLine1: "Siap untuk setiap",
      heroLine2: "perjalanan Anda",
      heroSubtitle:
        "Rental mobil, antar-jemput Bandara Juanda, dan paket wisata.",
      heroCta: "Reservasi Sekarang",
      heroVisualPlaceholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      servicesHeading: "Layanan Utama",
      servicesCta: "Hubungi Yuly",
      services: [
        {
          id: "car-rental",
          title: "Sewa Mobil",
          tag: "Harian / Bulanan",
          description:
            "Sewa harian, mingguan, dan bulanan dengan pilihan sopir atau lepas kunci.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "airport",
          title: "Antar-Jemput Bandara",
          tag: "Bandara Juanda",
          description:
            "Layanan penjemputan dan pengantaran tepat waktu termasuk rute Bandara Juanda.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "tour",
          title: "Paket Tour & Wisata",
          tag: "Tour Bromo",
          description:
            "Paket perjalanan wisata terencana untuk keluarga dan rombongan, termasuk Tour Bromo.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "business",
          title: "Meeting & Business Trip",
          tag: "Korporasi",
          description:
            "Armada nyaman dan terjadwal untuk kebutuhan meeting maupun perjalanan dinas.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
      ],
      aboutStatement:
        "Lily Global Travel di bawah naungan CV Lily Global Group melayani jasa rental mobil, antar-jemput Bandara Juanda, serta paket wisata dan perjalanan bisnis.",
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
        "Lily Global Travel | Sidoarjo Car Rental & Juanda Transfer",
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
      home: "Home",
      fleet: "Fleet",
      services: "Services",
      about: "About",
      contact: "Contact",
      languageLabel: "Language",
    },
    fleet: {
      seo: {
        title: "Car Fleet & Daily Rental Rates | Lily Global Travel",
        description:
          "Browse Lily Global Travel car rental fleet in Waru, Sidoarjo starting from Rp 400.000/day. Avanza, Innova Reborn, Zenix, Fortuner, and Alphard for self-drive or with driver.",
        keywords: [
          "Lily Global Travel car fleet",
          "Sidoarjo car rental rates",
          "Surabaya car rental",
          "Juanda Airport car rental",
          "Innova Reborn rental Surabaya",
          "Alphard rental Sidoarjo",
        ],
      },
      previewHeading: "Featured car fleet",
      previewSubtitle:
        "Well-maintained vehicles ready for self-drive or chauffeured journeys.",
      seeAllCta: "View full fleet",
      previewNoteSelfDrive:
        "Showing 4 featured cars out of 9 self-drive vehicles available.",
      previewNoteWithDriver:
        "Showing 4 chauffeured options. Additional units like Fortuner, Camry, or Lexus are available with driver upon request.",
      catalogHeading: "Car fleet and daily rental rates",
      catalogSubtitle:
        "Compare self-drive and with-driver vehicles for daily, weekly, or monthly rentals, Juanda Airport transfers, tours, and business trips.",
      breadcrumbAria: "Breadcrumb",
      serviceToggleAria: "Select rental service mode",
      categoryFilterAria: "Filter by vehicle category",
      sortLabel: "Sort by price",
      serviceModes: {
        "self-drive": "Self-Drive",
        "with-driver": "With Driver",
      },
      categories: {
        all: "All",
        mpv: "MPV & Minivan",
        suv: "SUV",
        "sedan-hatch": "Sedan & Hatchback",
      },
      sortOptions: {
        featured: "Featured order",
        "price-asc": "Lowest price",
        "price-desc": "Highest price",
      },
      transmissions: {
        "auto-manual": "Auto / Manual",
        automatic: "Automatic",
        manual: "Manual",
      },
      card: {
        startFrom: "Starting from",
        perDay: "/ day",
        withDriverNote: "With driver",
        withDriverFromPrefix: "With driver from",
        seatsUnit: "seats",
        luggageUnit: "bags",
        bookCta: "Book via WhatsApp",
        imageAltSuffix: "Car rental in Sidoarjo by Lily Global Travel",
      },
      clarityTitle: "Pricing and booking notes",
      clarityPoints: [
        "Displayed rates are indicative daily starting prices.",
        "Weekly or monthly rentals, Juanda Airport transfers, Mount Bromo tours, and corporate bookings are quoted directly via WhatsApp.",
        "Other vehicles including Toyota Fortuner, Camry, Lexus NX - 300, Terios, and Toyota Yaris can also be arranged with a driver by request.",
      ],
      inquiryTitle:
        "Need weekly rental rates, Juanda Airport pickup, or a Mount Bromo tour?",
      inquirySubtitle:
        "Message Yuly on WhatsApp to confirm live vehicle availability and custom itinerary pricing.",
      inquiryCta: "Ask Availability on WhatsApp",
      inquiryWhatsappText:
        "Hello Yuly (Lily Global Travel), I would like to ask about car availability and rental pricing.",
    },
    home: {
      logoAlt: "Lily Global Travel Logo",
      heroLine1: "Be prepared for",
      heroLine2: "every journey",
      heroSubtitle:
        "Car rental, Juanda Airport transfers, and tour packages.",
      heroCta: "Book Now",
      heroVisualPlaceholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      servicesHeading: "Main Services",
      servicesCta: "Contact Yuly",
      services: [
        {
          id: "car-rental",
          title: "Car Rental",
          tag: "Daily / Monthly",
          description:
            "Daily, weekly, and monthly car rental available with driver or self-drive.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "airport",
          title: "Airport Transfer",
          tag: "Juanda Route",
          description:
            "Punctual airport pick-up and drop-off services covering Juanda Airport.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "tour",
          title: "Tour & Travel Packages",
          tag: "Bromo Tour",
          description:
            "Curated leisure trips for families and groups, including Mount Bromo tours.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "business",
          title: "Meeting & Business Trip",
          tag: "Corporate",
          description:
            "Reliable scheduled transport for executive meetings and corporate travel.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
      ],
      aboutStatement:
        "Lily Global Travel under CV Lily Global Group provides car rental, Juanda Airport transfers, as well as tour packages and business travel.",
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
