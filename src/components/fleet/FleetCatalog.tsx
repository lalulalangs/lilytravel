"use client";

import { useState } from "react";
import Link from "next/link";
import { Bike, ChevronRight, Zap } from "lucide-react";
import { FleetCard } from "@/components/fleet/FleetCard";
import { Button } from "@/components/ui/button";
import {
  filterAndSortFleet,
  type FleetCategoryBucket,
  type FleetServiceMode,
  type FleetSortOption,
  type FleetVehicle,
} from "@/lib/fleet";
import { getDictionary, withLocalePath, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/config";

interface FleetCatalogProps {
  locale: Locale;
  vehicles: readonly FleetVehicle[];
}

const SERVICE_MODES: FleetServiceMode[] = ["self-drive", "with-driver"];
const ALL_CATEGORIES: FleetCategoryBucket[] = [
  "all",
  "mpv",
  "ev",
  "suv",
  "hatchback",
  "minibus",
  "motor",
];
const CAR_CATEGORIES: FleetCategoryBucket[] = [
  "all",
  "mpv",
  "ev",
  "suv",
  "hatchback",
  "minibus",
];

export function FleetCatalog({ locale, vehicles }: FleetCatalogProps) {
  const dict = getDictionary(locale);
  const [mode, setMode] = useState<FleetServiceMode>("self-drive");
  const [category, setCategory] = useState<FleetCategoryBucket>("all");
  const [sort, setSort] = useState<FleetSortOption>("featured");

  const selfDriveCount = vehicles.length;
  const withDriverCount = vehicles.filter(
    (v) => v.vehicleType === "car"
  ).length;

  const visibleVehicles = filterAndSortFleet(vehicles, {
    mode,
    category,
    sort,
  });

  const handleModeChange = (nextMode: FleetServiceMode) => {
    setMode(nextMode);
    if (nextMode === "with-driver" && category === "motor") {
      setCategory("all");
    }
  };

  const categoryBuckets =
    mode === "with-driver" ? CAR_CATEGORIES : ALL_CATEGORIES;

  const inquiryHref = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    dict.fleet.inquiryWhatsappText
  )}`;

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="radiogroup"
          aria-label={dict.fleet.serviceToggleAria}
          className="inline-flex w-full rounded-full border border-border bg-card p-1 sm:w-auto"
        >
          {SERVICE_MODES.map((serviceMode) => {
            const active = mode === serviceMode;
            const count =
              serviceMode === "self-drive" ? selfDriveCount : withDriverCount;
            return (
              <button
                key={serviceMode}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleModeChange(serviceMode)}
                className={`min-h-9 flex-1 rounded-full px-4 py-1.5 text-sm font-medium transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:flex-initial ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {dict.fleet.serviceModes[serviceMode]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <label
            htmlFor="fleet-sort-select"
            className="text-sm text-muted-foreground"
          >
            {dict.fleet.sortLabel}
          </label>
          <select
            id="fleet-sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as FleetSortOption)}
            className="h-10 rounded-full border border-muted-foreground/45 bg-card px-4 text-sm text-foreground transition-[border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="featured">{dict.fleet.sortOptions.featured}</option>
            <option value="price-asc">
              {dict.fleet.sortOptions["price-asc"]}
            </option>
            <option value="price-desc">
              {dict.fleet.sortOptions["price-desc"]}
            </option>
          </select>
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label={dict.fleet.categoryFilterAria}
        className="mt-4 flex items-center gap-1 overflow-x-auto border-b border-border pb-px [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categoryBuckets.map((bucket) => {
          const active = category === bucket;
          const isEvBucket = bucket === "ev";
          return (
            <button
              key={bucket}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setCategory(bucket)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-sm font-medium transition-[border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active
                  ? isEvBucket
                    ? "border-sky-400 text-sky-400"
                    : "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {isEvBucket && (
                <Zap
                  className="size-3.5 shrink-0 fill-current text-sky-400"
                  aria-hidden="true"
                />
              )}
              {bucket === "motor" && (
                <Bike className="size-4 shrink-0" aria-hidden="true" />
              )}
              <span>{dict.fleet.categories[bucket]}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {visibleVehicles.map((vehicle, index) => (
          <FleetCard
            key={vehicle.id}
            vehicle={vehicle}
            locale={locale}
            mode={mode}
            preloadImage={index < 3}
            compactMobile
            imageSizes="(max-width: 639px) 44vw, (max-width: 1023px) 46vw, 360px"
          />
        ))}
      </div>

      <section
        aria-labelledby="pricing-clarity-heading"
        className="mt-14 grid grid-cols-1 gap-6 border-t border-border pt-12 md:grid-cols-[1fr_1.6fr] md:gap-10"
      >
        <div className="space-y-3">
          <h2
            id="pricing-clarity-heading"
            className="text-2xl font-semibold tracking-[-0.02em] text-foreground"
          >
            {dict.fleet.clarityTitle}
          </h2>
          <p className="text-sm text-muted-foreground">
            {dict.fleet.toursCrossLinkPrompt}{" "}
            <Link
              href={withLocalePath(locale, "/paket-wisata")}
              className="font-medium text-primary hover:underline"
            >
              {dict.fleet.toursCrossLinkLabel}
            </Link>
          </p>
        </div>

        <ul className="space-y-3 text-base leading-relaxed text-muted-foreground">
          {dict.fleet.clarityPoints.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-border pt-12 sm:flex-row sm:items-center">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
            {dict.fleet.inquiryTitle}
          </h2>
          <p className="text-base text-muted-foreground">
            {dict.fleet.inquirySubtitle}
          </p>
        </div>

        <Button
          asChild
          size="lg"
          className="h-11 shrink-0 rounded-full px-6 text-sm font-semibold"
        >
          <a href={inquiryHref} target="_blank" rel="noopener noreferrer">
            <span>{dict.fleet.inquiryCta}</span>
            <ChevronRight className="size-4" aria-hidden="true" />
          </a>
        </Button>
      </section>
    </div>
  );
}
