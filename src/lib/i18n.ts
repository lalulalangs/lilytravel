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
      previewHeading: "Pilih mobil yang pas buat kamu",
      previewSubtitle:
        "Unitnya terawat dan siap dipakai jalan, mau lepas kunci atau pakai sopir tinggal pilih.",
      seeAllCta: "Lihat semua armada",
      previewNoteSelfDrive:
        "Ini 4 pilihan terfavorit dari total 9 mobil lepas kunci yang siap kamu pakai.",
      previewNoteWithDriver:
        "Ini 4 paket populer dengan sopir. Mau pakai Fortuner, Camry, atau Lexus dengan sopir juga? Langsung tanya aja.",
      catalogHeading: "Pilih armada yang pas buat rencana kamu",
      catalogSubtitle:
        "Mau lepas kunci atau ditemani sopir, semua gampang. Bisa untuk sewa harian, mingguan, bulanan, antar-jemput Bandara Juanda, sampai perjalanan bisnis.",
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
        bookCta: "Tanya unit ini",
        imageAltSuffix: "Sewa mobil Sidoarjo di Lily Global Travel",
      },
      clarityTitle: "Info tarif dan cara pesan",
      clarityPoints: [
        "Tarif yang tampil adalah harga mulai per hari biar kamu gampang bandingin bujet.",
        "Butuh sewa mingguan, bulanan, jemput Bandara Juanda, Tour Bromo, atau perjalanan dinas? Langsung ngobrol aja lewat WhatsApp.",
        "Unit lain seperti Toyota Fortuner, Camry, Lexus NX - 300, Terios, dan Toyota Yaris juga bisa diatur pakai sopir sesuai jadwal kamu.",
      ],
      inquiryTitle:
        "Butuh sewa mingguan, jemput di Bandara Juanda, atau paket Tour Bromo?",
      inquirySubtitle:
        "Langsung chat Yuly buat cek unit yang ready dan dapetin estimasi harga sesuai rute kamu.",
      inquiryCta: "Chat Yuly sekarang",
      inquiryWhatsappText:
        "Halo Kak Yuly (Lily Global Travel), aku mau tanya ketersediaan unit mobil dan info tarif sewanya.",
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
      pageHeading: "Jalan-jalan ke Bromo dan Jawa Timur tanpa ribet",
      pageSubtitle:
        "Berangkat nyaman dari Waru, Sidoarjo, Surabaya, atau Bandara Juanda. Pilih paket yang sudah siap atau atur sendiri rute Custom Trip kamu.",
      bromo: {
        title: "Paket Tour Bromo",
        subtitle:
          "Private trip ke Gunung Bromo yang praktis dengan jemputan langsung dari Sidoarjo, Surabaya, atau Bandara Juanda.",
        highlights: [
          "Bisa dijemput langsung di Sidoarjo, Surabaya, atau Bandara Juanda",
          "Pilih jadwal Bromo Midnight Sunrise atau santai menginap 2H1M",
          "Private trip nyaman buat keluarga, pasangan, maupun rombongan",
          "Armada terawat dan kami bantu koordinasi Jeep 4x4 Bromo",
        ],
        priceLabel: "Estimasi tarif",
        priceValue: "Menyesuaikan peserta & jadwal",
        priceNote:
          "Biayanya mengikuti jumlah peserta, titik jemput, serta kebutuhan Jeep 4x4 dan tiket masuk.",
        cta: "Tanya Paket Bromo",
        customLinkLabel: "Atau atur jadwal di Custom Trip",
      },
      standardHeading: "Paket wisata praktis, tinggal duduk santai",
      standardSubtitle:
        "Unit, sopir, dan rute sudah beres kami siapkan. Kamu tinggal nikmati perjalanannya.",
      startFrom: "Mulai dari",
      perPackage: "/ paket",
      maxPassengersPrefix: "Maks.",
      paxUnit: "orang",
      bookCta: "Tanya paket ini",
      customTrip: {
        heading: "Susun Custom Trip kamu sendiri",
        subtitle:
          "Pilih destinasi, durasi, jumlah peserta, dan titik jemput. Rencana trip kamu langsung terformat rapi untuk dikirim ke WhatsApp Yuly.",
        destinationLabel: "Mau ke mana aja? (boleh pilih lebih dari satu)",
        durationLabel: "Berapa lama?",
        paxLabel: "Berangkat berapa orang?",
        pickupLabel: "Dijemput di mana?",
        summaryHeading: "Ringkasan rencana trip kamu",
        recommendedVehicleLabel: "Rekomendasi armada",
        cta: "Kirim ke WhatsApp Yuly",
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
      clarityTitle: "Info paket wisata dan cara pesan",
      clarityPoints: [
        "Tarif paket reguler adalah harga mulai sebagai patokan awal. Estimasi finalnya disesuaikan lagi dengan rute, titik jemput, dan tanggal berangkat.",
        "Paket Tour Bromo dan Custom Trip berjalan secara private, jadi jam berangkat dan titik mampirnya lebih fleksibel buat rombongan kamu.",
        "Penjemputan siap untuk area Sidoarjo, Surabaya, dan Bandara Internasional Juanda.",
      ],
      fleetCrossLinkPrompt:
        "Cuma butuh sewa mobil lepas kunci atau dengan sopir tanpa paket wisata?",
      fleetCrossLinkLabel: "Lihat daftar armada",
    },
    home: {
      logoAlt: "Logo Lily Global Travel",
      heroLine1: "Mau ke mana aja,",
      heroLine2: "kami siap temani",
      heroSubtitle:
        "Rental mobil, antar-jemput Bandara Juanda, dan paket wisata.",
      heroCta: "Pesan via WhatsApp",
      heroVisualPlaceholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      servicesHeading: "Layanan untuk setiap kebutuhan kamu",
      servicesCta: "Chat Yuly",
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
            "Sewa harian, mingguan, sampai bulanan. Mau lepas kunci atau pakai sopir, tinggal pilih.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "airport",
          title: "Antar-Jemput Bandara",
          tag: "Bandara Juanda",
          description:
            "Jemput dan antar tepat waktu termasuk rute Bandara Juanda biar perjalananmu bebas terburu-buru.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "tour",
          title: "Paket Tour & Wisata",
          tag: "Tour Bromo",
          description:
            "Liburan seru bareng keluarga atau rombongan, termasuk paket Tour Bromo yang praktis.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "business",
          title: "Meeting & Business Trip",
          tag: "Korporasi",
          description:
            "Armada nyaman dan terjadwal rapi buat agenda meeting maupun perjalanan dinas kamu.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
      ],
      aboutStatement:
        "Lily Global Travel di bawah naungan CV Lily Global Group melayani jasa rental mobil, antar-jemput Bandara Juanda, serta paket wisata dan perjalanan bisnis.",
      aboutCta: "Chat Yuly di WhatsApp",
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
      title: "Yah, halamannya nggak ketemu",
      description:
        "Halaman yang kamu cari belum tersedia atau sudah dipindahkan.",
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
      previewHeading: "Pick the car that fits your trip",
      previewSubtitle:
        "Well-maintained rides ready to go, whether you drive yourself or go with our driver.",
      seeAllCta: "View full fleet",
      previewNoteSelfDrive:
        "Showing 4 popular picks from 9 self-drive cars ready to book.",
      previewNoteWithDriver:
        "Showing 4 popular with-driver options. Want a Fortuner, Camry, or Lexus with a driver? Just ask us.",
      catalogHeading: "Find the right car for your trip",
      catalogSubtitle:
        "Self-drive or with a driver, it's up to you. Available for daily, weekly, or monthly rentals, Juanda Airport transfers, and business trips.",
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
        bookCta: "Ask about this car",
        imageAltSuffix: "Car rental in Sidoarjo by Lily Global Travel",
      },
      clarityTitle: "Rates and how booking works",
      clarityPoints: [
        "Displayed rates are daily starting prices so you can compare your budget right away.",
        "Need weekly or monthly rentals, Juanda Airport pickup, a Mount Bromo tour, or business travel? Just chat with us on WhatsApp.",
        "Other models like Toyota Fortuner, Camry, Lexus NX - 300, Terios, and Toyota Yaris can also be arranged with a driver on request.",
      ],
      inquiryTitle:
        "Need weekly rates, Juanda Airport pickup, or a Mount Bromo tour?",
      inquirySubtitle:
        "Chat with Yuly on WhatsApp to check live availability and get a quick quote for your route.",
      inquiryCta: "Chat with Yuly now",
      inquiryWhatsappText:
        "Hi Yuly (Lily Global Travel), I'd love to check car availability and rental rates.",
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
      pageHeading: "Explore Mount Bromo and East Java with ease",
      pageSubtitle:
        "Smooth private pickups from Waru, Sidoarjo, Surabaya, or Juanda Airport. Pick a ready-made package or build your own Custom Trip.",
      bromo: {
        title: "Mount Bromo Tour Package",
        subtitle:
          "An easy private trip to Mount Bromo with direct pickup from Sidoarjo, Surabaya, or Juanda International Airport.",
        highlights: [
          "Direct pickup from Sidoarjo, Surabaya, or Juanda Airport",
          "Choose Bromo Midnight Sunrise or a relaxed 2D1N stay",
          "Private trip tailored for families, couples, or groups",
          "Well-kept fleet with 4x4 Bromo Jeep coordination",
        ],
        priceLabel: "Pricing",
        priceValue: "Tailored to your group & date",
        priceNote:
          "Final rates depend on your group size, pickup point, and 4x4 Jeep or entrance needs.",
        cta: "Ask Bromo Package",
        customLinkLabel: "Or customize in Custom Trip below",
      },
      standardHeading: "Ready-made tours, just sit back and enjoy",
      standardSubtitle:
        "Car, driver, and route are sorted for you so you can focus on the trip.",
      startFrom: "Starting from",
      perPackage: "/ package",
      maxPassengersPrefix: "Max",
      paxUnit: "pax",
      bookCta: "Ask about this tour",
      customTrip: {
        heading: "Build your own Custom Trip",
        subtitle:
          "Pick your destinations, duration, group size, and pickup spot. We'll format your trip plan for a quick WhatsApp chat with Yuly.",
        destinationLabel: "Where would you like to go? (pick one or more)",
        durationLabel: "How long?",
        paxLabel: "Group size",
        pickupLabel: "Pickup point",
        summaryHeading: "Your trip plan summary",
        recommendedVehicleLabel: "Recommended car",
        cta: "Send to Yuly on WhatsApp",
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
      clarityTitle: "Tour pricing and booking notes",
      clarityPoints: [
        "Standard tour rates are starting prices to guide your budget; final quotes follow your route, pickup point, and travel dates.",
        "Mount Bromo and Custom Trips run privately, giving your group flexible departure times and stops.",
        "Pickup is available across Sidoarjo, Surabaya, and Juanda International Airport.",
      ],
      fleetCrossLinkPrompt:
        "Only looking for self-drive or chauffeured car rental without a tour package?",
      fleetCrossLinkLabel: "View car fleet",
    },
    home: {
      logoAlt: "Lily Global Travel Logo",
      heroLine1: "Wherever you're headed,",
      heroLine2: "we've got your ride",
      heroSubtitle:
        "Car rental, Juanda Airport transfers, and tour packages.",
      heroCta: "Chat on WhatsApp",
      heroVisualPlaceholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      servicesHeading: "Services built for every trip",
      servicesCta: "Chat with Yuly",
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
            "Rent by the day, week, or month, with a driver or self-drive, whatever fits your plan.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "airport",
          title: "Airport Transfer",
          tag: "Juanda Route",
          description:
            "On-time airport pickups and drop-offs including Juanda Airport so you never have to rush.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "tour",
          title: "Tour & Travel Packages",
          tag: "Bromo Tour",
          description:
            "Easy, well-paced trips for families and groups, including Mount Bromo tours.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
        {
          id: "business",
          title: "Meeting & Business Trip",
          tag: "Corporate",
          description:
            "Comfortable, punctual rides tailored for meetings and corporate travel.",
          placeholder:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
        },
      ],
      aboutStatement:
        "Lily Global Travel under CV Lily Global Group provides car rental, Juanda Airport transfers, as well as tour packages and business travel.",
      aboutCta: "Chat on WhatsApp",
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
      title: "Oops, we couldn't find that page",
      description:
        "The page you're looking for isn't here or may have been moved.",
      backId: "Beranda (ID)",
      backEn: "Home (EN)",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
