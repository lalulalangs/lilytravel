import type { MetadataRoute } from "next";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  LOCALES,
  withLocalePath,
} from "@/lib/i18n";
import { staticRoutes } from "@/lib/seo/config";
import { toAbsoluteUrl } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return staticRoutes.flatMap((route) => {
    const languages: Record<string, string> = {};

    for (const locale of LOCALES) {
      languages[LOCALE_META[locale].hreflang] = toAbsoluteUrl(
        withLocalePath(locale, route.path)
      );
    }

    languages["x-default"] = toAbsoluteUrl(
      withLocalePath(DEFAULT_LOCALE, route.path)
    );

    return LOCALES.map((locale) => ({
      url: toAbsoluteUrl(withLocalePath(locale, route.path)),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages,
      },
    }));
  });
}
