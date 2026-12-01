import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, getDictionary, withLocalePath } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export default function manifest(): MetadataRoute.Manifest {
  const dict = getDictionary(DEFAULT_LOCALE);

  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: dict.seo.description,
    start_url: withLocalePath(DEFAULT_LOCALE),
    display: "standalone",
    background_color: "#0B0D10",
    theme_color: "#0B0D10",
    icons: [
      {
        src: siteConfig.iconPath,
        sizes: "256x256",
        type: "image/webp",
      },
    ],
  };
}
