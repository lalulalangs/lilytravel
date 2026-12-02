import { formatIdr } from "@/lib/fleet";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export type TourPackageIcon = "map-pin" | "sun" | "calendar" | "users";

export interface TourPackageItem {
  id: string;
  icon: TourPackageIcon;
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
    icon: "map-pin",
    category: "City Tour",
    seats: 6,
    unitInfo: "Avanza",
    priceIdr: 750000,
    placeName: "Surabaya & Sidoarjo",
    duration: { id: "10 jam", en: "10 hours" },
    name: { id: "Paket City Tour", en: "City Tour Package" },
    description: {
      id: "Keliling destinasi favorit Surabaya dan Sidoarjo termasuk unit, sopir, dan BBM area kota.",
      en: "Explore Surabaya and Sidoarjo city highlights with vehicle, driver, and city fuel included.",
    },
  },
  {
    id: "tour-fullday",
    icon: "sun",
    category: "Full Day",
    seats: 6,
    unitInfo: "Innova Reborn",
    priceIdr: 950000,
    placeName: "Jawa Timur",
    duration: { id: "12 jam", en: "12 hours" },
    name: { id: "Paket Wisata Full Day", en: "Full Day Tour Package" },
    description: {
      id: "Perjalanan seharian nyaman untuk rute pantai, pegunungan, atau wisata keluarga Jawa Timur.",
      en: "Comfortable full-day trip for scenic coastal, highland, or family routes across East Java.",
    },
  },
  {
    id: "tour-2d1n",
    icon: "calendar",
    category: "Overnight",
    seats: 6,
    unitInfo: "Innova Zenix",
    priceIdr: 1950000,
    placeName: "Jawa Timur",
    duration: { id: "2H1M", en: "2D1N" },
    name: { id: "Paket Wisata 2H1M", en: "2D1N Tour Package" },
    description: {
      id: "Rute wisata dua hari satu malam dengan jadwal fleksibel sesuai destinasi pilihan Anda.",
      en: "Two-day, one-night itinerary with flexible stops tailored to your wish list.",
    },
  },
  {
    id: "tour-group",
    icon: "users",
    category: "Group Tour",
    seats: 14,
    unitInfo: "Toyota Hiace",
    priceIdr: 1550000,
    placeName: "Jawa Timur",
    duration: { id: "12 jam", en: "12 hours" },
    name: { id: "Paket Rombongan Hiace", en: "Hiace Group Tour" },
    description: {
      id: "Kabin lega dan bagasi luas untuk rombongan kantor, komunitas, atau keluarga besar.",
      en: "Spacious cabin and luggage room ideal for office outings, groups, or big families.",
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
      ? "Halo Yuly (Lily Global Travel), saya tertarik dengan Paket Tour Bromo private. Bisa info ketersediaan jadwal dan estimasi tarifnya?"
      : "Hello Yuly (Lily Global Travel), I am interested in the private Mount Bromo Tour Package. Could you share schedule availability and pricing?";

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
      ? `Halo Yuly (Lily Global Travel), saya tertarik dengan ${title} (${pkg.unitInfo}, mulai ${price} / paket). Bisa info jadwal dan detailnya?`
      : `Hello Yuly (Lily Global Travel), I am interested in the ${title} (${pkg.unitInfo}, starting ${price} / package). Could you share the schedule and details?`;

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
      ? `Halo Yuly (Lily Global Travel), saya ingin konsultasi Custom Trip:\n- Destinasi: ${destinationsText}\n- Durasi: ${durationText}\n- Peserta: ${groupSizeText}\n- Titik jemput: ${pickupText}\nMohon info estimasi harga dan ketersediaan armadanya.`
      : `Hello Yuly (Lily Global Travel), I would like to plan a Custom Trip:\n- Destinations: ${destinationsText}\n- Duration: ${durationText}\n- Group size: ${groupSizeText}\n- Pickup point: ${pickupText}\nPlease share estimated pricing and vehicle availability.`;

  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
