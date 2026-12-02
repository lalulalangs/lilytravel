import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export const RENTAL_SPOKE_SLUGS = [
  "sewa-mobil-surabaya",
  "sewa-mobil-jawa-timur",
  "sewa-mobil-malang",
  "rental-mobil-tanpa-supir",
] as const;

export const TOUR_SPOKE_SLUGS = [
  "bromo",
  "ijen",
  "bali",
  "karimunjawa",
  "jogja",
  "bandung",
  "dieng",
] as const;

export type RentalSpokeSlug = (typeof RENTAL_SPOKE_SLUGS)[number];
export type TourSpokeSlug = (typeof TOUR_SPOKE_SLUGS)[number];

export interface SpokeFaq {
  question: string;
  answer: string;
}

export interface SpokeLinkRef {
  href: string;
  label: Record<Locale, string>;
}

export interface SpokePageData {
  slug: string;
  kind: "rental" | "tour";
  imagePath: string;
  imageAlt: Record<Locale, string>;
  placeName: string;
  seo: Record<
    Locale,
    {
      title: string;
      description: string;
      keywords: string[];
    }
  >;
  h1: Record<Locale, string>;
  intro: Record<Locale, string>;
  highlightsTitle: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  logisticsTitle: Record<Locale, string>;
  logistics: Record<Locale, string>;
  recommendedVehicleIds: string[];
  showSelfDriveRates?: boolean;
  faqs: Record<Locale, SpokeFaq[]>;
  relatedLinks: SpokeLinkRef[];
  whatsappMessage: Record<Locale, string>;
}

export const RENTAL_SPOKE_PAGES: Record<RentalSpokeSlug, SpokePageData> = {
  "sewa-mobil-surabaya": {
    slug: "sewa-mobil-surabaya",
    kind: "rental",
    imagePath: "/images/fleet/Avanza-FWD-Matic.webp",
    imageAlt: {
      id: "Sewa mobil Surabaya Avanza FWD Matic di Lily Global Travel",
      en: "Surabaya car rental Avanza FWD Automatic at Lily Global Travel",
    },
    placeName: "Surabaya, Jawa Timur",
    seo: {
      id: {
        title: "Sewa & Rental Mobil Surabaya Terpercaya | Lily Global Travel",
        description:
          "Sewa dan rental mobil Surabaya mulai Rp 350.000/hari. Tersedia lepas kunci, dengan sopir, dan antar-jemput Bandara Juanda dengan unit terawat.",
        keywords: [
          "sewa mobil surabaya",
          "rental mobil surabaya",
          "sewa mobil surabaya lepas kunci",
          "rental mobil bandara juanda",
        ],
      },
      en: {
        title: "Surabaya Car Rental Daily & With Driver | Lily Global Travel",
        description:
          "Trusted Surabaya car rental starting from IDR 350,000/day. Self-drive, chauffeur service, and Juanda Airport pickup with well-kept vehicles.",
        keywords: [
          "surabaya car rental",
          "rent a car surabaya",
          "juanda airport car rental",
        ],
      },
    },
    h1: {
      id: "Sewa dan Rental Mobil Surabaya Harian, Mingguan & Bulanan",
      en: "Surabaya Car Rental for Daily, Weekly & Business Trips",
    },
    intro: {
      id: "Lily Global Travel melayani sewa dan rental mobil Surabaya untuk kebutuhan keluarga, perjalanan dinas, maupun antar-jemput Bandara Juanda. Unit kami terawat bersih dan siap jalan mulai Rp 350.000 per hari.",
      en: "Lily Global Travel provides Surabaya car rental for family trips, corporate agendas, and Juanda Airport transfers. Clean, well-maintained units start from IDR 350,000 per day.",
    },
    highlightsTitle: {
      id: "Keunggulan sewa mobil Surabaya di Lily Global Travel",
      en: "Why rent a car in Surabaya with Lily Global Travel",
    },
    highlights: {
      id: [
        "Penjemputan cepat di area Kota Surabaya, Sidoarjo, dan Terminal 1 atau 2 Bandara Juanda.",
        "Pilihan armada lengkap mulai Brio, Avanza, Xpander, Innova Reborn, Zenix Hybrid, hingga Denza D9 dan BYD M6.",
        "Fleksibel untuk sewa harian, mingguan, bulanan korporasi, lepas kunci, maupun dengan sopir berpengalaman.",
        "Reservasi langsung via WhatsApp bersama tim Yuly dengan informasi tarif transparan sejak awal.",
      ],
      en: [
        "Prompt pickup across Surabaya city, Sidoarjo, and Juanda Airport Terminals 1 & 2.",
        "Diverse fleet from Brio, Avanza, Xpander, Innova Reborn, and Zenix Hybrid to Denza D9 & BYD M6 EVs.",
        "Flexible daily, weekly, and monthly rentals with self-drive or experienced local drivers.",
        "Direct WhatsApp reservation with Yuly and clear upfront rate quotes.",
      ],
    },
    logisticsTitle: {
      id: "Area layanan Surabaya & titik jemput",
      en: "Surabaya coverage & pickup points",
    },
    logistics: {
      id: "Garasi kami berada di Waru, Sidoarjo (dekat perbatasan Surabaya Selatan dan Bandara Juanda), sehingga pengantaran unit ke pusat kota Surabaya, Stasiun Gubeng, Stasiun Pasar Turi, maupun hotel di Surabaya Barat dan Timur berlangsung cepat.",
      en: "Our hub in Waru, Sidoarjo sits right next to South Surabaya and Juanda Airport, enabling fast delivery to central Surabaya, Gubeng and Pasar Turi train stations, and major hotels.",
    },
    recommendedVehicleIds: [
      "avanza-fwd-matic",
      "brio",
      "innova-reborn",
      "zenix-g-hybrid",
    ],
    showSelfDriveRates: true,
    faqs: {
      id: [
        {
          question: "Berapa harga sewa mobil Surabaya paling terjangkau?",
          answer:
            "Tarif sewa mobil Surabaya di Lily Global Travel mulai Rp 350.000 per hari untuk unit seperti Brio, Grand Avanza New Matic, Xenia Matic, Mobilio Matic, dan Ertiga MT.",
        },
        {
          question: "Apakah bisa antar-jemput langsung di Bandara Juanda?",
          answer:
            "Bisa. Kami melayani antar-jemput Bandara Internasional Juanda menuju seluruh area Surabaya, Sidoarjo, maupun lanjut ke luar kota.",
        },
        {
          question: "Apakah tersedia sewa mobil Surabaya dengan sopir?",
          answer:
            "Ya, seluruh 20 unit mobil kami tersedia dengan layanan sopir profesional yang menguasai rute Surabaya, Jawa Timur, hingga luar provinsi.",
        },
      ],
      en: [
        {
          question: "What is the starting daily rate for Surabaya car rental?",
          answer:
            "Daily self-drive rates start from IDR 350,000 per day for units such as Honda Brio, Grand Avanza New Matic, Xenia Matic, Mobilio Matic, and Ertiga MT.",
        },
        {
          question: "Do you offer direct Juanda Airport pickup?",
          answer:
            "Yes, we provide scheduled pickups and drop-offs at Juanda International Airport to anywhere in Surabaya, Sidoarjo, or intercity routes.",
        },
        {
          question: "Can I book a Surabaya car rental with a driver?",
          answer:
            "Yes, all 20 car units are available with experienced drivers who know Surabaya and East Java routes.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/layanan/rental-mobil-tanpa-supir",
        label: {
          id: "Syarat Rental Mobil Tanpa Supir",
          en: "Self-Drive Rental Requirements",
        },
      },
      {
        href: "/layanan/sewa-mobil-jawa-timur",
        label: {
          id: "Sewa Mobil Jawa Timur",
          en: "East Java Car Charter",
        },
      },
      {
        href: "/layanan/sewa-mobil-malang",
        label: {
          id: "Sewa Mobil Malang & Batu",
          en: "Malang & Batu Car Rental",
        },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya sewa mobil Surabaya dan jadwal unit yang ready.",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about Surabaya car rental availability and rates.",
    },
  },
  "sewa-mobil-jawa-timur": {
    slug: "sewa-mobil-jawa-timur",
    kind: "rental",
    imagePath: "/images/fleet/Toyota-Kijang-Innova-Reborn.webp",
    imageAlt: {
      id: "Sewa mobil Jawa Timur Innova Reborn Lily Global Travel",
      en: "East Java car rental Innova Reborn at Lily Global Travel",
    },
    placeName: "Jawa Timur",
    seo: {
      id: {
        title: "Sewa & Rental Mobil Jawa Timur Rute Lengkap | Lily Global Travel",
        description:
          "Sewa dan rental mobil Jawa Timur untuk perjalanan antarkota, dinas, keluarga, dan rombongan. Tersedia MPV, SUV, Hiace, dan Elf dari Surabaya/Sidoarjo.",
        keywords: [
          "sewa mobil jawa timur",
          "rental mobil jawa timur",
          "sewa hiace jawa timur",
          "charter mobil jawa timur",
        ],
      },
      en: {
        title: "East Java Car Rental & Intercity Charter | Lily Global Travel",
        description:
          "East Java car rental and intercity charter for families, business travel, and groups. MPVs, SUVs, Hiace, and Elf from Surabaya and Juanda Airport.",
        keywords: [
          "east java car rental",
          "east java charter car",
          "surabaya to malang banyuwangi car",
        ],
      },
    },
    h1: {
      id: "Sewa dan Rental Mobil Jawa Timur untuk Rute Antarkota & Wisata",
      en: "East Java Car Rental for Intercity Business & Private Tours",
    },
    intro: {
      id: "Butuh perjalanan antarkota yang nyaman di seluruh Jawa Timur? Lily Global Travel menyediakan sewa mobil Jawa Timur dengan pilihan city car, MPV nyaman, mobil listrik, hingga Toyota Hiace dan Isuzu Elf untuk rombongan.",
      en: "Planning intercity travel across East Java? Lily Global Travel provides comfortable MPVs, SUVs, electric vehicles, and Toyota Hiace or Isuzu Elf minibuses tailored for multi-city routes.",
    },
    highlightsTitle: {
      id: "Rute populer sewa mobil Jawa Timur",
      en: "Popular East Java rental routes",
    },
    highlights: {
      id: [
        "Rute bisnis dan keluarga: Surabaya, Sidoarjo, Malang, Batu, Kediri, Blitar, hingga Madura via Suramadu.",
        "Rute alam ujung timur: Probolinggo (Bromo), Bondowoso, dan Banyuwangi (Kawah Ijen).",
        "Tersedia unit kapasitas besar Toyota Hiace (15 kursi) dan Isuzu Elf (19 kursi) untuk rombongan kantor atau keluarga.",
        "Pilihan mobil hybrid dan listrik (Zenix Hybrid, Denza D9, BYD M6) untuk perjalanan jauh yang lebih senyap dan hemat.",
      ],
      en: [
        "Business and family corridors: Surabaya, Sidoarjo, Malang, Batu, Kediri, Blitar, and Madura via Suramadu.",
        "Scenic eastern routes: Probolinggo (Mount Bromo), Bondowoso, and Banyuwangi (Ijen Crater).",
        "Group minibuses available: Toyota Hiace (15 seats) and Isuzu Elf (19 seats).",
        "Hybrid and EV lineup (Zenix Hybrid, Denza D9, BYD M6) for quiet long-distance comfort.",
      ],
    },
    logisticsTitle: {
      id: "Fleksibilitas perjalanan antarkota Jawa Timur",
      en: "Intercity charter flexibility",
    },
    logistics: {
      id: "Kamu bisa memesan sewa harian, multi-hari, maupun paket lengkap dengan sopir berpengalaman rute tol Trans-Jawa dan jalur pegunungan. Penjemputan dimulai dari Bandara Juanda, Surabaya, Sidoarjo, atau titik sesuai kesepakatan.",
      en: "Book daily, multi-day, or driver-included charters experienced on Trans-Java toll roads and highland routes, with pickup from Juanda Airport, Surabaya, or Sidoarjo.",
    },
    recommendedVehicleIds: [
      "innova-reborn",
      "zenix-g-hybrid",
      "toyota-hiace",
      "isuzu-elf",
    ],
    faqs: {
      id: [
        {
          question: "Mobil apa yang paling nyaman untuk perjalanan jauh di Jawa Timur?",
          answer:
            "Untuk keluarga 5-7 orang, Innova Reborn dan Zenix Hybrid sangat nyaman untuk rute panjang. Untuk rombongan 10-19 orang, tersedia Toyota Hiace dan Isuzu Elf.",
        },
        {
          question: "Apakah bisa sewa mobil Jawa Timur sekaligus ke Bromo atau Ijen?",
          answer:
            "Bisa. Kami melayani carter kendaraan sekaligus koordinasi paket wisata ke Bromo, Kawah Ijen, Malang, hingga Banyuwangi.",
        },
        {
          question: "Apakah syarat lepas kunci berlaku untuk luar Surabaya/Sidoarjo?",
          answer:
            "Layanan lepas kunci khusus berdomisili di Surabaya atau Sidoarjo. Untuk penyewa dari luar kota yang ingin keliling Jawa Timur, kami siapkan layanan dengan sopir.",
        },
      ],
      en: [
        {
          question: "Which vehicles are best for long East Java trips?",
          answer:
            "Innova Reborn and Zenix Hybrid offer ideal comfort for 5-7 passengers, while Toyota Hiace and Isuzu Elf suit groups of 10-19 travelers.",
        },
        {
          question: "Can I combine an East Java car charter with Bromo or Ijen tours?",
          answer:
            "Yes, we arrange both vehicle charters and full private tour itineraries to Bromo, Ijen Crater, Malang, and Banyuwangi.",
        },
        {
          question: "Are self-drive rentals available for out-of-town visitors?",
          answer:
            "Self-drive requires Surabaya or Sidoarjo domicile. Visitors from outside the area can easily book our driver-included service across East Java.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/layanan/sewa-mobil-malang",
        label: {
          id: "Sewa Mobil Malang",
          en: "Malang Car Rental",
        },
      },
      {
        href: "/paket-wisata/bromo",
        label: {
          id: "Trip Wisata Bromo",
          en: "Mount Bromo Tour",
        },
      },
      {
        href: "/paket-wisata/ijen",
        label: {
          id: "Trip Wisata Ijen",
          en: "Ijen Crater Tour",
        },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya sewa mobil untuk rute Jawa Timur. Boleh minta info armada dan estimasi tarifnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about East Java car rental options and rates.",
    },
  },
  "sewa-mobil-malang": {
    slug: "sewa-mobil-malang",
    kind: "rental",
    imagePath: "/images/fleet/Mitsubishi-Xpander-AT.webp",
    imageAlt: {
      id: "Sewa mobil Malang Mitsubishi Xpander AT Lily Global Travel",
      en: "Malang car rental Mitsubishi Xpander at Lily Global Travel",
    },
    placeName: "Malang & Batu, Jawa Timur",
    seo: {
      id: {
        title: "Sewa & Rental Mobil Malang dan Batu | Lily Global Travel",
        description:
          "Sewa dan rental mobil Malang & Batu nyaman untuk wisata keluarga, dinas, atau drop-off dari Surabaya & Bandara Juanda. Tersedia sopir berpengalaman.",
        keywords: [
          "sewa mobil malang",
          "rental mobil malang",
          "sewa mobil malang dari surabaya",
          "rental mobil batu malang",
        ],
      },
      en: {
        title: "Malang & Batu Car Rental & Transfers | Lily Global Travel",
        description:
          "Comfortable Malang and Batu car rental or private transfer from Surabaya and Juanda Airport. Ideal for family holidays, highland trips, and Bromo.",
        keywords: [
          "malang car rental",
          "batu malang charter",
          "surabaya to malang private car",
        ],
      },
    },
    h1: {
      id: "Sewa dan Rental Mobil Malang & Batu dari Surabaya dan Juanda",
      en: "Malang & Batu Car Rental with Surabaya & Juanda Transfers",
    },
    intro: {
      id: "Nikmati perjalanan praktis menuju Malang dan Kota Batu bersama Lily Global Travel. Tersedia layanan dengan sopir untuk wisata keluarga, kunjungan kampus, agenda kerja, hingga kombinasi trip Bromo.",
      en: "Travel smoothly to Malang and Batu with Lily Global Travel. Enjoy chauffeur-driven rides for family vacations, campus visits, business trips, or combined Mount Bromo tours.",
    },
    highlightsTitle: {
      id: "Layanan populer untuk rute Malang & Batu",
      en: "Popular Malang & Batu rental options",
    },
    highlights: {
      id: [
        "Antar-jemput langsung dari Bandara Juanda atau Surabaya menuju Kota Malang dan Kota Batu lewat tol Pandaan-Malang.",
        "Cocok untuk wisata Jatim Park, Museum Angkut, BNS, petik apel Batu, hingga kuliner Malang.",
        "Sopir hafal jalur menanjak Batu, Pujon, dan jalur alternatif menuju Gunung Bromo via Tumpang atau Tosari.",
        "Tersedia unit keluarga (Avanza, Xpander, Innova Reborn, Zenix) hingga minibus Toyota Hiace untuk rombongan.",
      ],
      en: [
        "Direct transfers from Juanda Airport or Surabaya to Malang and Batu via the Pandaan-Malang toll road.",
        "Ideal for Jatim Park, Museum Angkut, Batu highlands, and Malang culinary stops.",
        "Drivers experienced with Batu mountain roads and Mount Bromo access routes.",
        "Family MPVs (Avanza, Xpander, Innova Reborn, Zenix) plus Toyota Hiace for larger groups.",
      ],
    },
    logisticsTitle: {
      id: "Ketentuan lepas kunci vs dengan sopir untuk Malang",
      en: "Self-drive vs with-driver info for Malang",
    },
    logistics: {
      id: "Sebagai catatan penting, layanan sewa lepas kunci di Lily Global Travel khusus untuk penyewa berdomisili Surabaya atau Sidoarjo. Untuk perjalanan ke Malang dari luar kota atau butuh antar-jemput praktis, kamu bisa memilih paket sewa mobil dengan sopir kami.",
      en: "Please note our self-drive rental requires Surabaya or Sidoarjo domicile. For out-of-town travelers or relaxed Malang/Batu sightseeing, our driver-included service is ready to book.",
    },
    recommendedVehicleIds: [
      "xpander-at",
      "avanza-fwd-matic",
      "innova-reborn",
      "toyota-hiace",
    ],
    faqs: {
      id: [
        {
          question: "Apakah bisa sewa mobil dari Bandara Juanda langsung ke Malang?",
          answer:
            "Bisa. Tim kami menjemput di Bandara Juanda sesuai jadwal kedatangan pesawat lalu mengantar langsung ke hotel atau tempat wisata di Malang dan Batu.",
        },
        {
          question: "Apakah warga luar Surabaya bisa sewa lepas kunci untuk ke Malang?",
          answer:
            "Layanan lepas kunci hanya diperuntukkan bagi penyewa yang berdomisili di Surabaya atau Sidoarjo. Untuk tamu dari luar kota, tersedia layanan sewa mobil dengan sopir yang nyaman.",
        },
        {
          question: "Bisakah rute Malang digabung dengan Tour Bromo?",
          answer:
            "Sangat bisa. Banyak tamu memilih menginap di Malang atau Batu lalu lanjut berangkat Bromo Midnight Sunrise bersama kami.",
        },
      ],
      en: [
        {
          question: "Can I book a direct car transfer from Juanda Airport to Malang?",
          answer:
            "Yes, we pick you up at Juanda Airport based on your flight arrival and drive directly to your hotel or destination in Malang and Batu.",
        },
        {
          question: "Is self-drive available for visitors staying in Malang?",
          answer:
            "Self-drive is restricted to Surabaya and Sidoarjo residents. Out-of-town guests can book our driver-included car charter.",
        },
        {
          question: "Can I combine a Malang trip with Mount Bromo?",
          answer:
            "Yes, many guests stay in Malang or Batu and continue to a Bromo Midnight Sunrise tour with our team.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/paket-wisata/bromo",
        label: {
          id: "Paket Trip Wisata Bromo",
          en: "Mount Bromo Tour Package",
        },
      },
      {
        href: "/layanan/sewa-mobil-jawa-timur",
        label: {
          id: "Sewa Mobil Jawa Timur",
          en: "East Java Car Rental",
        },
      },
      {
        href: "/layanan/sewa-mobil-surabaya",
        label: {
          id: "Sewa Mobil Surabaya",
          en: "Surabaya Car Rental",
        },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya sewa mobil rute Malang / Batu. Boleh minta info ketersediaan unit dan tarifnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about Malang / Batu car rental availability and pricing.",
    },
  },
  "rental-mobil-tanpa-supir": {
    slug: "rental-mobil-tanpa-supir",
    kind: "rental",
    imagePath: "/images/fleet/Honda-Brio-RS.webp",
    imageAlt: {
      id: "Rental mobil tanpa supir lepas kunci Surabaya Sidoarjo",
      en: "Self-drive car rental without driver Surabaya Sidoarjo",
    },
    placeName: "Surabaya & Sidoarjo, Jawa Timur",
    seo: {
      id: {
        title: "Rental Mobil Tanpa Supir Surabaya & Sidoarjo | Lily Global Travel",
        description:
          "Rental mobil tanpa supir (lepas kunci) mulai Rp 350.000/hari khusus domisili Surabaya & Sidoarjo. Unit Brio, Avanza, Xpander, hingga Zenix Hybrid.",
        keywords: [
          "rental mobil tanpa supir surabaya",
          "rental mobil tanpa supir jawa timur",
          "rental mobil tanpa supir malang",
          "sewa mobil lepas kunci surabaya sidoarjo",
        ],
      },
      en: {
        title: "Self-Drive Car Rental Without Driver | Lily Global Travel",
        description:
          "Self-drive car rental without driver from IDR 350,000/day for Surabaya & Sidoarjo residents. Well-kept Brio, Avanza, Xpander, and Zenix Hybrid.",
        keywords: [
          "self drive car rental surabaya",
          "car rental without driver sidoarjo",
          "lepas kunci surabaya",
        ],
      },
    },
    h1: {
      id: "Rental Mobil Tanpa Supir (Lepas Kunci) Surabaya & Sidoarjo",
      en: "Self-Drive Car Rental Without Driver (Surabaya & Sidoarjo)",
    },
    intro: {
      id: "Ingin berkendara lebih leluasa tanpa sopir? Lily Global Travel menyediakan layanan rental mobil tanpa supir (lepas kunci) mulai Rp 350.000 per hari khusus untuk penyewa berdomisili di Surabaya atau Sidoarjo.",
      en: "Prefer driving on your own schedule? Lily Global Travel offers self-drive car rental starting from IDR 350,000 per day exclusively for renters domiciled in Surabaya or Sidoarjo.",
    },
    highlightsTitle: {
      id: "Syarat resmi rental mobil tanpa supir (lepas kunci)",
      en: "Official self-drive rental requirements",
    },
    highlights: {
      id: [
        "Berdomisili di area Surabaya atau Sidoarjo (bersedia dilakukan survei tempat tinggal).",
        "Menjaminkan unit motor beserta STNK asli dengan tahun pembuatan minimal 2020 ke atas (2020 Up).",
        "Menyerahkan KTP asli penyewa, Kartu Keluarga (KK) asli penyewa, dan KTM asli (khusus mahasiswa).",
        "Membayar uang deposit sesuai ketentuan unit sebelum serah terima kendaraan.",
      ],
      en: [
        "Domiciled in Surabaya or Sidoarjo (subject to residence verification survey).",
        "Provide a motorcycle along with its original STNK (2020 model year or newer) as collateral.",
        "Submit original KTP, original Family Card (KK), and original Student ID (KTM, for students).",
        "Pay a refundable security deposit according to unit terms prior to handover.",
      ],
    },
    logisticsTitle: {
      id: "Untuk tujuan Malang & Jawa Timur dari luar kota",
      en: "For Malang & East Java trips from outside the area",
    },
    logistics: {
      id: "Layanan rental mobil tanpa supir kami khusus untuk warga berdomisili Surabaya dan Sidoarjo (tidak berlaku untuk penyewa luar kota). Jika kamu berdomisili di Malang atau luar kota dan butuh perjalanan di Jawa Timur, kami siap membantu lewat layanan sewa mobil dengan sopir yang praktis.",
      en: "Self-drive rentals are strictly limited to Surabaya and Sidoarjo residents. If you are visiting from outside the area or traveling around Malang and East Java, our driver-included car rental is ready for you.",
    },
    recommendedVehicleIds: [
      "brio",
      "grand-avanza-new-matic",
      "avanza-fwd-matic",
      "xpander-at",
    ],
    showSelfDriveRates: true,
    faqs: {
      id: [
        {
          question: "Apakah rental mobil tanpa supir bisa untuk penyewa dari luar kota atau Malang?",
          answer:
            "Tidak. Sesuai kebijakan keamanan kami, sewa lepas kunci khusus untuk penyewa berdomisili di Surabaya atau Sidoarjo. Penyewa dari luar kota bisa memilih layanan dengan sopir.",
        },
        {
          question: "Apa syarat motor jaminan untuk sewa lepas kunci?",
          answer:
            "Penyewa wajib menyertakan unit motor beserta STNK asli dengan tahun pembuatan minimal 2020 ke atas (2020 Up).",
        },
        {
          question: "Apakah penyewa berdomisili Surabaya/Sidoarjo boleh membawa unit lepas kunci ke Malang?",
          answer:
            "Penggunaan rute dalam Jawa Timur (termasuk Malang) dapat dikonsultasikan dan disepakati terlebih dahulu saat verifikasi reservasi bersama admin Yuly.",
        },
      ],
      en: [
        {
          question: "Can out-of-town or Malang residents rent without a driver?",
          answer:
            "No. Self-drive rental is exclusively available for renters domiciled in Surabaya or Sidoarjo. Visitors from other cities can book our with-driver service.",
        },
        {
          question: "What are the motorcycle collateral requirements?",
          answer:
            "Renters must leave a motorcycle unit together with its original STNK from model year 2020 or newer.",
        },
        {
          question: "Can Surabaya/Sidoarjo residents drive a self-drive rental to Malang?",
          answer:
            "Intercity East Java usage (including Malang) can be arranged and agreed during reservation verification with Yuly.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/layanan/sewa-mobil-surabaya",
        label: {
          id: "Sewa Mobil Surabaya",
          en: "Surabaya Car Rental",
        },
      },
      {
        href: "/layanan/sewa-mobil-malang",
        label: {
          id: "Sewa Mobil Malang (Dengan Sopir)",
          en: "Malang Car Rental (With Driver)",
        },
      },
      {
        href: "/armada",
        label: {
          id: "Lihat Semua 23 Armada",
          en: "View All 23 Vehicles",
        },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku domisili Surabaya/Sidoarjo dan mau tanya rental mobil tanpa supir (lepas kunci).",
      en: "Hi Yuly (Lily Global Travel), I reside in Surabaya/Sidoarjo and would like to ask about self-drive car rental.",
    },
  },
};

export const TOUR_SPOKE_PAGES: Record<TourSpokeSlug, SpokePageData> = {
  bromo: {
    slug: "bromo",
    kind: "tour",
    imagePath: "/images/tours/bromo.webp",
    imageAlt: {
      id: "Trip Wisata Gunung Bromo Sunrise Lily Global Travel",
      en: "Mount Bromo Sunrise Tour Package Lily Global Travel",
    },
    placeName: "Gunung Bromo, Jawa Timur",
    seo: {
      id: {
        title: "Trip Wisata Bromo Private dari Surabaya & Juanda | Lily Global",
        description:
          "Paket trip wisata Bromo Midnight Sunrise dan 2H1M private dari Surabaya, Sidoarjo, atau Bandara Juanda. Termasuk armada terawat dan koordinasi Jeep 4x4.",
        keywords: [
          "trip wisata bromo",
          "paket tour bromo surabaya",
          "bromo midnight dari juanda",
        ],
      },
      en: {
        title: "Private Mount Bromo Tour from Surabaya & Juanda | Lily Global",
        description:
          "Book a private Mount Bromo sunrise or 2D1N tour from Surabaya, Sidoarjo, or Juanda Airport. Well-kept vehicles and 4x4 Jeep coordination included.",
        keywords: [
          "mount bromo tour",
          "bromo sunrise trip surabaya",
          "bromo private tour juanda",
        ],
      },
    },
    h1: {
      id: "Trip Wisata Bromo Private Sunrise & 2H1M dari Surabaya dan Juanda",
      en: "Private Mount Bromo Sunrise & 2D1N Trip from Surabaya & Juanda",
    },
    intro: {
      id: "Nikmati pesona matahari terbit Penanjakan, Kawah Bromo, Pasir Berbisik, hingga Savana Bukit Teletubbies dalam satu trip wisata Bromo yang privat, santai, dan bebas repot bersama Lily Global Travel.",
      en: "Experience Penanjakan sunrise, Bromo Crater, Whispering Sands, and Teletubbies Savanna on a private, well-paced Mount Bromo trip arranged by Lily Global Travel.",
    },
    highlightsTitle: {
      id: "Highlight itinerary trip wisata Bromo",
      en: "Mount Bromo trip highlights",
    },
    highlights: {
      id: [
        "Penjemputan fleksibel dari Surabaya, Sidoarjo, Bandara Juanda, atau area Malang.",
        "Pilihan jadwal Bromo Midnight Sunrise (berangkat malam) maupun menginap santai 2H1M.",
        "Koordinasi lengkap Jeep 4x4 Bromo untuk area sunrise view point, Lautan Pasir, dan Savana.",
        "Private trip tanpa digabung rombongan asing sehingga durasi foto dan istirahat lebih leluasa.",
      ],
      en: [
        "Flexible pickup from Surabaya, Sidoarjo, Juanda Airport, or Malang.",
        "Choose Bromo Midnight Sunrise (overnight departure) or a relaxed 2D1N itinerary.",
        "Full 4x4 Bromo Jeep coordination for sunrise viewpoints, Sea of Sand, and Savanna.",
        "100% private trip with flexible photo stops and pace.",
      ],
    },
    logisticsTitle: {
      id: "Estimasi waktu tempuh & rekomendasi unit",
      en: "Travel time & recommended vehicles",
    },
    logistics: {
      id: "Perjalanan dari Surabaya atau Bandara Juanda menuju rest area Probolinggo memakan waktu sekitar 2,5 hingga 3 jam via tol Pasuruan-Probolinggo sebelum berganti ke Jeep 4x4 lokal.",
      en: "The drive from Surabaya or Juanda Airport to the Probolinggo transfer point takes roughly 2.5 to 3 hours via the toll road before switching to a 4x4 Jeep.",
    },
    recommendedVehicleIds: ["innova-reborn", "zenix-g-hybrid", "toyota-hiace"],
    faqs: {
      id: [
        {
          question: "Jam berapa penjemputan untuk Bromo Midnight Sunrise?",
          answer:
            "Penjemputan dari Surabaya, Sidoarjo, atau Bandara Juanda umumnya dimulai sekitar pukul 23.00-23.30 WIB agar tiba tepat waktu sebelum matahari terbit.",
        },
        {
          question: "Apakah paket trip wisata Bromo sudah termasuk Jeep 4x4?",
          answer:
            "Ya, kami bisa mengatur paket lengkap termasuk mobil antar-jemput, sopir, dan koordinasi Jeep 4x4 Bromo sesuai jumlah peserta.",
        },
      ],
      en: [
        {
          question: "What time does pickup start for Bromo Midnight Sunrise?",
          answer:
            "Pickups from Surabaya, Sidoarjo, or Juanda Airport usually start around 23:00-23:30 WIB to reach the sunrise viewpoint on time.",
        },
        {
          question: "Is the 4x4 Bromo Jeep included?",
          answer:
            "Yes, we can bundle the transfer car, driver, and 4x4 Bromo Jeep coordination based on your group size.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/paket-wisata/ijen",
        label: { id: "Trip Wisata Ijen", en: "Ijen Crater Tour" },
      },
      {
        href: "/layanan/sewa-mobil-malang",
        label: { id: "Sewa Mobil Malang", en: "Malang Car Rental" },
      },
      {
        href: "/paket-wisata",
        label: { id: "Semua Destinasi Wisata", en: "All Tour Destinations" },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya Trip Wisata Bromo (Midnight / 2H1M). Boleh info estimasi tarif dan jadwalnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about the Private Mount Bromo Tour pricing and schedule.",
    },
  },
  ijen: {
    slug: "ijen",
    kind: "tour",
    imagePath: "/images/tours/ijen.webp",
    imageAlt: {
      id: "Trip Wisata Kawah Ijen Blue Fire Lily Global Travel",
      en: "Ijen Crater Blue Fire Tour Lily Global Travel",
    },
    placeName: "Kawah Ijen, Jawa Timur",
    seo: {
      id: {
        title: "Trip Wisata Ijen Blue Fire Private Banyuwangi | Lily Global Travel",
        description:
          "Paket trip wisata Ijen private dari Surabaya, Sidoarjo, atau Bandara Juanda. Saksikan blue fire dan kawah belerang dengan armada nyaman dan sopir berpengalaman.",
        keywords: [
          "trip wisata ijen",
          "paket wisata kawah ijen",
          "tour ijen dari surabaya",
        ],
      },
      en: {
        title: "Private Ijen Crater Blue Fire Tour | Lily Global Travel",
        description:
          "Private Ijen Crater trip from Surabaya, Sidoarjo, or Juanda Airport to witness the blue fire phenomenon and turquoise volcanic lake.",
        keywords: ["ijen crater tour", "ijen blue fire trip from surabaya"],
      },
    },
    h1: {
      id: "Trip Wisata Ijen Private Blue Fire & Kawah Belerang Banyuwangi",
      en: "Private Ijen Crater Tour: Blue Fire & Volcanic Lake Experience",
    },
    intro: {
      id: "Jelajahi keajaiban api biru (blue fire) dan danau kawah asam terbesar di dunia lewat trip wisata Ijen private yang dirancang aman dan nyaman dari Surabaya, Sidoarjo, atau Banyuwangi.",
      en: "Witness the rare blue fire and turquoise volcanic crater lake on a private Ijen Crater trip designed for safety and comfort from Surabaya, Sidoarjo, or Banyuwangi.",
    },
    highlightsTitle: {
      id: "Highlight perjalanan trip wisata Ijen",
      en: "Ijen Crater trip highlights",
    },
    highlights: {
      id: [
        "Keberangkatan terjadwal menuju Pos Paltuding agar siap mendaki dini hari untuk melihat blue fire.",
        "Bisa dikombinasikan dengan Trip Bromo (paket kombinasi Bromo-Ijen 3H2M) atau drop-off Pelabuhan Ketapang menuju Bali.",
        "Didampingi armada nyaman (Innova Reborn, Zenix, atau Hiace) yang siap menempuh jalur lintas timur.",
        "Fleksibel mampir di destinasi sekitar Banyuwangi seperti Hutan De Djawatan atau Taman Nasional Baluran.",
      ],
      en: [
        "Timed arrival at Paltuding Basecamp for the early-morning blue fire hike.",
        "Easily combined with Mount Bromo (3D2N Bromo-Ijen) or Ketapang Ferry drop-off to Bali.",
        "Comfortable long-distance vehicles (Innova Reborn, Zenix, or Hiace).",
        "Optional stops around Banyuwangi including De Djawatan Forest or Baluran.",
      ],
    },
    logisticsTitle: {
      id: "Rute & kombinasi Bromo-Ijen",
      en: "Route & Bromo-Ijen combinations",
    },
    logistics: {
      id: "Perjalanan darat dari Surabaya ke Paltuding ditempuh sekitar 6-7 jam via jalur Pantura Situbondo atau Bondowoso. Sangat ideal digabungkan dalam rute Bromo lalu Ijen sebelum melanjutkan perjalanan ke Bali.",
      en: "Overland travel from Surabaya to Paltuding takes 6-7 hours via Situbondo or Bondowoso, making it ideal to pair with Mount Bromo before crossing to Bali.",
    },
    recommendedVehicleIds: ["innova-reborn", "zenix-g-hybrid", "toyota-fortuner"],
    faqs: {
      id: [
        {
          question: "Apakah trip wisata Ijen bisa digabung dengan Bromo?",
          answer:
            "Bisa. Paket kombinasi Bromo + Kawah Ijen (3H2M) merupakan salah satu rute favorit tamu kami.",
        },
        {
          question: "Apakah setelah dari Ijen bisa langsung diantar ke Pelabuhan Ketapang?",
          answer:
            "Ya, kami bisa mengantar hingga Pelabuhan Ketapang untuk penyeberangan menuju Bali atau kembali ke Surabaya.",
        },
      ],
      en: [
        {
          question: "Can I combine the Ijen trip with Mount Bromo?",
          answer:
            "Yes, our 3D2N Bromo + Ijen Crater private route is one of our most requested packages.",
        },
        {
          question: "Can you drop us at Ketapang Port after Ijen?",
          answer:
            "Yes, we can drop you at Ketapang Port for your ferry to Bali or drive you back to Surabaya.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/paket-wisata/bromo",
        label: { id: "Trip Wisata Bromo", en: "Mount Bromo Tour" },
      },
      {
        href: "/paket-wisata/bali",
        label: { id: "Trip Wisata Bali", en: "Bali Tour Package" },
      },
      {
        href: "/layanan/sewa-mobil-jawa-timur",
        label: { id: "Sewa Mobil Jawa Timur", en: "East Java Car Rental" },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya Trip Wisata Kawah Ijen (atau kombinasi Bromo-Ijen). Boleh info paketnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about the Private Ijen Crater Tour (or Bromo-Ijen combo).",
    },
  },
  bali: {
    slug: "bali",
    kind: "tour",
    imagePath: "/images/tours/bali.webp",
    imageAlt: {
      id: "Trip Wisata Bali Private Rombongan & Keluarga Lily Global Travel",
      en: "Private Bali Tour Package Lily Global Travel",
    },
    placeName: "Bali",
    seo: {
      id: {
        title: "Trip Wisata Bali Private Keluarga & Rombongan | Lily Global Travel",
        description:
          "Rencanakan trip wisata Bali overland dari Surabaya atau paket transport selama di Bali bersama keluarga, rombongan kantor, dan gathering dengan armada nyaman.",
        keywords: [
          "trip wisata bali",
          "paket wisata bali dari surabaya",
          "tour bali rombongan",
        ],
      },
      en: {
        title: "Private Bali Tour for Families & Groups | Lily Global Travel",
        description:
          "Plan your Bali family holiday, corporate retreat, or overland Java-Bali tour with comfortable MPVs and minibuses from Lily Global Travel.",
        keywords: ["bali private tour", "java to bali overland trip"],
      },
    },
    h1: {
      id: "Trip Wisata Bali Private untuk Keluarga, Rombongan & Gathering",
      en: "Private Bali Trip for Families, Groups & Corporate Retreats",
    },
    intro: {
      id: "Susun liburan impian ke Pulau Dewata dengan itinerary fleksibel bersama Lily Global Travel. Cocok untuk trip keluarga, study tour, maupun outing perusahaan baik rute overland dari Jawa Timur maupun agenda khusus di Bali.",
      en: "Plan a relaxed Bali getaway with flexible itineraries from Lily Global Travel, ideal for family holidays, overland Java-Bali trips, and corporate outings.",
    },
    highlightsTitle: {
      id: "Cakupan destinasi populer di Bali",
      en: "Popular Bali itinerary spots",
    },
    highlights: {
      id: [
        "Rute budaya & alam: Ubud, Kintamani, Tanah Lot, Bedugul, hingga Pura Ulun Danu Beratan.",
        "Rute pantai & selatan Bali: Uluwatu, Jimbaran, Nusa Dua, dan kawasan Kuta atau Seminyak.",
        "Tersedia pilihan armada luas seperti Innova Zenix, Toyota Alphard Hybrid, Toyota Hiace, hingga Isuzu Elf.",
        "Bisa dikombinasikan dengan perjalanan darat Jawa Timur-Bromo-Ijen menuju Bali.",
      ],
      en: [
        "Culture & highlands: Ubud, Kintamani, Tanah Lot, Bedugul, and Ulun Danu Temple.",
        "Southern beaches: Uluwatu, Jimbaran, Nusa Dua, Kuta, and Seminyak.",
        "Spacious fleet options including Innova Zenix, Alphard Hybrid, Toyota Hiace, and Isuzu Elf.",
        "Can be combined seamlessly with an East Java Bromo-Ijen overland route.",
      ],
    },
    logisticsTitle: {
      id: "Pilihan keberangkatan overland atau lokal",
      en: "Overland or local Bali arrangements",
    },
    logistics: {
      id: "Untuk rombongan dari Surabaya dan Sidoarjo yang memilih perjalanan darat (overland), kami melayani penjemputan dari rumah atau kantor langsung menyeberang lewat Ketapang-Gilimanuk.",
      en: "For Surabaya and Sidoarjo groups choosing an overland road trip, we offer door-to-door pickup directly across the Ketapang-Gilimanuk ferry.",
    },
    recommendedVehicleIds: ["zenix-g-hybrid", "toyota-hiace", "isuzu-elf"],
    faqs: {
      id: [
        {
          question: "Apakah melayani trip wisata Bali overland dari Surabaya?",
          answer:
            "Ya, kami melayani perjalanan darat dari Surabaya atau Sidoarjo menuju Bali menggunakan armada MPV maupun Hiace/Elf.",
        },
        {
          question: "Apakah itinerary wisata di Bali bisa custom?",
          answer:
            "Bisa. Semua destinasi, jam berangkat, dan durasi hari (3H2M, 4H3M, atau lebih) menyesuaikan rencana rombongan kamu.",
        },
      ],
      en: [
        {
          question: "Do you arrange overland Bali trips from Surabaya?",
          answer:
            "Yes, we provide overland Bali trips starting from Surabaya or Sidoarjo using MPVs, Toyota Hiace, or Isuzu Elf.",
        },
        {
          question: "Can we customize our Bali itinerary?",
          answer:
            "Certainly. Destinations, departure times, and trip durations (3D2N, 4D3N, or longer) are fully customizable.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/paket-wisata/ijen",
        label: { id: "Trip Wisata Ijen", en: "Ijen Crater Tour" },
      },
      {
        href: "/paket-wisata/bromo",
        label: { id: "Trip Wisata Bromo", en: "Mount Bromo Tour" },
      },
      {
        href: "/paket-wisata",
        label: { id: "Susun Custom Trip", en: "Custom Trip Builder" },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya Trip Wisata Bali untuk keluarga/rombongan. Boleh minta info paketnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about a Private Bali Tour package.",
    },
  },
  karimunjawa: {
    slug: "karimunjawa",
    kind: "tour",
    imagePath: "/images/tours/karimunjawa.webp",
    imageAlt: {
      id: "Trip Wisata Karimunjawa Transfer Pelabuhan Jepara Lily Global Travel",
      en: "Karimunjawa Island Trip & Jepara Port Transfer Lily Global Travel",
    },
    placeName: "Karimunjawa, Jawa Tengah",
    seo: {
      id: {
        title: "Trip Wisata Karimunjawa & Transfer Jepara | Lily Global Travel",
        description:
          "Perjalanan nyaman untuk trip wisata Karimunjawa dari Surabaya atau Sidoarjo menuju Pelabuhan Kartini Jepara. Tersedia MPV dan Hiace tepat waktu jadwal kapal.",
        keywords: [
          "trip wisata karimunjawa",
          "paket karimunjawa dari surabaya",
          "antar jemput pelabuhan jepara",
        ],
      },
      en: {
        title: "Karimunjawa Trip & Jepara Port Transfer | Lily Global Travel",
        description:
          "Smooth private transport for your Karimunjawa island trip from Surabaya or Sidoarjo to Kartini Port Jepara, timed to ferry schedules.",
        keywords: ["karimunjawa tour from surabaya", "jepara port private car"],
      },
    },
    h1: {
      id: "Trip Wisata Karimunjawa & Antar-Jemput Pelabuhan Jepara",
      en: "Karimunjawa Island Trip & Jepara Port Private Transfer",
    },
    intro: {
      id: "Berangkat menuju surga bahari Kepulauan Karimunjawa tanpa pusing mengejar jadwal kapal cepat di Pelabuhan Kartini Jepara. Lily Global Travel menyiapkan transportasi darat tepat waktu dari Surabaya, Sidoarjo, atau Semarang.",
      en: "Head to the marine paradise of Karimunjawa without worrying about ferry connections at Kartini Port Jepara. We provide punctual overland transfers from Surabaya, Sidoarjo, or Semarang.",
    },
    highlightsTitle: {
      id: "Keunggulan layanan trip Karimunjawa kami",
      en: "Why book your Karimunjawa transfer with us",
    },
    highlights: {
      id: [
        "Jadwal berangkat dihitung presisi menyesuaikan waktu sandar Kapal Cepat Express Bahari atau Ferry Siginjai di Jepara.",
        "Kabin lega untuk menyimpan koper, peralatan snorkeling, maupun perlengkapan liburan pulau.",
        "Bisa sekaligus memesan layanan pulang-pergi (PP) Surabaya-Jepara-Surabaya.",
        "Tersedia opsi singgah di kota sepanjang jalur Pantura (Tuban, Rembang, Kudus, atau Semarang).",
      ],
      en: [
        "Departure timed precisely for Express Bahari fast boat or Siginjai ferry boarding at Jepara.",
        "Generous luggage space for suitcases and snorkeling gear.",
        "Round-trip Surabaya-Jepara-Surabaya arrangements available.",
        "Optional stops along the northern Java corridor including Kudus or Semarang.",
      ],
    },
    logisticsTitle: {
      id: "Estimasi rute menuju Pelabuhan Kartini Jepara",
      en: "Route timing to Kartini Port Jepara",
    },
    logistics: {
      id: "Perjalanan darat dari Surabaya atau Sidoarjo menuju Pelabuhan Kartini Jepara memakan waktu sekitar 5 hingga 6 jam, sehingga keberangkatan malam hari sangat ideal untuk mengejar penyeberangan pagi.",
      en: "The drive from Surabaya or Sidoarjo to Kartini Port Jepara takes roughly 5 to 6 hours, making overnight departure ideal for morning boat crossings.",
    },
    recommendedVehicleIds: ["avanza-fwd-matic", "innova-reborn", "toyota-hiace"],
    faqs: {
      id: [
        {
          question: "Apakah bisa antar-jemput PP Pelabuhan Jepara dari Surabaya?",
          answer:
            "Bisa. Sopir kami akan mengantar ke Pelabuhan Jepara saat berangkat dan menjemput kembali saat kapal tiba dari Karimunjawa.",
        },
        {
          question: "Unit apa yang cocok untuk rombongan 6-14 orang ke Jepara?",
          answer:
            "Untuk 6 orang kami rekomendasikan Innova Reborn atau Zenix, sedangkan 7-14 orang paling nyaman memakai Toyota Hiace.",
        },
      ],
      en: [
        {
          question: "Can we book round-trip transfers to Jepara Port from Surabaya?",
          answer:
            "Yes, we drop your group at Jepara Port on departure and pick you up upon your ferry's return from Karimunjawa.",
        },
        {
          question: "Which car fits 6-14 passengers to Jepara?",
          answer:
            "Innova Reborn or Zenix works great for up to 6 passengers, while Toyota Hiace comfortably accommodates 7-14 passengers.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/paket-wisata/dieng",
        label: { id: "Trip Wisata Dieng", en: "Dieng Plateau Tour" },
      },
      {
        href: "/paket-wisata/jogja",
        label: { id: "Trip Wisata Jogja", en: "Jogjakarta Tour" },
      },
      {
        href: "/armada",
        label: { id: "Lihat Daftar Armada", en: "View Car Fleet" },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya transportasi / paket Trip Wisata Karimunjawa via Jepara. Boleh info jadwalnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about Karimunjawa trip transport to Jepara Port.",
    },
  },
  jogja: {
    slug: "jogja",
    kind: "tour",
    imagePath: "/images/tours/yogyakarta.webp",
    imageAlt: {
      id: "Trip Wisata Jogja Malioboro & Candi Lily Global Travel",
      en: "Jogjakarta Heritage & Culinary Tour Lily Global Travel",
    },
    placeName: "Jogjakarta, DI Yogyakarta",
    seo: {
      id: {
        title: "Trip Wisata Jogja Private dari Surabaya & Juanda | Lily Global",
        description:
          "Nikmati trip wisata Jogja ke Malioboro, Borobudur, Prambanan, dan pantai Gunungkidul bersama keluarga atau kantor dengan armada nyaman via Tol Trans-Jawa.",
        keywords: [
          "trip wisata jogja",
          "paket wisata jogja dari surabaya",
          "tour yogyakarta private",
        ],
      },
      en: {
        title: "Private Jogjakarta Tour via Trans-Java | Lily Global Travel",
        description:
          "Explore Malioboro, Prambanan, Borobudur, and southern beaches on a private Jogjakarta trip via Trans-Java toll road with Lily Global Travel.",
        keywords: ["jogja tour from surabaya", "yogyakarta private car trip"],
      },
    },
    h1: {
      id: "Trip Wisata Jogja Private untuk Liburan Keluarga & Kunjungan",
      en: "Private Jogjakarta Trip for Family Holidays & Heritage Routes",
    },
    intro: {
      id: "Habiskan waktu berkualitas di Kota Gudeg lewat trip wisata Jogja yang santai dan terencana. Melalui Tol Trans-Jawa dari Surabaya atau Sidoarjo, perjalanan menuju Malioboro, candi bersejarah, hingga pantai Gunungkidul terasa jauh lebih ringan.",
      en: "Enjoy a relaxed, well-paced Jogjakarta trip via the Trans-Java toll road from Surabaya or Sidoarjo, covering Malioboro, historic temples, and southern beaches.",
    },
    highlightsTitle: {
      id: "Destinasi favorit trip wisata Jogja",
      en: "Top Jogjakarta tour highlights",
    },
    highlights: {
      id: [
        "Kawasan budaya & kota: Jalan Malioboro, Keraton Yogyakarta, Taman Sari, dan Kotagede.",
        "Destinasi ikonik: Candi Prambanan, Ratu Boko, Tebing Breksi, serta kawasan Merapi Jeep Lava Tour.",
        "Wisata alam & kuliner: Pantai Gunungkidul, HeHa Sky View, dan wisata kuliner khas Jogja.",
        "Bisa sekaligus dikombinasikan dengan singgah di Solo atau Dataran Tinggi Dieng.",
      ],
      en: [
        "City & culture: Malioboro Street, Yogyakarta Royal Palace, Taman Sari, and Kotagede.",
        "Iconic landmarks: Prambanan Temple, Ratu Boko, Breksi Cliff, and Merapi Lava Tour.",
        "Scenic & dining stops: Gunungkidul beaches, HeHa Sky View, and authentic Jogja cuisine.",
        "Easy multi-stop combination with Solo or the Dieng Plateau.",
      ],
    },
    logisticsTitle: {
      id: "Akses cepat Tol Trans-Jawa",
      en: "Fast Trans-Java toll access",
    },
    logistics: {
      id: "Berangkat dari Surabaya atau Sidoarjo via Tol Trans-Jawa menuju Yogyakarta memakan waktu sekitar 4 hingga 4,5 jam. Kami menyediakan paket 2H1M, 3H2M, hingga perjalanan khusus keluarga atau kantor.",
      en: "Travel from Surabaya or Sidoarjo to Yogyakarta via the Trans-Java toll road takes about 4 to 4.5 hours. Available in 2D1N, 3D2N, or custom durations.",
    },
    recommendedVehicleIds: ["avanza-fwd-matic", "innova-reborn", "zenix-g-hybrid"],
    faqs: {
      id: [
        {
          question: "Berapa lama waktu tempuh Surabaya ke Jogja lewat tol?",
          answer:
            "Sekitar 4 sampai 4,5 jam perjalanan santai lewat Tol Trans-Jawa hingga keluar gerbang tol area Solo/Klaten atau menuju Yogyakarta.",
        },
        {
          question: "Apakah bisa mampir ke Solo atau Dieng sekalian saat trip Jogja?",
          answer:
            "Bisa. Rute Jogja-Solo atau Jogja-Dieng sangat mudah digabungkan dalam paket 3H2M atau Custom Trip.",
        },
      ],
      en: [
        {
          question: "How long is the drive from Surabaya to Jogjakarta via toll road?",
          answer:
            "Roughly 4 to 4.5 hours at a comfortable pace via the Trans-Java toll network.",
        },
        {
          question: "Can we include Solo or Dieng on a Jogja trip?",
          answer:
            "Yes, Jogja-Solo and Jogja-Dieng fit smoothly into a 3D2N or Custom Trip itinerary.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/paket-wisata/dieng",
        label: { id: "Trip Wisata Dieng", en: "Dieng Plateau Tour" },
      },
      {
        href: "/paket-wisata/bandung",
        label: { id: "Trip Wisata Bandung", en: "Bandung Tour Package" },
      },
      {
        href: "/layanan/sewa-mobil-surabaya",
        label: { id: "Sewa Mobil Surabaya", en: "Surabaya Car Rental" },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya Trip Wisata Jogja dari Surabaya/Sidoarjo. Boleh minta info paket dan tarifnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about a Private Jogjakarta Tour package.",
    },
  },
  bandung: {
    slug: "bandung",
    kind: "tour",
    imagePath: "/images/tours/bandung.webp",
    imageAlt: {
      id: "Trip Wisata Bandung Lembang & Kawah Putih Lily Global Travel",
      en: "Bandung Highlands & Culinary Tour Lily Global Travel",
    },
    placeName: "Bandung, Jawa Barat",
    seo: {
      id: {
        title: "Trip Wisata Bandung Private Keluarga & Rombongan | Lily Global",
        description:
          "Paket trip wisata Bandung nyaman mengunjungi Lembang, Kawah Putih Ciwidey, Braga, dan pusat kuliner. Tersedia armada MPV, Zenix Hybrid, dan Hiace.",
        keywords: [
          "trip wisata bandung",
          "paket wisata bandung dari surabaya",
          "charter mobil wisata bandung",
        ],
      },
      en: {
        title: "Private Bandung Tour for Families & Groups | Lily Global Travel",
        description:
          "Enjoy a private Bandung getaway covering Lembang, Kawah Putih, Braga, and local cafes with comfortable MPVs and minibuses from Lily Global Travel.",
        keywords: ["bandung private tour", "bandung family trip"],
      },
    },
    h1: {
      id: "Trip Wisata Bandung Private ke Lembang, Ciwidey & Wisata Kuliner",
      en: "Private Bandung Trip: Lembang, Ciwidey & Culinary Escapes",
    },
    intro: {
      id: "Nikmati udara sejuk pegunungan dan suasana kota kreatif lewat trip wisata Bandung bersama Lily Global Travel. Cocok untuk liburan keluarga besar, rombongan kantor, maupun perjalanan overland lintas Jawa.",
      en: "Enjoy cool highland air and vibrant city cafes with a private Bandung trip by Lily Global Travel, tailored for family vacations, group outings, and overland Java journeys.",
    },
    highlightsTitle: {
      id: "Destinasi unggulan trip wisata Bandung",
      en: "Top Bandung tour highlights",
    },
    highlights: {
      id: [
        "Bandung Utara (Lembang): Tangkuban Perahu, Farmhouse, Floating Market, dan Orchid Forest Cikole.",
        "Bandung Selatan (Ciwidey): Kawah Putih, Situ Patenggang, dan perkebunan teh Rancabali.",
        "Pusat kota & belanja: Jalan Braga, Gedung Sate, Dago, dan pusat kuliner khas Bandung.",
        "Armada jarak jauh nyaman dengan suspensi empuk seperti Innova Reborn, Zenix Hybrid, dan Toyota Hiace.",
      ],
      en: [
        "North Bandung (Lembang): Tangkuban Perahu, Farmhouse, Floating Market, and Orchid Forest.",
        "South Bandung (Ciwidey): Kawah Putih Crater, Patenggang Lake, and tea plantations.",
        "City & dining: Braga Street, Gedung Sate, Dago, and iconic Bandung cafes.",
        "Long-distance comfort in Innova Reborn, Zenix Hybrid, or Toyota Hiace.",
      ],
    },
    logisticsTitle: {
      id: "Perjalanan overland Jawa Timur ke Bandung",
      en: "Overland Java to Bandung logistics",
    },
    logistics: {
      id: "Tersedia paket overland dari Surabaya atau Sidoarjo via Tol Trans-Jawa maupun paket multi-kota (Surabaya-Jogja-Bandung) dengan jadwal istirahat dan penginapan yang teratur.",
      en: "Available as a direct Trans-Java overland trip from Surabaya/Sidoarjo or as a multi-city Java route (Surabaya-Jogjakarta-Bandung).",
    },
    recommendedVehicleIds: ["zenix-g-hybrid", "innova-reborn", "toyota-hiace"],
    faqs: {
      id: [
        {
          question: "Apakah bisa trip wisata Bandung sekaligus mampir ke Jogja atau Dieng?",
          answer:
            "Bisa. Rute lintas Jawa (Surabaya-Jogja-Dieng-Bandung) bisa diatur dalam durasi 4H3M atau lebih lewat Custom Trip kami.",
        },
        {
          question: "Unit apa yang disarankan untuk perjalanan jauh ke Bandung?",
          answer:
            "Untuk 4-6 penumpang kami sarankan Zenix Hybrid atau Innova Reborn, dan Toyota Hiace untuk rombongan hingga 14 penumpang.",
        },
      ],
      en: [
        {
          question: "Can we combine Bandung with Jogja or Dieng?",
          answer:
            "Yes, multi-city Java routes (Surabaya-Jogja-Dieng-Bandung) can be arranged for 4D3N+ via our Custom Trip planner.",
        },
        {
          question: "Which vehicle is recommended for Bandung?",
          answer:
            "Zenix Hybrid or Innova Reborn works best for 4-6 travelers, and Toyota Hiace for groups up to 14 travelers.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/paket-wisata/jogja",
        label: { id: "Trip Wisata Jogja", en: "Jogjakarta Tour" },
      },
      {
        href: "/paket-wisata/dieng",
        label: { id: "Trip Wisata Dieng", en: "Dieng Plateau Tour" },
      },
      {
        href: "/paket-wisata",
        label: { id: "Susun Custom Trip", en: "Custom Trip Builder" },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya Trip Wisata Bandung (overland / keluarga). Boleh info estimasi tarifnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about a Private Bandung Tour package.",
    },
  },
  dieng: {
    slug: "dieng",
    kind: "tour",
    imagePath: "/images/tours/dieng.webp",
    imageAlt: {
      id: "Trip Wisata Dieng Sunrise Sikunir & Telaga Warna Lily Global Travel",
      en: "Dieng Plateau Sikunir Sunrise Tour Lily Global Travel",
    },
    placeName: "Dataran Tinggi Dieng, Jawa Tengah",
    seo: {
      id: {
        title: "Trip Wisata Dieng Private Sunrise Sikunir | Lily Global Travel",
        description:
          "Paket trip wisata Dieng private mengunjungi Bukit Sikunir, Telaga Warna, Kawah Sikidang, dan Candi Arjuna dengan sopir berpengalaman jalur pegunungan.",
        keywords: [
          "trip wisata dieng",
          "paket wisata dieng dari surabaya",
          "tour dieng sikunir private",
        ],
      },
      en: {
        title: "Private Dieng Plateau & Sikunir Sunrise Tour | Lily Global Travel",
        description:
          "Private Dieng Plateau trip covering Sikunir Golden Sunrise, Telaga Warna, Sikidang Crater, and Arjuna Temple with experienced highland drivers.",
        keywords: ["dieng plateau tour", "sikunir sunrise trip"],
      },
    },
    h1: {
      id: "Trip Wisata Dieng Private ke Sikunir, Kawah Sikidang & Telaga Warna",
      en: "Private Dieng Plateau Trip: Sikunir Sunrise & Highland Lakes",
    },
    intro: {
      id: "Rasakan sejuknya negeri di atas awan melalui trip wisata Dieng private bersama Lily Global Travel. Didampingi sopir yang terbiasa menaklukkan tanjakan Wonosobo dan Banjarnegara dengan aman dan nyaman.",
      en: "Experience the cool highlands above the clouds on a private Dieng Plateau trip with Lily Global Travel, driven by chauffeurs experienced on Wonosobo mountain roads.",
    },
    highlightsTitle: {
      id: "Spot ikonik trip wisata Dieng",
      en: "Iconic Dieng Plateau stops",
    },
    highlights: {
      id: [
        "Golden Sunrise Bukit Sikunir dengan panorama gugusan gunung Jawa Tengah.",
        "Eksplorasi Kawah Sikidang, Telaga Warna, Batu Ratapan Angin, dan Kompleks Candi Arjuna.",
        "Armada bertenaga prima yang dirawat rutin untuk medan menanjak dataran tinggi.",
        "Mudah dikombinasikan dengan kota Semarang, Solo, atau Jogjakarta dalam satu perjalanan.",
      ],
      en: [
        "Sikunir Hill Golden Sunrise overlooking Central Java's volcanic peaks.",
        "Sikidang Crater, Telaga Warna Lake, Ratapan Angin viewpoint, and Arjuna Temple Complex.",
        "Well-maintained vehicles suited for steep highland climbs.",
        "Easy to pair with Semarang, Solo, or Jogjakarta in one itinerary.",
      ],
    },
    logisticsTitle: {
      id: "Rute nyaman menuju Wonosobo & Dieng",
      en: "Comfortable route to Wonosobo & Dieng",
    },
    logistics: {
      id: "Perjalanan dari Surabaya atau Sidoarjo dapat melewati Tol Trans-Jawa hingga Bawen atau Semarang lalu naik ke Temanggung dan Wonosobo (total sekitar 6 jam).",
      en: "Travel from Surabaya or Sidoarjo takes the Trans-Java toll road to Bawen/Semarang before ascending via Temanggung and Wonosobo (approx. 6 hours total).",
    },
    recommendedVehicleIds: ["avanza-fwd-matic", "xpander-at", "innova-reborn"],
    faqs: {
      id: [
        {
          question: "Kapan waktu terbaik berangkat untuk trip wisata Dieng dari Surabaya?",
          answer:
            "Untuk paket 2H1M, keberangkatan pagi dari Surabaya sangat nyaman agar bisa check-in penginapan di Dieng/Wonosobo sore hari lalu mengejar sunrise Sikunir keesokan paginya.",
        },
        {
          question: "Apakah sopir sudah berpengalaman di tanjakan Dieng?",
          answer:
            "Ya, seluruh sopir kami untuk rute Dieng berpengalaman di medan pegunungan dan tahu titik parkir serta jam aman menghindari kemacetan akhir pekan.",
        },
      ],
      en: [
        {
          question: "When is the best time to depart Surabaya for a Dieng trip?",
          answer:
            "For a 2D1N trip, a morning departure from Surabaya gets you to Dieng/Wonosobo by late afternoon, ready for Sikunir sunrise the next morning.",
        },
        {
          question: "Are drivers experienced with Dieng's steep mountain roads?",
          answer:
            "Yes, our drivers assigned to Dieng are experienced with highland roads and local weekend traffic timing.",
        },
      ],
    },
    relatedLinks: [
      {
        href: "/paket-wisata/karimunjawa",
        label: { id: "Trip Wisata Karimunjawa", en: "Karimunjawa Trip" },
      },
      {
        href: "/paket-wisata/jogja",
        label: { id: "Trip Wisata Jogja", en: "Jogjakarta Tour" },
      },
      {
        href: "/layanan/sewa-mobil-jawa-timur",
        label: { id: "Sewa Mobil Jawa Timur", en: "East Java Car Rental" },
      },
    ],
    whatsappMessage: {
      id: "Halo Kak Yuly (Lily Global Travel), aku mau tanya Trip Wisata Dieng (2H1M / Custom). Boleh info armada dan estimasi tarifnya?",
      en: "Hi Yuly (Lily Global Travel), I'd like to ask about the Private Dieng Plateau Tour.",
    },
  },
};

export function getRentalSpoke(slug: string): SpokePageData | undefined {
  return RENTAL_SPOKE_PAGES[slug as RentalSpokeSlug];
}

export function getTourSpoke(slug: string): SpokePageData | undefined {
  return TOUR_SPOKE_PAGES[slug as TourSpokeSlug];
}

export function buildSpokeWhatsappUrl(message: string): string {
  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
