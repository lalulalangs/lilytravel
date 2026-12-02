import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/i18n";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://lilyglobaltravel.com";

export const siteConfig = {
  name: "Lily Global Travel",
  legalName: "CV Lily Global Group",
  shortName: "Lily Travel",
  url: rawSiteUrl.replace(/\/+$/, ""),
  logoPath: "/logo.webp",
  iconPath: "/icon.webp",
  defaultLocale: DEFAULT_LOCALE,
  locales: LOCALES,
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "",
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || "",
  },
  contact: {
    contactName: "Yuly",
    email: "lylytravel@gmail.com",
    telephone: "+62-822-4579-8889",
    telephones: [
      "+62-822-4579-8889",
      "+62-851-1995-7775",
      "+62-895-2332-0888",
    ] as const,
    displayPhones: [
      "0822-4579-8889",
      "0851-1995-7775",
      "0895-2332-0888",
    ] as const,
    whatsappUrl: "https://wa.me/6282245798889",
  },
  address: {
    full: "Wedoro Belahan No. 1, Waru, Sidoarjo, Jawa Timur",
    streetAddress: "Wedoro Belahan No. 1, Waru",
    addressLocality: "Sidoarjo",
    addressRegion: "Jawa Timur",
    addressCountry: "ID",
  },
  social: {
    instagram: "https://www.instagram.com/sewamobilsurabayalilyglobal/",
    instagramHandle: "@sewamobilsurabayalilyglobal",
  },
} as const;

export interface StaticRouteEntry {
  path: string;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
  priority: number;
  lastModified: string;
}

/**
 * Centralized list of public static routes for sitemap generation.
 * Add new page paths here (e.g. "/packages", "/about") without locale prefixes.
 */
export const staticRoutes: StaticRouteEntry[] = [
  {
    path: "",
    changeFrequency: "weekly",
    priority: 1.0,
    lastModified: "2026-12-01",
  },
  {
    path: "/armada",
    changeFrequency: "weekly",
    priority: 0.9,
    lastModified: "2026-12-02",
  },
  {
    path: "/paket-wisata",
    changeFrequency: "weekly",
    priority: 0.9,
    lastModified: "2026-12-02",
  },
  {
    path: "/layanan/sewa-mobil-surabaya",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/layanan/sewa-mobil-jawa-timur",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/layanan/sewa-mobil-malang",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/layanan/rental-mobil-tanpa-supir",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/paket-wisata/bromo",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/paket-wisata/ijen",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/paket-wisata/bali",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/paket-wisata/karimunjawa",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/paket-wisata/jogja",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/paket-wisata/bandung",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
  {
    path: "/paket-wisata/dieng",
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: "2026-12-02",
  },
];
