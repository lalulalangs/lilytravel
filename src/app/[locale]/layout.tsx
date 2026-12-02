import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import {
  buildTravelAgencyJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo/json-ld";
import { buildBaseMetadata } from "@/lib/seo/metadata";
import "../globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const switzer = localFont({
  src: "../fonts/Switzer-Medium.woff2",
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-switzer",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  return buildBaseMetadata(locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${geist.variable} ${switzer.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <JsonLd data={buildTravelAgencyJsonLd(locale)} />
        <JsonLd data={buildWebSiteJsonLd(locale)} />
        {children}
      </body>
    </html>
  );
}
