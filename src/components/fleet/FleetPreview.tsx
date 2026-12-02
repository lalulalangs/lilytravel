"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Bike, Car, ChevronRight } from "lucide-react";
import { FleetCard } from "@/components/fleet/FleetCard";
import { Button } from "@/components/ui/button";
import type {
  FleetServiceMode,
  FleetVehicle,
  FleetVehicleType,
} from "@/lib/fleet";
import { getDictionary, withLocalePath, type Locale } from "@/lib/i18n";

interface FleetPreviewProps {
  locale: Locale;
  vehicles: readonly FleetVehicle[];
  totalCount?: number;
}

const SERVICE_MODES: FleetServiceMode[] = ["self-drive", "with-driver"];

export function FleetPreview({
  locale,
  vehicles,
  totalCount,
}: FleetPreviewProps) {
  const dict = getDictionary(locale);
  const [mode, setMode] = useState<FleetServiceMode>("self-drive");
  const [vehicleType, setVehicleType] = useState<FleetVehicleType>("car");
  const carouselRef = useRef<HTMLDivElement>(null);

  const resetScroll = () => {
    carouselRef.current?.scrollTo({ left: 0, behavior: "instant" });
  };

  const handleModeChange = (nextMode: FleetServiceMode) => {
    setMode(nextMode);
    if (nextMode === "with-driver") {
      setVehicleType("car");
    }
    resetScroll();
  };

  const handleVehicleTypeChange = (nextType: FleetVehicleType) => {
    setVehicleType(nextType);
    resetScroll();
  };

  const displayedVehicles = vehicles.filter((vehicle) => {
    if (mode === "with-driver") {
      return vehicle.featured && vehicle.vehicleType === "car";
    }
    if (vehicleType === "motorcycle") {
      return vehicle.vehicleType === "motorcycle";
    }
    return vehicle.vehicleType === "car" && vehicle.featured;
  });

  const noteText =
    mode === "with-driver"
      ? dict.fleet.previewNoteWithDriver
      : vehicleType === "motorcycle"
        ? dict.fleet.previewNoteMotor
        : dict.fleet.previewNoteSelfDrive;

  return (
    <section
      id="armada"
      aria-labelledby="fleet-preview-heading"
      className="mx-auto w-full max-w-6xl px-6 pt-4 pb-20"
    >
      <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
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

        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
          {mode === "self-drive" && (
            <div
              role="radiogroup"
              aria-label={dict.fleet.vehicleTypeAria}
              className="inline-flex w-full shrink-0 rounded-full border border-border bg-card p-1 sm:w-auto"
            >
              <button
                type="button"
                role="radio"
                aria-checked={vehicleType === "car"}
                onClick={() => handleVehicleTypeChange("car")}
                className={`inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:flex-initial ${
                  vehicleType === "car"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Car className="size-4 shrink-0" aria-hidden="true" />
                <span>{dict.fleet.vehicleTypes.car}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={vehicleType === "motorcycle"}
                onClick={() => handleVehicleTypeChange("motorcycle")}
                className={`inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:flex-initial ${
                  vehicleType === "motorcycle"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Bike className="size-4 shrink-0" aria-hidden="true" />
                <span>{dict.fleet.vehicleTypes.motorcycle}</span>
              </button>
            </div>
          )}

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
      </div>

      <div
        ref={carouselRef}
        className="mt-8 -mx-6 flex gap-4 overflow-x-auto px-6 pb-2 snap-x snap-mandatory scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
      >
        {displayedVehicles.map((vehicle) => (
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
        <p className="text-sm text-muted-foreground">{noteText}</p>

        <Button
          asChild
          variant="outline"
          className="h-10 shrink-0 rounded-full border-border bg-transparent px-6 text-sm text-foreground hover:bg-secondary"
        >
          <Link href={withLocalePath(locale, "/armada")}>
            <span>
              {dict.fleet.seeAllCta} ({totalCount ?? vehicles.length})
            </span>
            <ChevronRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
