import Image from "next/image";
import { Briefcase, ChevronRight, Settings2, Users } from "lucide-react";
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
  className?: string;
}

export function FleetCard({
  vehicle,
  locale,
  mode,
  imageSizes,
  preloadImage = false,
  showDriverHint = false,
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
        <span className="absolute top-3 left-3 z-10 rounded-full border border-white/10 bg-[#0B0D10]/80 px-3 py-1 text-sm font-medium text-[#F3F4F6] backdrop-blur-sm">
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

      <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2.5">
          <h3 className="text-base font-semibold leading-snug text-foreground">
            {vehicle.name}
          </h3>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Settings2 className="size-4 shrink-0" aria-hidden="true" />
            <span>{transmissionLabel}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-4 shrink-0" aria-hidden="true" />
              <span>
                {vehicle.seats} {dict.fleet.card.seatsUnit}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="size-4 shrink-0" aria-hidden="true" />
              <span>
                {vehicle.luggage} {dict.fleet.card.luggageUnit}
              </span>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-4">
          <div>
            <p className="text-sm text-muted-foreground">
              {dict.fleet.card.startFrom}
              {mode === "with-driver"
                ? ` · ${dict.fleet.card.withDriverNote}`
                : ""}
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-2xl font-semibold tracking-[-0.02em] text-foreground tabular-nums whitespace-nowrap">
                {formatIdr(price)}
              </span>
              <span className="text-sm font-normal text-muted-foreground">
                {dict.fleet.card.perDay}
              </span>
            </p>
            {showDriverHint &&
              mode === "self-drive" &&
              vehicle.withDriverPriceIdr !== null && (
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  {dict.fleet.card.withDriverFromPrefix}{" "}
                  {formatIdr(vehicle.withDriverPriceIdr)}
                </p>
              )}
          </div>

          <Button
            asChild
            variant="outline"
            className="h-10 w-full rounded-full border-border bg-secondary/60 text-sm font-medium text-foreground transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <span>{dict.fleet.card.bookCta}</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
