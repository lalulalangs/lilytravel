import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export type TourRegion =
  | "jawa-timur"
  | "jawa-tengah"
  | "diy"
  | "jawa-barat"
  | "bali"
  | "ntb"
  | "ntt";

export interface TourDestination {
  id: string;
  region: TourRegion;
  name: Record<Locale, string>;
  placeName: string;
  description: Record<Locale, string>;
  imagePath: string;
}

export const TOUR_DESTINATIONS: readonly TourDestination[] = [
  {
    id: "bali",
    region: "bali",
    name: { id: "Bali", en: "Bali" },
    placeName: "Bali",
    description: {
      id: "Paket perjalanan ke Bali untuk liburan keluarga, rombongan, maupun agenda kantor.",
      en: "Comfortable Bali trip planning for families, groups, or corporate retreats.",
    },
    imagePath: "/images/tours/bali.webp",
  },
  {
    id: "kediri",
    region: "jawa-timur",
    name: { id: "Kediri", en: "Kediri" },
    placeName: "Kediri, Jawa Timur",
    description: {
      id: "Perjalanan praktis ke Simpang Lima Gumul, Gunung Kelud, dan destinasi sekitar Kediri.",
      en: "Easy trip to Simpang Lima Gumul, Mount Kelud, and scenic spots around Kediri.",
    },
    imagePath: "/images/tours/kediri.webp",
  },
  {
    id: "malang",
    region: "jawa-timur",
    name: { id: "Malang", en: "Malang" },
    placeName: "Malang & Batu, Jawa Timur",
    description: {
      id: "Liburan keluarga ke udara sejuk Batu, taman wisata, dan kuliner Malang yang nyaman.",
      en: "Family getaway to cool Batu highlands, theme parks, and Malang favorites.",
    },
    imagePath: "/images/tours/malang.webp",
  },
  {
    id: "yogyakarta",
    region: "diy",
    name: { id: "Jogjakarta", en: "Jogjakarta" },
    placeName: "Jogjakarta, DI Yogyakarta",
    description: {
      id: "Nikmati suasana Malioboro, candi bersejarah, pantai selatan, dan kuliner khas Jogja.",
      en: "Enjoy Malioboro, historic temples, southern beaches, and iconic Jogja dining.",
    },
    imagePath: "/images/tours/yogyakarta.webp",
  },
  {
    id: "bandung",
    region: "jawa-barat",
    name: { id: "Bandung", en: "Bandung" },
    placeName: "Bandung, Jawa Barat",
    description: {
      id: "Perjalanan santai ke Lembang, Kawah Putih, wisata belanja, dan kuliner Bandung.",
      en: "Relaxed trip covering Lembang, Kawah Putih, shopping, and Bandung cafes.",
    },
    imagePath: "/images/tours/bandung.webp",
  },
  {
    id: "semarang",
    region: "jawa-tengah",
    name: { id: "Semarang", en: "Semarang" },
    placeName: "Semarang, Jawa Tengah",
    description: {
      id: "Kunjungi Kota Lama, Lawang Sewu, Sam Poo Kong, hingga perjalanan bisnis di Semarang.",
      en: "Visit Old Town, Lawang Sewu, Sam Poo Kong, or business destinations in Semarang.",
    },
    imagePath: "/images/tours/semarang.webp",
  },
  {
    id: "dieng",
    region: "jawa-tengah",
    name: { id: "Dieng", en: "Dieng" },
    placeName: "Dataran Tinggi Dieng, Jawa Tengah",
    description: {
      id: "Trip pegunungan sejuk ke Kawah Sikidang, Telaga Warna, dan sunrise Bukit Sikunir.",
      en: "Cool highland trip to Sikidang Crater, Telaga Warna, and Sikunir sunrise.",
    },
    imagePath: "/images/tours/dieng.webp",
  },
  {
    id: "solo",
    region: "jawa-tengah",
    name: { id: "Solo", en: "Solo" },
    placeName: "Surakarta, Jawa Tengah",
    description: {
      id: "Jelajahi keraton, kampung batik, dan wisata kuliner hangat di Kota Solo.",
      en: "Explore royal heritage, batik villages, and warm local food scenes in Solo.",
    },
    imagePath: "/images/tours/solo.webp",
  },
  {
    id: "lombok",
    region: "ntb",
    name: { id: "Lombok", en: "Lombok" },
    placeName: "Lombok, Nusa Tenggara Barat",
    description: {
      id: "Rencanakan wisata pantai eksotis, Mandalika, dan Gili di Pulau Lombok.",
      en: "Plan scenic beach, Mandalika, and Gili island getaways across Lombok.",
    },
    imagePath: "/images/tours/lombok.webp",
  },
  {
    id: "madura",
    region: "jawa-timur",
    name: { id: "Madura", en: "Madura" },
    placeName: "Madura, Jawa Timur",
    description: {
      id: "Wisata Bukit Jaddih, kuliner khas Madura, dan ziarah atau kunjungan keluarga lewat Suramadu.",
      en: "Visit Jaddih limestone cliffs, local culinary stops, and family trips across Suramadu.",
    },
    imagePath: "/images/tours/madura.webp",
  },
  {
    id: "labuanbajo",
    region: "ntt",
    name: { id: "Labuan Bajo", en: "Labuan Bajo" },
    placeName: "Labuan Bajo, Nusa Tenggara Timur",
    description: {
      id: "Konsultasi perjalanan wisata ke Labuan Bajo dan Taman Nasional Komodo.",
      en: "Custom trip coordination for Labuan Bajo and Komodo National Park.",
    },
    imagePath: "/images/tours/labuanbajo.webp",
  },
  {
    id: "banyuwangi",
    region: "jawa-timur",
    name: { id: "Banyuwangi", en: "Banyuwangi" },
    placeName: "Banyuwangi, Jawa Timur",
    description: {
      id: "Eksplorasi pantai, hutan De Djawatan, dan wisata alam ujung timur Pulau Jawa.",
      en: "Discover beaches, De Djawatan forest, and natural gems on East Java's eastern tip.",
    },
    imagePath: "/images/tours/banyuwangi.webp",
  },
  {
    id: "ijen",
    region: "jawa-timur",
    name: { id: "Ijen", en: "Ijen" },
    placeName: "Kawah Ijen, Jawa Timur",
    description: {
      id: "Perjalanan private ke Kawah Ijen untuk menyaksikan blue fire dan panorama kawah belerang.",
      en: "Private trip to Ijen Crater for blue fire views and dramatic volcanic scenery.",
    },
    imagePath: "/images/tours/ijen.webp",
  },
  {
    id: "bromo",
    region: "jawa-timur",
    name: { id: "Bromo", en: "Bromo" },
    placeName: "Gunung Bromo, Jawa Timur",
    description: {
      id: "Trip private sunrise Bromo atau 2H1M dengan jemputan fleksibel dari Surabaya, Sidoarjo, atau Juanda.",
      en: "Private Bromo sunrise or 2D1N trip with flexible pickup from Surabaya, Sidoarjo, or Juanda.",
    },
    imagePath: "/images/tours/bromo.webp",
  },
  {
    id: "karimunjawa",
    region: "jawa-tengah",
    name: { id: "Karimunjawa", en: "Karimunjawa" },
    placeName: "Karimunjawa, Jawa Tengah",
    description: {
      id: "Antar-jemput nyaman menuju Pelabuhan Jepara untuk liburan pulau Karimunjawa.",
      en: "Smooth overland transfer to Jepara port for your Karimunjawa island escape.",
    },
    imagePath: "/images/tours/karimunjawa.webp",
  },
  {
    id: "blitar",
    region: "jawa-timur",
    name: { id: "Blitar", en: "Blitar" },
    placeName: "Blitar, Jawa Timur",
    description: {
      id: "Kunjungan sejarah Makam Bung Karno, Candi Penataran, dan wisata keluarga di Blitar.",
      en: "Heritage stops at Bung Karno Memorial, Penataran Temple, and family spots in Blitar.",
    },
    imagePath: "/images/tours/blitar.webp",
  },
];

export type CustomDestinationKey =
  | "bromo"
  | "malang"
  | "ijen"
  | "yogyakarta"
  | "bali"
  | "other";
export type CustomDurationKey = "midnight" | "oneday" | "2d1n" | "3d2n";
export type CustomGroupSizeKey = "1-4" | "5-6" | "7-14" | "15+";
export type CustomPickupKey = "juanda" | "surabaya" | "sidoarjo" | "other";

export const CUSTOM_DESTINATIONS: readonly CustomDestinationKey[] = [
  "bromo",
  "malang",
  "ijen",
  "yogyakarta",
  "bali",
  "other",
];

export const CUSTOM_DURATIONS: readonly CustomDurationKey[] = [
  "midnight",
  "oneday",
  "2d1n",
  "3d2n",
];

export const CUSTOM_GROUP_SIZES: readonly CustomGroupSizeKey[] = [
  "1-4",
  "5-6",
  "7-14",
  "15+",
];

export const CUSTOM_PICKUPS: readonly CustomPickupKey[] = [
  "juanda",
  "surabaya",
  "sidoarjo",
  "other",
];

export function getRecommendedVehicle(
  groupSize: CustomGroupSizeKey,
  locale: Locale
): string {
  switch (groupSize) {
    case "1-4":
      return "Avanza / Innova Reborn";
    case "5-6":
      return "Innova Reborn / Zenix";
    case "7-14":
      return "Toyota Hiace";
    case "15+":
      return locale === "id"
        ? "Toyota Hiace / Isuzu Elf"
        : "Toyota Hiace / Isuzu Elf";
  }
}

export function buildBromoWhatsappUrl(locale: Locale): string {
  const message =
    locale === "id"
      ? "Halo Kak Yuly (Lily Global Travel), aku tertarik sama Paket Tour Bromo private. Boleh minta info jadwal dan estimasi tarifnya?"
      : "Hi Yuly (Lily Global Travel), I'm interested in the private Mount Bromo Tour Package. Could you share schedule options and rates?";

  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildTourWhatsappUrl(
  destination: TourDestination,
  locale: Locale
): string {
  const title = destination.name[locale];
  const message =
    locale === "id"
      ? `Halo Kak Yuly (Lily Global Travel), aku mau tanya paket wisata ke ${title}. Boleh info jadwal, pilihan armada, dan estimasi tarifnya?`
      : `Hi Yuly (Lily Global Travel), I'd love to ask about a tour package to ${title}. Could you share vehicle options, schedules, and rates?`;

  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildCustomTripWhatsappUrl(
  {
    destinationsText,
    durationText,
    groupSizeText,
    pickupText,
  }: {
    destinationsText: string;
    durationText: string;
    groupSizeText: string;
    pickupText: string;
  },
  locale: Locale
): string {
  const message =
    locale === "id"
      ? `Halo Kak Yuly (Lily Global Travel), aku mau konsultasi Custom Trip:\n- Destinasi: ${destinationsText}\n- Durasi: ${durationText}\n- Peserta: ${groupSizeText}\n- Titik jemput: ${pickupText}\nBoleh minta estimasi harga dan unit yang ready?`
      : `Hi Yuly (Lily Global Travel), I'd like to plan a Custom Trip:\n- Destinations: ${destinationsText}\n- Duration: ${durationText}\n- Group size: ${groupSizeText}\n- Pickup point: ${pickupText}\nCould you share estimated pricing and car availability?`;

  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
