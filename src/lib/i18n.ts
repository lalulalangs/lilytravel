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
}

export interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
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
    previewNoteMotor: string;
    catalogHeading: string;
    catalogSubtitle: string;
    breadcrumbAria: string;
    serviceToggleAria: string;
    vehicleTypeAria: string;
    categoryFilterAria: string;
    sortLabel: string;
    serviceModes: {
      "self-drive": string;
      "with-driver": string;
    };
    vehicleTypes: {
      car: string;
      motorcycle: string;
    };
    categories: {
      all: string;
      mpv: string;
      ev: string;
      suv: string;
      hatchback: string;
      minibus: string;
      motor: string;
    };
    sortOptions: {
      featured: string;
      "price-asc": string;
      "price-desc": string;
    };
    transmissions: {
      automatic: string;
      manual: string;
      ev: string;
    };
    card: {
      startFrom: string;
      startFromWithDriver: string;
      perDay: string;
      withDriverNote: string;
      priceInquiryLabel: string;
      priceInquiryValue: string;
      electricBadge: string;
      seatsUnit: string;
      helmetsUnit: string;
      bookCta: string;
      bookCtaScooter: string;
      imageAltSuffix: string;
    };
    clarityTitle: string;
    clarityPoints: string[];
    toursCrossLinkPrompt: string;
    toursCrossLinkLabel: string;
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
    regionFilterAria: string;
    regions: {
      all: string;
      "jawa-timur": string;
      "jawa-tengah": string;
      diy: string;
      "jawa-barat": string;
      bali: string;
      ntb: string;
      ntt: string;
    };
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
        "bromo" | "malang" | "ijen" | "yogyakarta" | "bali" | "other",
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
    servicesHeading: string;
    servicesCta: string;
    serviceLinks: {
      carRental: string;
      tour: string;
    };
    services: ServiceItem[];
    faq: {
      heading: string;
      subtitle: string;
      items: FaqItem[];
    };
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
        "Lily Global Travel (CV Lily Global Group) menyediakan sewa mobil harian/mingguan/bulanan, antar-jemput Bandara Juanda, Tour Bromo, dan perjalanan bisnis.",
      keywords: [
        "Lily Global Travel",
        "CV Lily Global Group",
        "rental mobil Sidoarjo",
        "sewa mobil Surabaya",
        "antar jemput Bandara Juanda",
        "paket Tour Bromo",
      ],
    },
    nav: {
      home: "Beranda",
      fleet: "Armada",
      tours: "Paket Wisata",
      toursShort: "Tour",
      services: "Layanan",
      about: "Tentang Kami",
      contact: "Kontak",
      languageLabel: "Bahasa",
    },
    fleet: {
      seo: {
        title: "Daftar Armada & Harga Sewa Mobil | Lily Global Travel",
        description:
          "Lihat pilihan armada mobil Lily Global Travel mulai Rp 350.000/hari. Tersedia Avanza, Brio, Innova Reborn, Zenix Hybrid, Mobil Listrik Denza D9 & BYD M6, hingga Hiace dan Elf.",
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
        "Menampilkan seluruh 20 pilihan mobil (plus 3 motor di tab Motor) yang siap kamu pesan.",
      previewNoteWithDriver:
        "Tersedia layanan dengan sopir untuk seluruh 20 unit mobil. Langsung chat Yuly buat cek jadwal dan tarif.",
      previewNoteMotor:
        "3 pilihan motor matic praktis buat mobilitas harian.",
      catalogHeading: "Pilih armada yang pas buat rencana kamu",
      catalogSubtitle:
        "Mau lepas kunci atau ditemani sopir, semua gampang. Bisa untuk sewa harian, mingguan, bulanan, antar-jemput Bandara Juanda, sampai perjalanan bisnis.",
      breadcrumbAria: "Breadcrumb",
      serviceToggleAria: "Pilih jenis layanan sewa",
      vehicleTypeAria: "Pilih jenis kendaraan",
      categoryFilterAria: "Filter kategori armada",
      sortLabel: "Urutkan harga",
      serviceModes: {
        "self-drive": "Lepas Kunci",
        "with-driver": "Dengan Sopir",
      },
      vehicleTypes: {
        car: "Mobil",
        motorcycle: "Motor",
      },
      categories: {
        all: "Semua",
        mpv: "MPV & Luxury",
        ev: "Mobil Listrik",
        suv: "SUV",
        hatchback: "Hatchback",
        minibus: "Minibus",
        motor: "Motor",
      },
      sortOptions: {
        featured: "Urutan pilihan",
        "price-asc": "Harga terendah",
        "price-desc": "Harga tertinggi",
      },
      transmissions: {
        automatic: "Matic",
        manual: "Manual",
        ev: "Matic (EV)",
      },
      card: {
        startFrom: "Mulai dari",
        startFromWithDriver: "Mulai dari (dengan sopir)",
        perDay: "/ hari",
        withDriverNote: "Dengan sopir",
        priceInquiryLabel: "Harga sewa",
        priceInquiryValue: "Tanya via WhatsApp",
        electricBadge: "Mobil Listrik",
        seatsUnit: "kursi",
        helmetsUnit: "helm",
        bookCta: "Tanya unit ini",
        bookCtaScooter: "Tanya unit ini",
        imageAltSuffix: "Sewa mobil Sidoarjo di Lily Global Travel",
      },
      clarityTitle: "Info tarif dan cara pesan",
      clarityPoints: [
        "Tarif yang tampil adalah harga mulai per hari biar kamu gampang bandingin bujet.",
        "Unit luxury & minibus (Denza D9, Toyota Alphard Hybrid, Toyota Hiace, Isuzu Elf) tersedia khusus dengan sopir. Untuk layanan dengan sopir unit lain, sewa mingguan, bulanan, jemput Bandara Juanda, atau Tour Bromo, langsung ngobrol lewat WhatsApp.",
        "Tersedia juga pilihan mobil listrik (Denza D9 & BYD M6) dan minibus rombongan (Toyota Hiace & Isuzu Elf) sesuai jadwal kamu.",
      ],
      toursCrossLinkPrompt: "Sekalian cari paket wisata Bromo atau kota lainnya?",
      toursCrossLinkLabel: "Lihat paket wisata",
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
        title: "Paket Wisata & Tour Bromo Jawa Timur | Lily Global Travel",
        description:
          "Paket wisata private ke Bromo, Malang, Ijen, Yogyakarta, Bandung, Bali, Lombok, dan Labuan Bajo. Berangkat dari Surabaya, Sidoarjo, atau Bandara Juanda.",
        keywords: [
          "paket Tour Bromo",
          "paket wisata Bromo dari Surabaya",
          "paket wisata Malang Batu",
          "paket wisata Kawah Ijen",
          "paket wisata Yogyakarta Bali",
          "custom trip Jawa Timur",
          "Lily Global Travel",
        ],
      },
      pageHeading: "Jalan-jalan ke Bromo dan destinasi favorit tanpa ribet",
      pageSubtitle:
        "Berangkat nyaman dari Surabaya atau Bandara Juanda. Pilih destinasi wisata populer atau atur sendiri rute Custom Trip kamu.",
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
      standardHeading: "Pilih destinasi wisata favorit kamu",
      standardSubtitle:
        "Tersedia 16 destinasi populer di Jawa Timur, Jawa Tengah, DI Yogyakarta, Jawa Barat, Bali, NTB, dan NTT.",
      regionFilterAria: "Filter provinsi destinasi",
      regions: {
        all: "Semua",
        "jawa-timur": "Jawa Timur",
        "jawa-tengah": "Jawa Tengah",
        diy: "DI Yogyakarta",
        "jawa-barat": "Jawa Barat",
        bali: "Bali",
        ntb: "Nusa Tenggara Barat",
        ntt: "Nusa Tenggara Timur",
      },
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
          bromo: "Bromo",
          malang: "Malang",
          ijen: "Ijen",
          yogyakarta: "Jogjakarta",
          bali: "Bali",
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
        "Tarif setiap destinasi menyesuaikan jumlah peserta, durasi perjalanan, pilihan armada, serta kebutuhan seperti Jeep 4x4 Bromo atau tiket masuk.",
        "Paket Tour Bromo, destinasi pilihan, dan Custom Trip berjalan secara private sehingga jam berangkat dan titik mampirnya lebih fleksibel.",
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
        },
        {
          id: "airport",
          title: "Antar-Jemput Bandara",
          tag: "Bandara Juanda",
          description:
            "Jemput dan antar tepat waktu termasuk rute Bandara Juanda biar perjalananmu bebas terburu-buru.",
        },
        {
          id: "tour",
          title: "Paket Tour & Wisata",
          tag: "Tour Bromo",
          description:
            "Liburan seru bareng keluarga atau rombongan, termasuk paket Tour Bromo yang praktis.",
        },
        {
          id: "business",
          title: "Meeting & Business Trip",
          tag: "Korporasi",
          description:
            "Armada nyaman dan terjadwal rapi buat agenda meeting maupun perjalanan dinas kamu.",
        },
      ],
      faq: {
        heading: "Pertanyaan seputar sewa lepas kunci",
        subtitle:
          "Ketentuan singkat yang perlu kamu siapkan sebelum ambil unit lepas kunci di Lily Global Travel.",
        items: [
          {
            id: 1,
            category: "Persyaratan Umum",
            question: "Apa saja persyaratan untuk sewa mobil lepas kunci?",
            answer:
              "Untuk sewa lepas kunci, penyewa wajib memenuhi persyaratan berikut: berdomisili di Surabaya atau Sidoarjo, menjaminkan motor beserta STNK asli (tahun 2020 ke atas), menyerahkan KTP asli penyewa, KK asli penyewa, bersedia dilakukan survei tempat tinggal, melampirkan KTM asli penyewa (khusus mahasiswa), serta membayar uang deposit.",
          },
          {
            id: 2,
            category: "Domisili",
            question:
              "Apakah penyewa dari luar kota bisa menyewa lepas kunci?",
            answer:
              "Layanan sewa lepas kunci khusus diperuntukkan bagi penyewa yang berdomisili di area Surabaya atau Sidoarjo.",
          },
          {
            id: 3,
            category: "Jaminan Kendaraan",
            question:
              "Apa saja syarat jaminan motor untuk sewa lepas kunci?",
            answer:
              "Penyewa wajib menyertakan unit motor beserta STNK asli dengan tahun pembuatan minimal 2020 ke atas (2020 Up).",
          },
          {
            id: 4,
            category: "Dokumen Identitas",
            question: "Dokumen identitas apa saja yang harus disiapkan?",
            answer:
              "Penyewa wajib menyerahkan KTP asli dan Kartu Keluarga (KK) asli penyewa. Khusus bagi mahasiswa, wajib menambahkan Kartu Tanda Mahasiswa (KTM) asli.",
          },
          {
            id: 5,
            category: "Prosedur Verifikasi & Biaya",
            question: "Apakah ada proses survei dan uang deposit?",
            answer:
              "Ya, penyewa wajib bersedia menjalani proses survei tempat tinggal dan menyerahkan uang deposit sesuai ketentuan.",
          },
        ],
      },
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
        "Lily Global Travel (CV Lily Global Group) offers daily/weekly/monthly car rental, Juanda Airport transfers, Mount Bromo tours, and business travel.",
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
      about: "About Us",
      contact: "Contact",
      languageLabel: "Language",
    },
    fleet: {
      seo: {
        title: "Car Fleet & Daily Rental Rates | Lily Global Travel",
        description:
          "Browse Lily Global Travel fleet starting from Rp 350.000/day. Avanza, Brio, Innova Reborn, Zenix Hybrid, Electric EVs (Denza D9 & BYD M6), Hiace, and Elf.",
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
        "Showing all 20 cars (plus 3 motorbikes in the Scooter tab) ready to book.",
      previewNoteWithDriver:
        "With-driver service is available across all 20 cars. Chat with Yuly for dates and custom quotes.",
      previewNoteMotor:
        "3 practical scooter options ready for daily city rides.",
      catalogHeading: "Find the right car for your trip",
      catalogSubtitle:
        "Self-drive or with a driver, it's up to you. Available for daily, weekly, or monthly rentals, Juanda Airport transfers, and business trips.",
      breadcrumbAria: "Breadcrumb",
      serviceToggleAria: "Select rental service mode",
      vehicleTypeAria: "Select vehicle type",
      categoryFilterAria: "Filter by vehicle category",
      sortLabel: "Sort by price",
      serviceModes: {
        "self-drive": "Self-Drive",
        "with-driver": "With Driver",
      },
      vehicleTypes: {
        car: "Car",
        motorcycle: "Scooter",
      },
      categories: {
        all: "All",
        mpv: "MPV & Luxury",
        ev: "Electric EV",
        suv: "SUV",
        hatchback: "Hatchback",
        minibus: "Minibus",
        motor: "Scooter",
      },
      sortOptions: {
        featured: "Featured order",
        "price-asc": "Lowest price",
        "price-desc": "Highest price",
      },
      transmissions: {
        automatic: "Automatic",
        manual: "Manual",
        ev: "Automatic (EV)",
      },
      card: {
        startFrom: "Starting from",
        startFromWithDriver: "Starting from (with driver)",
        perDay: "/ day",
        withDriverNote: "With driver",
        priceInquiryLabel: "Rental rate",
        priceInquiryValue: "Ask via WhatsApp",
        electricBadge: "Electric EV",
        seatsUnit: "seats",
        helmetsUnit: "helmets",
        bookCta: "Ask about this car",
        bookCtaScooter: "Ask about this scooter",
        imageAltSuffix: "Car rental in Sidoarjo by Lily Global Travel",
      },
      clarityTitle: "Rates and how booking works",
      clarityPoints: [
        "Displayed rates are daily starting prices so you can compare your budget right away.",
        "Luxury & minibus units (Denza D9, Toyota Alphard Hybrid, Toyota Hiace, Isuzu Elf) are available with driver only. For with-driver quotes on other cars, weekly/monthly rentals, Juanda Airport pickup, or Mount Bromo tours, chat with us on WhatsApp.",
        "Electric vehicles (Denza D9 & BYD M6) and group minibuses (Toyota Hiace & Isuzu Elf) are also available to arrange for your schedule.",
      ],
      toursCrossLinkPrompt:
        "Also looking for Mount Bromo or regional tour packages?",
      toursCrossLinkLabel: "Explore tour packages",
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
        title: "Mount Bromo & Indonesia Tour Packages | Lily Global Travel",
        description:
          "Private tours to Mount Bromo, Malang, Ijen, Yogyakarta, Bandung, Bali, Lombok, and Labuan Bajo with pickup from Surabaya, Sidoarjo, or Juanda Airport.",
        keywords: [
          "Mount Bromo tour from Surabaya",
          "Mount Bromo private tour Juanda",
          "East Java tour packages",
          "Yogyakarta Bali tour package",
          "Ijen Crater tour",
          "custom trip East Java",
          "Lily Global Travel",
        ],
      },
      pageHeading: "Explore Mount Bromo and top destinations with ease",
      pageSubtitle:
        "Smooth private pickups from Surabaya or Juanda Airport. Pick your destination or build your own Custom Trip.",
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
      standardHeading: "Pick your next destination",
      standardSubtitle:
        "16 popular destinations across East Java, Central Java, DI Yogyakarta, West Java, Bali, West Nusa Tenggara, and East Nusa Tenggara.",
      regionFilterAria: "Filter destinations by province",
      regions: {
        all: "All",
        "jawa-timur": "East Java",
        "jawa-tengah": "Central Java",
        diy: "DI Yogyakarta",
        "jawa-barat": "West Java",
        bali: "Bali",
        ntb: "West Nusa Tenggara",
        ntt: "East Nusa Tenggara",
      },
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
          bromo: "Bromo",
          malang: "Malang",
          ijen: "Ijen",
          yogyakarta: "Jogjakarta",
          bali: "Bali",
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
        "Tour rates depend on your group size, duration, vehicle choice, and extras such as 4x4 Bromo Jeep or entrance tickets.",
        "Mount Bromo, regional tours, and Custom Trips run privately, giving your group flexible departure times and stops.",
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
        },
        {
          id: "airport",
          title: "Airport Transfer",
          tag: "Juanda Route",
          description:
            "On-time airport pickups and drop-offs including Juanda Airport so you never have to rush.",
        },
        {
          id: "tour",
          title: "Tour & Travel Packages",
          tag: "Bromo Tour",
          description:
            "Easy, well-paced trips for families and groups, including Mount Bromo tours.",
        },
        {
          id: "business",
          title: "Meeting & Business Trip",
          tag: "Corporate",
          description:
            "Comfortable, punctual rides tailored for meetings and corporate travel.",
        },
      ],
      faq: {
        heading: "Self-drive rental FAQ",
        subtitle:
          "Quick requirements to prepare before picking up a self-drive car at Lily Global Travel.",
        items: [
          {
            id: 1,
            category: "General Requirements",
            question: "What are the requirements for self-drive car rental?",
            answer:
              "For self-drive rental, renters must meet these requirements: reside in Surabaya or Sidoarjo, leave a motorcycle along with its original STNK (2020 model year or newer) as collateral, provide the renter's original ID card (KTP) and Family Card (KK), agree to a home address survey, attach an original Student ID (KTM, for students only), and pay a security deposit.",
          },
          {
            id: 2,
            category: "Domicile",
            question: "Can out-of-town renters book a self-drive car?",
            answer:
              "Self-drive rental service is exclusively available for renters domiciled in the Surabaya or Sidoarjo area.",
          },
          {
            id: 3,
            category: "Vehicle Collateral",
            question:
              "What are the motorcycle collateral requirements for self-drive?",
            answer:
              "Renters must provide a motorcycle unit along with its original STNK with a manufacture year of 2020 or newer (2020 Up).",
          },
          {
            id: 4,
            category: "Identity Documents",
            question: "Which identity documents need to be prepared?",
            answer:
              "Renters must submit their original KTP and original Family Card (KK). Students are also required to provide an original Student ID card (KTM).",
          },
          {
            id: 5,
            category: "Verification & Deposit",
            question: "Is there a survey process and security deposit?",
            answer:
              "Yes, renters must agree to a residence verification survey and pay a security deposit according to our terms.",
          },
        ],
      },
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
