import Image from "next/image";
import { Briefcase, ChevronRight, Gauge, Settings2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  buildFleetWhatsappUrl,
  formatIdr,
  getVehiclePrice,
  getVehicleTransmission,
  type FleetServiceMode,
  type FleetVehicle,
} from "@/lib/fleet";
import { getDictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface FleetCardProps {
  vehicle: FleetVehicle;
  locale: Locale;
  mode: FleetServiceMode;
  imageSizes: string;
  preloadImage?: boolean;
  showDriverHint?: boolean;
  compactMobile?: boolean;
  className?: string;
}

export function FleetCard({
  vehicle,
  locale,
  mode,
  imageSizes,
  preloadImage = false,
  showDriverHint = false,
  compactMobile = false,
  className,
}: FleetCardProps) {
  const dict = getDictionary(locale);
  const price = getVehiclePrice(vehicle, mode);

  if (price === null) {
    return null;
  }

  const transmission = getVehicleTransmission(vehicle, mode);
  const transmissionLabel = dict.fleet.transmissions[transmission];
  const whatsappHref = buildFleetWhatsappUrl(vehicle.name, mode, locale);

  return (
    <Card
      className={cn(
        "group flex flex-col gap-0 overflow-hidden rounded-xl border border-border bg-card py-0 ring-0 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary/40",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-[#E5E7EB]">
        <span
          className={cn(
            "absolute z-10 rounded-full border border-white/10 bg-[#0B0D10]/80 font-medium text-[#F3F4F6] backdrop-blur-sm",
            compactMobile
              ? "top-2 left-2 px-2 py-0.5 text-xs sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-sm"
              : "top-3 left-3 px-3 py-1 text-sm"
          )}
        >
          {vehicle.bodyType}
        </span>

        <Image
          src={vehicle.imagePath}
          alt={`${vehicle.name} - ${dict.fleet.card.imageAltSuffix}`}
          fill
          preload={preloadImage}
          sizes={imageSizes}
          className="object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(11,13,16,0.16)_100%)]"
        />
      </div>

      <CardContent
        className={cn(
          "flex flex-1 flex-col justify-between",
          compactMobile ? "gap-3 p-3 sm:gap-4 sm:p-5" : "gap-4 p-5"
        )}
      >
        <div className={compactMobile ? "space-y-1.5 sm:space-y-2.5" : "space-y-2.5"}>
          <h3
            className={cn(
              "font-semibold leading-snug text-foreground",
              compactMobile ? "text-sm sm:text-base" : "text-base"
            )}
          >
            {vehicle.name}
          </h3>

          <div
            className={cn(
              "flex items-center gap-1.5 text-muted-foreground",
              compactMobile ? "text-xs sm:gap-2 sm:text-sm" : "gap-2 text-sm"
            )}
          >
            <Settings2 className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
            <span>{transmissionLabel}</span>
          </div>

          <div
            className={cn(
              "flex flex-wrap items-center text-muted-foreground",
              compactMobile
                ? "gap-x-2.5 gap-y-1 text-xs sm:gap-x-4 sm:text-sm"
                : "gap-4 text-sm"
            )}
          >
            {vehicle.vehicleType === "motorcycle" ? (
              <>
                {vehicle.engineCc && (
                  <span className="inline-flex items-center gap-1 sm:gap-1.5">
                    <Gauge
                      className="size-3.5 shrink-0 sm:size-4"
                      aria-hidden="true"
                    />
                    <span>{vehicle.engineCc}</span>
                  </span>
                )}
                {vehicle.helmets !== undefined && (
                  <span>
                    {vehicle.helmets} {dict.fleet.card.helmetsUnit}
                  </span>
                )}
              </>
            ) : (
              <>
                {vehicle.seats !== undefined && (
                  <span className="inline-flex items-center gap-1 sm:gap-1.5">
                    <Users
                      className="size-3.5 shrink-0 sm:size-4"
                      aria-hidden="true"
                    />
                    <span>
                      {vehicle.seats} {dict.fleet.card.seatsUnit}
                    </span>
                  </span>
                )}
                {vehicle.luggage !== undefined && (
                  <span className="inline-flex items-center gap-1 sm:gap-1.5">
                    <Briefcase
                      className="size-3.5 shrink-0 sm:size-4"
                      aria-hidden="true"
                    />
                    <span>
                      {vehicle.luggage} {dict.fleet.card.luggageUnit}
                    </span>
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        <div
          className={cn(
            "flex flex-col border-t border-border",
            compactMobile ? "gap-2.5 pt-3 sm:gap-3 sm:pt-4" : "gap-3 pt-4"
          )}
        >
          <div>
            <p
              className={cn(
                "text-muted-foreground",
                compactMobile ? "text-xs sm:text-sm" : "text-sm"
              )}
            >
              {dict.fleet.card.startFrom}
              {mode === "with-driver"
                ? ` · ${dict.fleet.card.withDriverNote}`
                : ""}
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-1">
              <span
                className={cn(
                  "font-semibold tracking-[-0.02em] text-foreground tabular-nums whitespace-nowrap",
                  compactMobile ? "text-base sm:text-2xl" : "text-2xl"
                )}
              >
                {formatIdr(price)}
              </span>
              <span
                className={cn(
                  "font-normal text-muted-foreground",
                  compactMobile ? "text-xs sm:text-sm" : "text-sm"
                )}
              >
                {dict.fleet.card.perDay}
              </span>
            </p>
            {showDriverHint &&
              mode === "self-drive" &&
              vehicle.withDriverPriceIdr !== null && (
                <p
                  className={cn(
                    "mt-1 text-muted-foreground tabular-nums",
                    compactMobile ? "text-xs sm:text-sm" : "text-sm"
                  )}
                >
                  {dict.fleet.card.withDriverFromPrefix}{" "}
                  {formatIdr(vehicle.withDriverPriceIdr)}
                </p>
              )}
          </div>

          <Button
            asChild
            variant="outline"
            className={cn(
              "w-full rounded-full border-border bg-secondary/60 font-medium text-foreground transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary hover:bg-primary hover:text-primary-foreground",
              compactMobile
                ? "h-9 px-2.5 text-xs sm:h-10 sm:px-4 sm:text-sm"
                : "h-10 text-sm"
            )}
          >
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <span>{dict.fleet.card.bookCta}</span>
              <ChevronRight className="size-3.5 sm:size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
