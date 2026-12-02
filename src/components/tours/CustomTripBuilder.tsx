"use client";

import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  buildCustomTripWhatsappUrl,
  CUSTOM_DESTINATIONS,
  CUSTOM_DURATIONS,
  CUSTOM_GROUP_SIZES,
  CUSTOM_PICKUPS,
  getRecommendedVehicle,
  type CustomDestinationKey,
  type CustomDurationKey,
  type CustomGroupSizeKey,
  type CustomPickupKey,
} from "@/lib/tours";

interface CustomTripBuilderProps {
  locale: Locale;
}

export function CustomTripBuilder({ locale }: CustomTripBuilderProps) {
  const dict = getDictionary(locale);
  const copy = dict.tours.customTrip;

  const [destinations, setDestinations] = useState<CustomDestinationKey[]>([
    "bromo",
  ]);
  const [duration, setDuration] = useState<CustomDurationKey>("oneday");
  const [groupSize, setGroupSize] = useState<CustomGroupSizeKey>("1-4");
  const [pickup, setPickup] = useState<CustomPickupKey>("juanda");

  const toggleDestination = (dest: CustomDestinationKey) => {
    setDestinations((prev) => {
      if (prev.includes(dest)) {
        return prev.length > 1 ? prev.filter((item) => item !== dest) : prev;
      }
      return [...prev, dest];
    });
  };

  const destinationsText = destinations
    .map((key) => copy.destinations[key])
    .join(", ");
  const durationText = copy.durations[duration];
  const groupSizeText = copy.groupSizes[groupSize];
  const pickupText = copy.pickups[pickup];
  const recommendedVehicle = getRecommendedVehicle(groupSize, locale);

  const whatsappHref = buildCustomTripWhatsappUrl(
    {
      destinationsText,
      durationText,
      groupSizeText,
      pickupText,
    },
    locale
  );

  return (
    <section
      id="custom-trip"
      aria-labelledby="custom-trip-heading"
      className="border-y border-border bg-card py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2
            id="custom-trip-heading"
            className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
          >
            {copy.heading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-10">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-foreground">
                {copy.destinationLabel}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {CUSTOM_DESTINATIONS.map((dest) => {
                  const selected = destinations.includes(dest);
                  return (
                    <button
                      key={dest}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleDestination(dest)}
                      className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-[border-color,background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        selected
                          ? "border-primary bg-primary/12 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span>{copy.destinations[dest]}</span>
                      <Check
                        className={`size-4 shrink-0 transition-opacity duration-200 ${
                          selected ? "opacity-100 text-primary" : "opacity-0"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="custom-trip-duration"
                  className="block text-sm font-semibold text-foreground"
                >
                  {copy.durationLabel}
                </label>
                <select
                  id="custom-trip-duration"
                  value={duration}
                  onChange={(e) =>
                    setDuration(e.target.value as CustomDurationKey)
                  }
                  className="mt-2 h-11 w-full rounded-lg border border-muted-foreground/45 bg-background px-3.5 text-sm text-foreground transition-[border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {CUSTOM_DURATIONS.map((dur) => (
                    <option key={dur} value={dur}>
                      {copy.durations[dur]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-trip-pax"
                  className="block text-sm font-semibold text-foreground"
                >
                  {copy.paxLabel}
                </label>
                <select
                  id="custom-trip-pax"
                  value={groupSize}
                  onChange={(e) =>
                    setGroupSize(e.target.value as CustomGroupSizeKey)
                  }
                  className="mt-2 h-11 w-full rounded-lg border border-muted-foreground/45 bg-background px-3.5 text-sm text-foreground transition-[border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {CUSTOM_GROUP_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {copy.groupSizes[size]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-trip-pickup"
                  className="block text-sm font-semibold text-foreground"
                >
                  {copy.pickupLabel}
                </label>
                <select
                  id="custom-trip-pickup"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value as CustomPickupKey)}
                  className="mt-2 h-11 w-full rounded-lg border border-muted-foreground/45 bg-background px-3.5 text-sm text-foreground transition-[border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {CUSTOM_PICKUPS.map((loc) => (
                    <option key={loc} value={loc}>
                      {copy.pickups[loc]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-6 border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-foreground">
                {copy.summaryHeading}
              </h3>

              <dl className="space-y-3 text-sm">
                <div className="flex flex-col gap-0.5 border-b border-border pb-2.5">
                  <dt className="text-muted-foreground">
                    {copy.destinationLabel}
                  </dt>
                  <dd className="font-medium text-foreground">
                    {destinationsText}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-border pb-2.5">
                  <dt className="text-muted-foreground">{copy.durationLabel}</dt>
                  <dd className="font-medium text-foreground">{durationText}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-border pb-2.5">
                  <dt className="text-muted-foreground">{copy.paxLabel}</dt>
                  <dd className="font-medium text-foreground">
                    {groupSizeText}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-border pb-2.5">
                  <dt className="text-muted-foreground">{copy.pickupLabel}</dt>
                  <dd className="font-medium text-foreground">{pickupText}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">
                    {copy.recommendedVehicleLabel}
                  </dt>
                  <dd className="font-medium text-primary">
                    {recommendedVehicle}
                  </dd>
                </div>
              </dl>
            </div>

            <Button
              asChild
              size="lg"
              className="h-11 w-full rounded-full px-6 text-sm font-semibold"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <span>{copy.cta}</span>
                <ChevronRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </aside>
        </div>
      </div>
    </section>
  );
}
