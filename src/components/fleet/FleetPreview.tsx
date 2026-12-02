"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FleetCard } from "@/components/fleet/FleetCard";
import { Button } from "@/components/ui/button";
import type { FleetServiceMode, FleetVehicle } from "@/lib/fleet";
import { getDictionary, withLocalePath, type Locale } from "@/lib/i18n";

interface FleetPreviewProps {
  locale: Locale;
  vehicles: readonly FleetVehicle[];
  totalCount: number;
}

const SERVICE_MODES: FleetServiceMode[] = ["self-drive", "with-driver"];

export function FleetPreview({
  locale,
  vehicles,
  totalCount,
}: FleetPreviewProps) {
  const dict = getDictionary(locale);
  const [mode, setMode] = useState<FleetServiceMode>("self-drive");
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleModeChange = (nextMode: FleetServiceMode) => {
    setMode(nextMode);
    carouselRef.current?.scrollTo({ left: 0, behavior: "instant" });
  };

  return (
    <section
      id="armada"
      aria-labelledby="fleet-preview-heading"
      className="mx-auto w-full max-w-6xl px-6 pt-4 pb-20"
    >
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <h2
            id="fleet-preview-heading"
            className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
          >
            {dict.fleet.previewHeading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-base text-muted-foreground sm:text-lg">
            {dict.fleet.previewSubtitle}
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label={dict.fleet.serviceToggleAria}
          className="inline-flex w-full shrink-0 rounded-full border border-border bg-card p-1 sm:w-auto"
        >
          {SERVICE_MODES.map((serviceMode) => {
            const active = mode === serviceMode;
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
                {dict.fleet.serviceModes[serviceMode]}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={carouselRef}
        className="mt-8 -mx-6 flex gap-4 overflow-x-auto px-6 pb-2 snap-x snap-mandatory scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
      >
        {vehicles.map((vehicle) => (
          <FleetCard
            key={vehicle.id}
            vehicle={vehicle}
            locale={locale}
            mode={mode}
            imageSizes="(max-width: 639px) 82vw, (max-width: 1023px) 46vw, 270px"
            className="w-[82%] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink"
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">
          {mode === "self-drive"
            ? dict.fleet.previewNoteSelfDrive
            : dict.fleet.previewNoteWithDriver}
        </p>

        <Button
          asChild
          variant="outline"
          className="h-10 shrink-0 rounded-full border-border bg-transparent px-6 text-sm text-foreground hover:bg-secondary"
        >
          <Link href={withLocalePath(locale, "/armada")}>
            <span>
              {dict.fleet.seeAllCta} ({totalCount})
            </span>
            <ChevronRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
