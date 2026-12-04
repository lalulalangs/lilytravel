import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export type FleetVehicleType = "car" | "motorcycle";
export type FleetServiceMode = "self-drive" | "with-driver";
export type FleetCategoryBucket =
  | "all"
  | "mpv"
  | "ev"
  | "suv"
  | "hatchback"
  | "minibus"
  | "motor";
export type FleetTransmission = "automatic" | "manual" | "ev";
export type FleetSortOption = "featured" | "price-asc" | "price-desc";

export interface FleetVehicle {
  id: string;
  vehicleType: FleetVehicleType;
  name: string;
  bodyType: string;
  categoryBucket: Exclude<FleetCategoryBucket, "all">;
  transmission: FleetTransmission | null;
  seats: number;
  engineCc?: string;
  helmets?: number;
  isElectric?: boolean;
  priceIdr: number | null;
  withDriverPriceIdr?: number;
  driverOnly?: boolean;
  featured: boolean;
  imagePath: string;
  sourceImageName: string;
}

/**
 * Canonical 23-unit fleet dataset (20 cars + 3 motorcycles including preserved Honda Beat).
 * Featured 4 units appear on the homepage preview.
 */
export const FLEET_VEHICLES: readonly FleetVehicle[] = [
  {
    id: "avanza-fwd-matic",
    vehicleType: "car",
    name: "Avanza FWD Matic",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    priceIdr: 400000,
    featured: true,
    imagePath: "/images/fleet/Avanza-FWD-Matic.webp",
    sourceImageName: "Avanza-FWD-Matic.jpg",
  },
  {
    id: "grand-avanza-new-matic",
    vehicleType: "car",
    name: "Grand Avanza New Matic",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    priceIdr: 350000,
    featured: false,
    imagePath: "/images/fleet/Toyota-Grand-New-Avanza-Matic.webp",
    sourceImageName: "Toyota-Grand-New-Avanza-Matic.jpg",
  },
  {
    id: "xenia-matic",
    vehicleType: "car",
    name: "Xenia Matic",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    priceIdr: 350000,
    featured: false,
    imagePath: "/images/fleet/Daihatsu-Xenia-Matic.webp",
    sourceImageName: "Daihatsu-Xenia-Matic.jpg",
  },
  {
    id: "mobilio-matic",
    vehicleType: "car",
    name: "Mobilio Matic",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    priceIdr: 350000,
    featured: false,
    imagePath: "/images/fleet/Honda-Mobilio-Matic.webp",
    sourceImageName: "Honda-Mobilio-Matic.jpg",
  },
  {
    id: "brio",
    vehicleType: "car",
    name: "Brio",
    bodyType: "Hatchback",
    categoryBucket: "hatchback",
    transmission: null,
    seats: 5,
    priceIdr: 350000,
    featured: false,
    imagePath: "/images/fleet/Honda-Brio-RS.webp",
    sourceImageName: "Honda-Brio-RS.jpg",
  },
  {
    id: "ertiga-mt",
    vehicleType: "car",
    name: "Ertiga MT",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "manual",
    seats: 7,
    priceIdr: 350000,
    featured: false,
    imagePath: "/images/fleet/Suzuki-Ertiga-MT.webp",
    sourceImageName: "Suzuki-Ertiga-MT.jpg",
  },
  {
    id: "xpander-at",
    vehicleType: "car",
    name: "Xpander AT",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    priceIdr: 450000,
    featured: false,
    imagePath: "/images/fleet/Mitsubishi-Xpander-AT.webp",
    sourceImageName: "Mitsubishi-Xpander-AT.jpg",
  },
  {
    id: "new-yaris-at",
    vehicleType: "car",
    name: "New Yaris AT",
    bodyType: "Hatchback",
    categoryBucket: "hatchback",
    transmission: "automatic",
    seats: 5,
    priceIdr: 400000,
    featured: false,
    imagePath: "/images/fleet/Toyota-New-Yaris-AT.webp",
    sourceImageName: "Toyota-New-Yaris-AT.jpg",
  },
  {
    id: "innova-reborn",
    vehicleType: "car",
    name: "Innova Reborn",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: null,
    seats: 7,
    priceIdr: 550000,
    featured: true,
    imagePath: "/images/fleet/Toyota-Kijang-Innova-Reborn.webp",
    sourceImageName: "Toyota-Kijang-Innova-Reborn.jpg",
  },
  {
    id: "zenix-g-biasa",
    vehicleType: "car",
    name: "Zenix G Biasa",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    priceIdr: 600000,
    featured: false,
    imagePath: "/images/fleet/Toyota-Kijang-Innova-Zenix-G-Gasoline.webp",
    sourceImageName: "Toyota-Kijang-Innova-Zenix-G-Gasoline.jpg",
  },
  {
    id: "zenix-g-hybrid",
    vehicleType: "car",
    name: "Zenix G Hybrid",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    priceIdr: 700000,
    featured: true,
    imagePath: "/images/fleet/Zenix-G-Hybrid.webp",
    sourceImageName: "Zenix-G-Hybrid.jpg",
  },
  {
    id: "zenix-q",
    vehicleType: "car",
    name: "Zenix Q",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    // TODO(client-confirm): estimasi lepas kunci pasar SBY/MLG/SDA Rp850rb-1,15jt (umumnya terbatas/wajib sopir)
    priceIdr: 850000,
    featured: false,
    imagePath: "/images/fleet/Zenix-Q.webp",
    sourceImageName: "Zenix-Q.jpg",
  },
  {
    id: "denza-d9",
    vehicleType: "car",
    name: "Denza D9",
    bodyType: "Electric MPV",
    categoryBucket: "ev",
    transmission: "ev",
    seats: 7,
    isElectric: true,
    // TODO(client-confirm): estimasi dengan sopir pasar SBY/MLG/SDA Rp2,8jt-3jt (all-in Rp3,3jt-4jt); wajib sopir
    priceIdr: null,
    withDriverPriceIdr: 2800000,
    driverOnly: true,
    featured: true,
    imagePath: "/images/fleet/Denza-D9.webp",
    sourceImageName: "Denza-D9.jpg",
  },
  {
    id: "byd-m6",
    vehicleType: "car",
    name: "BYD M6",
    bodyType: "Electric MPV",
    categoryBucket: "ev",
    transmission: "ev",
    seats: 7,
    isElectric: true,
    // TODO(client-confirm): estimasi lepas kunci pasar SBY/MLG/SDA Rp750rb-1jt (syarat ketat)
    priceIdr: 750000,
    featured: false,
    imagePath: "/images/fleet/BYD-M6.webp",
    sourceImageName: "BYD-M6.jpg",
  },
  {
    id: "toyota-alphard-hybrid",
    vehicleType: "car",
    name: "Toyota Alphard Hybrid",
    bodyType: "Luxury MPV",
    categoryBucket: "mpv",
    transmission: "automatic",
    seats: 7,
    // TODO(client-confirm): estimasi dengan sopir pasar SBY/MLG/SDA Rp3,5jt-4,25jt (HEV 2024-2025); wajib sopir
    priceIdr: null,
    withDriverPriceIdr: 3500000,
    driverOnly: true,
    featured: false,
    imagePath: "/images/fleet/Alphard-Hybrid-Luxury-FC.webp",
    sourceImageName: "Alphard-Hybrid-Luxury-FC.jpg",
  },
  {
    id: "toyota-fortuner",
    vehicleType: "car",
    name: "Toyota Fortuner",
    bodyType: "SUV",
    categoryBucket: "suv",
    transmission: null,
    seats: 7,
    // TODO(client-confirm): estimasi lepas kunci pasar SBY/MLG/SDA Rp900rb-1,4jt (GR Sport/tahun muda)
    priceIdr: 1000000,
    featured: false,
    imagePath: "/images/fleet/Fortuner-GR-Sport.webp",
    sourceImageName: "Fortuner-GR-Sport.jpg",
  },
  {
    id: "mitsubishi-pajero-sport",
    vehicleType: "car",
    name: "Mitsubishi Pajero Sport",
    bodyType: "SUV",
    categoryBucket: "suv",
    transmission: null,
    seats: 7,
    // TODO(client-confirm): estimasi lepas kunci pasar SBY/MLG/SDA Rp900rb-1,35jt
    priceIdr: 1000000,
    featured: false,
    imagePath: "/images/fleet/Pajero-Sport.webp",
    sourceImageName: "Pajero-Sport.jpg",
  },
  {
    id: "hyundai-stargazer",
    vehicleType: "car",
    name: "Hyundai Stargazer",
    bodyType: "MPV",
    categoryBucket: "mpv",
    transmission: null,
    seats: 7,
    // TODO(client-confirm): estimasi lepas kunci pasar SBY/MLG/SDA Rp400rb-550rb; sejajar Xpander AT
    priceIdr: 450000,
    featured: false,
    imagePath: "/images/fleet/Hyundai-Stargazer.webp",
    sourceImageName: "Hyundai-Stargazer.jpg",
  },
  {
    id: "isuzu-elf",
    vehicleType: "car",
    name: "Isuzu Elf",
    bodyType: "Minibus",
    categoryBucket: "minibus",
    transmission: "manual",
    seats: 19,
    // TODO(client-confirm): estimasi dengan sopir pasar SBY/MLG/SDA Rp1jt-1,4jt (Elf Long 19 seat); wajib sopir
    priceIdr: null,
    withDriverPriceIdr: 1100000,
    driverOnly: true,
    featured: false,
    imagePath: "/images/fleet/Isuzu-Elf.webp",
    sourceImageName: "Isuzu-Elf.jpg",
  },
  {
    id: "toyota-hiace",
    vehicleType: "car",
    name: "Toyota Hiace",
    bodyType: "Minibus",
    categoryBucket: "minibus",
    transmission: "manual",
    seats: 15,
    // TODO(client-confirm): estimasi dengan sopir pasar SBY/MLG/SDA Rp900rb-1,4jt dalam kota / Rp1,3jt-1,6jt antar kota; wajib sopir
    priceIdr: null,
    withDriverPriceIdr: 1100000,
    driverOnly: true,
    featured: false,
    imagePath: "/images/fleet/Hiace-Commuter.webp",
    sourceImageName: "Hiace-Commuter.jpg",
  },
  {
    id: "honda-beat",
    vehicleType: "motorcycle",
    name: "Honda Beat",
    bodyType: "Scooter",
    categoryBucket: "motor",
    transmission: "automatic",
    seats: 2,
    engineCc: "110cc",
    helmets: 2,
    priceIdr: 90000,
    featured: false,
    imagePath: "/images/fleet/beat.webp",
    sourceImageName: "beat.webp",
  },
  {
    id: "honda-vario-150",
    vehicleType: "motorcycle",
    name: "Honda Vario 150",
    bodyType: "Scooter",
    categoryBucket: "motor",
    transmission: "automatic",
    seats: 2,
    // TODO(client-confirm): estimasi lepas kunci pasar SBY/MLG/SDA Rp90rb-110rb
    priceIdr: 100000,
    featured: false,
    imagePath: "/images/fleet/Honda-Vario-150.webp",
    sourceImageName: "Honda-Vario-150.jpg",
  },
  {
    id: "maxi",
    vehicleType: "motorcycle",
    name: "Maxi",
    bodyType: "Maxi Scooter",
    categoryBucket: "motor",
    transmission: "automatic",
    seats: 2,
    // TODO(client-confirm): estimasi lepas kunci pasar SBY/MLG/SDA Rp120rb-170rb (kelas PCX 160/NMAX)
    priceIdr: 140000,
    featured: false,
    imagePath: "/images/fleet/Honda-PCX.webp",
    sourceImageName: "Honda-PCX.jpg",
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
  if (mode === "with-driver" || vehicle.driverOnly) {
    return vehicle.withDriverPriceIdr ?? null;
  }
  return vehicle.priceIdr;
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
    if (mode === "with-driver" && vehicle.vehicleType !== "car") {
      return false;
    }
    if (category !== "all") {
      return vehicle.categoryBucket === category;
    }
    return true;
  });

  if (sort === "featured") {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    const priceA = getVehiclePrice(a, mode);
    const priceB = getVehiclePrice(b, mode);

    if (priceA === null && priceB === null) return 0;
    if (priceA === null) return 1;
    if (priceB === null) return -1;

    return sort === "price-asc" ? priceA - priceB : priceB - priceA;
  });
}
