"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getDictionary, withLocalePath, type Locale } from "@/lib/i18n";
import {
  buildTourWhatsappUrl,
  type TourDestination,
  type TourRegion,
} from "@/lib/tours";

const SPOKE_SLUG_MAP: Record<string, string> = {
  bromo: "bromo",
  ijen: "ijen",
  bali: "bali",
  karimunjawa: "karimunjawa",
  yogyakarta: "jogja",
  bandung: "bandung",
  dieng: "dieng",
};

type RegionFilter = "all" | TourRegion;

interface TourDestinationCatalogProps {
  locale: Locale;
  destinations: readonly TourDestination[];
}

const REGION_FILTERS: RegionFilter[] = [
  "all",
  "jawa-timur",
  "jawa-tengah",
  "diy",
  "jawa-barat",
  "bali",
  "ntb",
  "ntt",
];

export function TourDestinationCatalog({
  locale,
  destinations,
}: TourDestinationCatalogProps) {
  const dict = getDictionary(locale);
  const [region, setRegion] = useState<RegionFilter>("all");
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleRegionChange = (nextRegion: RegionFilter) => {
    setRegion(nextRegion);
    carouselRef.current?.scrollTo({ left: 0, behavior: "instant" });
  };

  const visibleDestinations =
    region === "all"
      ? destinations
      : destinations.filter((dest) => dest.region === region);

  return (
    <section
      aria-labelledby="standard-tours-heading"
      className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20"
    >
      <div className="flex flex-col gap-5">
        <div>
          <h2
            id="standard-tours-heading"
            className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
          >
            {dict.tours.standardHeading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-base text-muted-foreground sm:text-lg">
            {dict.tours.standardSubtitle}
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label={dict.tours.regionFilterAria}
          className="flex items-center gap-1 overflow-x-auto border-b border-border pb-px [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REGION_FILTERS.map((filterKey) => {
            const active = region === filterKey;
            const count =
              filterKey === "all"
                ? destinations.length
                : destinations.filter((d) => d.region === filterKey).length;
            return (
              <button
                key={filterKey}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleRegionChange(filterKey)}
                className={`shrink-0 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-sm font-medium transition-[border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {dict.tours.regions[filterKey]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={carouselRef}
        className="mt-8 -mx-6 flex gap-4 overflow-x-auto px-6 pb-2 snap-x snap-mandatory scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
      >
        {visibleDestinations.map((dest) => {
          const whatsappHref = buildTourWhatsappUrl(dest, locale);
          const name = dest.name[locale];

          return (
            <Card
              key={dest.id}
              className="group flex w-[78%] max-w-[290px] shrink-0 snap-start flex-col gap-0 overflow-hidden rounded-xl border border-border bg-card py-0 ring-0 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary/40 sm:w-auto sm:max-w-none sm:shrink"
            >
              <div className="relative aspect-square w-full overflow-hidden border-b border-border bg-secondary">
                <Image
                  src={dest.imagePath}
                  alt={`Explore ${name} - ${dict.home.logoAlt}`}
                  fill
                  sizes="(max-width: 639px) 78vw, (max-width: 1023px) 46vw, 270px"
                  className="object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>

              <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="space-y-1.5">
                  <p className="text-sm font-medium text-primary">
                    {dict.tours.regions[dest.region]}
                  </p>
                  <h3 className="text-base font-semibold leading-snug text-foreground">
                    {SPOKE_SLUG_MAP[dest.id] ? (
                      <Link
                        href={withLocalePath(
                          locale,
                          `/paket-wisata/${SPOKE_SLUG_MAP[dest.id]}`
                        )}
                        className="transition-[color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-primary"
                      >
                        {name}
                      </Link>
                    ) : (
                      name
                    )}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {dest.description[locale]}
                  </p>
                </div>

                <Button
                  asChild
                  variant="outline"
                  className="h-10 w-full rounded-full border-border bg-secondary/60 text-sm font-medium text-foreground transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{dict.tours.bookCta}</span>
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
