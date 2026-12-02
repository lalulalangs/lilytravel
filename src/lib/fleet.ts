import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export type FleetVehicleType = "car" | "motorcycle";
export type FleetServiceMode = "self-drive" | "with-driver";
export type FleetCategoryBucket =
  | "all"
  | "mpv"
  | "suv"
  | "sedan-hatch"
  | "motor";
export type FleetTransmission = "auto-manual" | "automatic" | "manual";
export type FleetSortOption = "featured" | "price-asc" | "price-desc";

export interface FleetVehicle {
  id: string;
  vehicleType: FleetVehicleType;
  name: string;
  bodyType: string;
  categoryBucket: Exclude<FleetCategoryBucket, "all">;
  transmission: FleetTransmission;
  withDriverTransmission?: FleetTransmission;
  seats?: number;
  luggage?: number;
  engineCc?: string;
  helmets?: number;
  selfDrivePriceIdr: number;
  withDriverPriceIdr: number | null;
  featured: boolean;
  imagePath: string;
}

/**
 * Canonical 10-unit fleet dataset (9 cars + Honda Beat motorcycle).
 * First 4 featured entries match the 4 cars priced for both self-drive and with-driver.
 */
export const FLEET_VEHICLES: readonly FleetVehicle[] = [
  {
    id: "toyota-avanza",
    vehicleType: "car",
    name: "Toyota Avanza",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "auto-manual",
    withDriverTransmission: "automatic",
    seats: 7,
    luggage: 2,
    selfDrivePriceIdr: 400000,
    withDriverPriceIdr: 650000,
    featured: true,
    imagePath: "/images/fleet/avanza.webp",
  },
  {
    id: "innova-reborn",
    vehicleType: "car",
    name: "Innova Reborn",
    bodyType: "Minivan",
    categoryBucket: "mpv",
    transmission: "manual",
    withDriverTransmission: "automatic",
    seats: 7,
    luggage: 3,
    selfDrivePriceIdr: 550000,
    withDriverPriceIdr: 850000,
    featured: true,
    imagePath: "/images/fleet/reborn.webp",
  },
  {
    id: "innova-zenix",
    vehicleType: "car",
    name: "Innova Zenix",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "auto-manual",
    withDriverTransmission: "automatic",
    seats: 7,
    luggage: 3,
    selfDrivePriceIdr: 750000,
    withDriverPriceIdr: 1050000,
    featured: true,
    imagePath: "/images/fleet/zenix.webp",
  },
  {
    id: "alphard",
    vehicleType: "car",
    name: "Alphard",
    bodyType: "Minivan",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    luggage: 4,
    selfDrivePriceIdr: 1850000,
    withDriverPriceIdr: 2250000,
    featured: true,
    imagePath: "/images/fleet/alphard.webp",
  },
  {
    id: "toyota-yaris",
    vehicleType: "car",
    name: "Toyota Yaris",
    bodyType: "Hatchback",
    categoryBucket: "sedan-hatch",
    transmission: "auto-manual",
    seats: 5,
    luggage: 2,
    selfDrivePriceIdr: 450000,
    withDriverPriceIdr: null,
    featured: false,
    imagePath: "/images/fleet/yaris.webp",
  },
  {
    id: "terios",
    vehicleType: "car",
    name: "Terios",
    bodyType: "SUV",
    categoryBucket: "suv",
    transmission: "auto-manual",
    seats: 7,
    luggage: 2,
    selfDrivePriceIdr: 450000,
    withDriverPriceIdr: null,
    featured: false,
    imagePath: "/images/fleet/terios.webp",
  },
  {
    id: "toyota-fortuner",
    vehicleType: "car",
    name: "Toyota Fortuner",
    bodyType: "SUV",
    categoryBucket: "suv",
    transmission: "automatic",
    seats: 7,
    luggage: 3,
    selfDrivePriceIdr: 1150000,
    withDriverPriceIdr: null,
    featured: false,
    imagePath: "/images/fleet/fortuner.webp",
  },
  {
    id: "camry",
    vehicleType: "car",
    name: "Camry",
    bodyType: "Sedan",
    categoryBucket: "sedan-hatch",
    transmission: "automatic",
    seats: 5,
    luggage: 3,
    selfDrivePriceIdr: 1250000,
    withDriverPriceIdr: null,
    featured: false,
    imagePath: "/images/fleet/camry.webp",
  },
  {
    id: "lexus-nx-300",
    vehicleType: "car",
    name: "Lexus NX - 300",
    bodyType: "SUV",
    categoryBucket: "suv",
    transmission: "automatic",
    seats: 5,
    luggage: 3,
    selfDrivePriceIdr: 1650000,
    withDriverPriceIdr: null,
    featured: false,
    imagePath: "/images/fleet/lexus.webp",
  },
  {
    id: "honda-beat",
    vehicleType: "motorcycle",
    name: "Honda Beat",
    bodyType: "Scooter",
    categoryBucket: "motor",
    transmission: "automatic",
    engineCc: "110cc",
    helmets: 2,
    selfDrivePriceIdr: 90000,
    withDriverPriceIdr: null,
    featured: false,
    imagePath: "/images/fleet/beat.webp",
  },
];

/**
 * Formats integer IDR amounts deterministically without locale runtime variance.
 */
export function formatIdr(amount: number): string {
  const formatted = Math.trunc(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp ${formatted}`;
}

export function getVehiclePrice(
  vehicle: FleetVehicle,
  mode: FleetServiceMode
): number | null {
  return mode === "with-driver"
    ? vehicle.withDriverPriceIdr
    : vehicle.selfDrivePriceIdr;
}

export function getVehicleTransmission(
  vehicle: FleetVehicle,
  mode: FleetServiceMode
): FleetTransmission {
  if (mode === "with-driver" && vehicle.withDriverTransmission) {
    return vehicle.withDriverTransmission;
  }
  return vehicle.transmission;
}

export function buildFleetWhatsappUrl(
  vehicleName: string,
  mode: FleetServiceMode,
  locale: Locale
): string {
  const modeLabel =
    locale === "id"
      ? mode === "with-driver"
        ? "Dengan Sopir"
        : "Lepas Kunci"
      : mode === "with-driver"
        ? "With Driver"
        : "Self-Drive";

  const message =
    locale === "id"
      ? `Halo Kak Yuly (Lily Global Travel), aku mau tanya ketersediaan sewa ${vehicleName} (${modeLabel}).`
      : `Hi Yuly (Lily Global Travel), I'd love to check availability for ${vehicleName} (${modeLabel}).`;

  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function filterAndSortFleet(
  vehicles: readonly FleetVehicle[],
  {
    mode,
    category,
    sort,
  }: {
    mode: FleetServiceMode;
    category: FleetCategoryBucket;
    sort: FleetSortOption;
  }
): FleetVehicle[] {
  const filtered = vehicles.filter((vehicle) => {
    if (getVehiclePrice(vehicle, mode) === null) return false;
    if (mode === "self-drive" && category !== "all") {
      return vehicle.categoryBucket === category;
    }
    return true;
  });

  if (sort === "featured") {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    const priceA = getVehiclePrice(a, mode) ?? 0;
    const priceB = getVehiclePrice(b, mode) ?? 0;
    return sort === "price-asc" ? priceA - priceB : priceB - priceA;
  });
}
