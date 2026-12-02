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
    tours: string;
    toursShort: string;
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
  tours: {
    seo: {
      title: string;
      description: string;
      keywords: string[];
    };
    pageHeading: string;
    pageSubtitle: string;
    bromo: {
      badge: string;
      title: string;
      subtitle: string;
      highlights: string[];
      priceLabel: string;
      priceValue: string;
      priceNote: string;
      cta: string;
      customLinkLabel: string;
    };
    standardHeading: string;
    standardSubtitle: string;
    startFrom: string;
    perPackage: string;
    maxPassengersPrefix: string;
    paxUnit: string;
    bookCta: string;
    customTrip: {
      heading: string;
      subtitle: string;
      destinationLabel: string;
      durationLabel: string;
      paxLabel: string;
      pickupLabel: string;
      summaryHeading: string;
      recommendedVehicleLabel: string;
      cta: string;
      destinations: Record<
        "bromo" | "malang" | "ijen" | "surabaya" | "juanda" | "other",
        string
      >;
      durations: Record<"midnight" | "oneday" | "2d1n" | "3d2n", string>;
      groupSizes: Record<"1-4" | "5-6" | "7-14" | "15+", string>;
      pickups: Record<"juanda" | "surabaya" | "sidoarjo" | "other", string>;
    };
    clarityTitle: string;
    clarityPoints: string[];
    fleetCrossLinkPrompt: string;
    fleetCrossLinkLabel: string;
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
    serviceLinks: {
      carRental: string;
      tour: string;
    };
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
      tours: "Paket Wisata",
      toursShort: "Tour",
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
    tours: {
      seo: {
        title: "Paket Wisata Jawa Timur & Tour Bromo | Lily Global Travel",
        description:
          "Paket Tour Bromo private dari Sidoarjo, Surabaya, dan Bandara Juanda, serta City Tour, Full Day, 2H1M, Rombongan Hiace, dan Custom Trip. Reservasi via WhatsApp.",
        keywords: [
          "paket Tour Bromo",
          "paket wisata Bromo dari Surabaya",
          "paket wisata Sidoarjo",
          "paket wisata Jawa Timur",
          "custom trip Jawa Timur",
          "paket rombongan Hiace Surabaya",
          "Lily Global Travel",
        ],
      },
      pageHeading: "Paket wisata dan Tour Bromo",
      pageSubtitle:
        "Pilihan perjalanan private dari Waru, Sidoarjo, Surabaya, dan Bandara Juanda. Pilih paket siap jalan atau susun rute Custom Trip Anda sendiri.",
      bromo: {
        badge: "Paket Unggulan · Private Trip",
        title: "Paket Tour Bromo",
        subtitle:
          "Perjalanan private menuju Gunung Bromo dengan penjemputan langsung dari Sidoarjo, Surabaya, atau Bandara Juanda.",
        highlights: [
          "Jemput langsung di Sidoarjo, Surabaya, atau Bandara Juanda",
          "Pilihan jadwal Bromo Midnight Sunrise atau menginap 2H1M",
          "Private trip nyaman untuk keluarga, pasangan, maupun rombongan",
          "Armada terawat dan bantuan koordinasi Jeep 4x4 Bromo",
        ],
        priceLabel: "Estimasi tarif",
        priceValue: "Sesuai peserta & jadwal",
        priceNote:
          "Tarif menyesuaikan jumlah peserta, titik jemput, serta kebutuhan Jeep 4x4 dan tiket masuk.",
        cta: "Tanya Paket Bromo di WhatsApp",
        customLinkLabel: "Atau susun jadwal di Custom Trip",
      },
      standardHeading: "Pilihan paket wisata reguler",
      standardSubtitle:
        "Unit, pengemudi, dan rute sudah disiapkan agar Anda tinggal duduk santai.",
      startFrom: "Mulai dari",
      perPackage: "/ paket",
      maxPassengersPrefix: "Maks.",
      paxUnit: "orang",
      bookCta: "Tanya Paket Ini",
      customTrip: {
        heading: "Susun Custom Trip Anda",
        subtitle:
          "Pilih destinasi, durasi, jumlah peserta, dan titik jemput untuk langsung mengirim rencana perjalanan ke WhatsApp Yuly.",
        destinationLabel: "Destinasi tujuan (bisa pilih lebih dari satu)",
        durationLabel: "Durasi perjalanan",
        paxLabel: "Jumlah peserta",
        pickupLabel: "Titik jemput",
        summaryHeading: "Ringkasan rencana perjalanan",
        recommendedVehicleLabel: "Rekomendasi armada",
        cta: "Kirim Rencana via WhatsApp",
        destinations: {
          bromo: "Gunung Bromo",
          malang: "Malang & Batu",
          ijen: "Kawah Ijen",
          surabaya: "Surabaya & Sidoarjo",
          juanda: "Bandara Juanda",
          other: "Rute Lainnya",
        },
        durations: {
          midnight: "Bromo Midnight",
          oneday: "1 Hari (10-12 jam)",
          "2d1n": "2H1M",
          "3d2n": "3H2M+",
        },
        groupSizes: {
          "1-4": "1-4 orang",
          "5-6": "5-6 orang",
          "7-14": "7-14 orang",
          "15+": "15+ orang",
        },
        pickups: {
          juanda: "Bandara Juanda",
          surabaya: "Surabaya",
          sidoarjo: "Sidoarjo",
          other: "Lokasi Lainnya",
        },
      },
      clarityTitle: "Informasi paket wisata dan pemesanan",
      clarityPoints: [
        "Tarif paket reguler merupakan harga mulai sebagai acuan awal; estimasi final dikonfirmasi sesuai rute, titik jemput, dan jadwal.",
        "Paket Tour Bromo dan Custom Trip bersifat private trip sehingga waktu keberangkatan dan pemberhentian lebih fleksibel.",
        "Penjemputan tersedia untuk area Sidoarjo, Surabaya, dan Bandara Internasional Juanda.",
      ],
      fleetCrossLinkPrompt:
        "Hanya membutuhkan sewa mobil lepas kunci atau dengan sopir tanpa paket wisata?",
      fleetCrossLinkLabel: "Lihat daftar armada",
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
      serviceLinks: {
        carRental: "Lihat daftar armada",
        tour: "Lihat paket wisata",
      },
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
      tours: "Tour Packages",
      toursShort: "Tours",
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
    tours: {
      seo: {
        title: "Mount Bromo & East Java Tour Packages | Lily Global Travel",
        description:
          "Private Mount Bromo tours from Juanda Airport, Sidoarjo, and Surabaya, plus City Tour, Full Day, 2D1N, Hiace Group Tour, and Custom Trip. Book via WhatsApp.",
        keywords: [
          "Mount Bromo tour from Surabaya",
          "Mount Bromo private tour Juanda",
          "East Java tour packages",
          "Surabaya city tour with driver",
          "Hiace group tour Surabaya",
          "custom trip East Java",
          "Lily Global Travel",
        ],
      },
      pageHeading: "Tour packages and Mount Bromo",
      pageSubtitle:
        "Private tours departing from Waru, Sidoarjo, Surabaya, and Juanda Airport. Choose a ready-made package or build your own Custom Trip.",
      bromo: {
        badge: "Featured · Private Trip",
        title: "Mount Bromo Tour Package",
        subtitle:
          "Private Mount Bromo trip with direct pickup from Sidoarjo, Surabaya, or Juanda International Airport.",
        highlights: [
          "Direct pickup from Sidoarjo, Surabaya, or Juanda Airport",
          "Bromo Midnight Sunrise or overnight 2D1N schedule options",
          "Private trip tailored for families, couples, or groups",
          "Comfortable fleet with 4x4 Bromo Jeep coordination",
        ],
        priceLabel: "Pricing",
        priceValue: "By group size & date",
        priceNote:
          "Rates vary by group size, pickup point, and 4x4 Jeep or entrance requirements.",
        cta: "Ask Bromo Package on WhatsApp",
        customLinkLabel: "Or customize in Custom Trip below",
      },
      standardHeading: "Standard tour packages",
      standardSubtitle:
        "Vehicle, driver, and route arranged so you can sit back and enjoy.",
      startFrom: "Starting from",
      perPackage: "/ package",
      maxPassengersPrefix: "Max",
      paxUnit: "pax",
      bookCta: "Ask About Package",
      customTrip: {
        heading: "Build your Custom Trip",
        subtitle:
          "Select destinations, duration, group size, and pickup location to send a structured trip plan directly to Yuly on WhatsApp.",
        destinationLabel: "Destinations (select one or more)",
        durationLabel: "Trip duration",
        paxLabel: "Group size",
        pickupLabel: "Pickup point",
        summaryHeading: "Your trip plan summary",
        recommendedVehicleLabel: "Recommended vehicle",
        cta: "Send Trip Plan on WhatsApp",
        destinations: {
          bromo: "Mount Bromo",
          malang: "Malang & Batu",
          ijen: "Ijen Crater",
          surabaya: "Surabaya & Sidoarjo",
          juanda: "Juanda Airport",
          other: "Other Route",
        },
        durations: {
          midnight: "Bromo Midnight",
          oneday: "1 Day (10-12 hours)",
          "2d1n": "2D1N",
          "3d2n": "3D2N+",
        },
        groupSizes: {
          "1-4": "1-4 pax",
          "5-6": "5-6 pax",
          "7-14": "7-14 pax",
          "15+": "15+ pax",
        },
        pickups: {
          juanda: "Juanda Airport",
          surabaya: "Surabaya",
          sidoarjo: "Sidoarjo",
          other: "Other Location",
        },
      },
      clarityTitle: "Tour package pricing and booking notes",
      clarityPoints: [
        "Displayed package rates are indicative starting prices; final quotes depend on route, pickup point, and travel dates.",
        "Mount Bromo and Custom Trips are operated as private trips with flexible schedules.",
        "Pickup is available across Sidoarjo, Surabaya, and Juanda International Airport.",
      ],
      fleetCrossLinkPrompt:
        "Only need self-drive or chauffeured car rental without a tour package?",
      fleetCrossLinkLabel: "View car fleet",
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
      serviceLinks: {
        carRental: "View car fleet",
        tour: "Explore tour packages",
      },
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
