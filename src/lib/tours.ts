import { formatIdr } from "@/lib/fleet";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export interface TourPackageItem {
  id: string;
  category: string;
  seats: number;
  unitInfo: string;
  priceIdr: number;
  placeName: string;
  duration: Record<Locale, string>;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
}

export const STANDARD_TOUR_PACKAGES: readonly TourPackageItem[] = [
  {
    id: "tour-city",
    category: "City Tour",
    seats: 6,
    unitInfo: "Avanza",
    priceIdr: 750000,
    placeName: "Surabaya & Sidoarjo",
    duration: { id: "10 jam", en: "10 hours" },
    name: { id: "Paket City Tour", en: "City Tour Package" },
    description: {
      id: "Keliling spot favorit Surabaya dan Sidoarjo tanpa ribet, sudah termasuk unit, sopir, dan BBM area kota.",
      en: "Explore Surabaya and Sidoarjo highlights effortlessly with car, driver, and city fuel included.",
    },
  },
  {
    id: "tour-fullday",
    category: "Full Day",
    seats: 6,
    unitInfo: "Innova Reborn",
    priceIdr: 950000,
    placeName: "Jawa Timur",
    duration: { id: "12 jam", en: "12 hours" },
    name: { id: "Paket Wisata Full Day", en: "Full Day Tour Package" },
    description: {
      id: "Jalan-jalan seharian lebih nyaman bareng keluarga untuk rute pantai atau perbukitan Jawa Timur.",
      en: "A relaxed full-day ride with family for coastal, highland, or scenic routes across East Java.",
    },
  },
  {
    id: "tour-2d1n",
    category: "Overnight",
    seats: 6,
    unitInfo: "Innova Zenix",
    priceIdr: 1950000,
    placeName: "Jawa Timur",
    duration: { id: "2H1M", en: "2D1N" },
    name: { id: "Paket Wisata 2H1M", en: "2D1N Tour Package" },
    description: {
      id: "Liburan dua hari satu malam dengan jadwal santai yang bisa disesuaikan sama destinasi pilihan kamu.",
      en: "Two-day, one-night getaway with flexible stops tailored to your wish list.",
    },
  },
  {
    id: "tour-group",
    category: "Group Tour",
    seats: 14,
    unitInfo: "Toyota Hiace",
    priceIdr: 1550000,
    placeName: "Jawa Timur",
    duration: { id: "12 jam", en: "12 hours" },
    name: { id: "Paket Rombongan Hiace", en: "Hiace Group Tour" },
    description: {
      id: "Pas buat rombongan kantor, komunitas, atau keluarga besar dengan kabin lega dan bagasi luas.",
      en: "Great for office outings, groups, or big families with roomy seating and luggage space.",
    },
  },
];

export type CustomDestinationKey =
  | "bromo"
  | "malang"
  | "ijen"
  | "surabaya"
  | "juanda"
  | "other";
export type CustomDurationKey = "midnight" | "oneday" | "2d1n" | "3d2n";
export type CustomGroupSizeKey = "1-4" | "5-6" | "7-14" | "15+";
export type CustomPickupKey = "juanda" | "surabaya" | "sidoarjo" | "other";

export const CUSTOM_DESTINATIONS: readonly CustomDestinationKey[] = [
  "bromo",
  "malang",
  "ijen",
  "surabaya",
  "juanda",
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
        ? "Toyota Hiace / Rombongan"
        : "Toyota Hiace / Group Fleet";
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
  pkg: TourPackageItem,
  locale: Locale
): string {
  const title = pkg.name[locale];
  const price = formatIdr(pkg.priceIdr);
  const message =
    locale === "id"
      ? `Halo Kak Yuly (Lily Global Travel), aku mau tanya tentang ${title} (${pkg.unitInfo}, mulai ${price} / paket). Boleh info jadwal dan detailnya?`
      : `Hi Yuly (Lily Global Travel), I'd love to ask about the ${title} (${pkg.unitInfo}, starting ${price} / package). Could you share the schedule and details?`;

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
