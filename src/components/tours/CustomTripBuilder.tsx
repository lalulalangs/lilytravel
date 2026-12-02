"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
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
      className="mt-14 rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="max-w-2xl">
        <h2
          id="custom-trip-heading"
          className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
        >
          {copy.heading}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground">
          {copy.subtitle}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold text-foreground">
              {copy.destinationLabel}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CUSTOM_DESTINATIONS.map((dest) => {
                const selected = destinations.includes(dest);
                return (
                  <button
                    key={dest}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleDestination(dest)}
                    className={`min-h-9 rounded-full border px-4 py-1.5 text-sm font-medium transition-[border-color,background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      selected
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {copy.destinations[dest]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">
              {copy.durationLabel}
            </p>
            <div
              role="radiogroup"
              aria-label={copy.durationLabel}
              className="mt-3 flex flex-wrap gap-2"
            >
              {CUSTOM_DURATIONS.map((dur) => {
                const active = duration === dur;
                return (
                  <button
                    key={dur}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setDuration(dur)}
                    className={`min-h-9 rounded-full border px-4 py-1.5 text-sm font-medium transition-[border-color,background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {copy.durations[dur]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">
              {copy.paxLabel}
            </p>
            <div
              role="radiogroup"
              aria-label={copy.paxLabel}
              className="mt-3 flex flex-wrap gap-2"
            >
              {CUSTOM_GROUP_SIZES.map((size) => {
                const active = groupSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setGroupSize(size)}
                    className={`min-h-9 rounded-full border px-4 py-1.5 text-sm font-medium transition-[border-color,background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {copy.groupSizes[size]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">
              {copy.pickupLabel}
            </p>
            <div
              role="radiogroup"
              aria-label={copy.pickupLabel}
              className="mt-3 flex flex-wrap gap-2"
            >
              {CUSTOM_PICKUPS.map((loc) => {
                const active = pickup === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPickup(loc)}
                    className={`min-h-9 rounded-full border px-4 py-1.5 text-sm font-medium transition-[border-color,background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {copy.pickups[loc]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-secondary/40 p-6">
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
                <dd className="font-medium text-foreground">{groupSizeText}</dd>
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
    </section>
  );
}
