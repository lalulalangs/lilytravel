import { ImageResponse } from "next/og";
import {
  DEFAULT_LOCALE,
  getDictionary,
  isValidLocale,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

export const alt = siteConfig.name;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #0B0D10 0%, #14171D 60%, #1E242E 100%)",
          color: "#F3F4F6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid #262B36",
              background: "#14171D",
              color: "#D4A853",
              fontSize: "20px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.legalName}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "#D4A853",
              fontWeight: 600,
            }}
          >
            {locale.toUpperCase()}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              lineHeight: 1.4,
              color: "#9CA3AF",
              maxWidth: "960px",
            }}
          >
            {dict.home.heroSubtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "22px",
            color: "#9CA3AF",
          }}
        >
          {siteConfig.address.full}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
