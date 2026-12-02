"use client";

import dynamic from "next/dynamic";

const HeroHazeglowCanvas = dynamic(() => import("./HeroHazeglowCanvas"), {
  ssr: false,
});

export function HeroHazeglow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]"
    >
      <HeroHazeglowCanvas />
      <div className="absolute inset-0 bg-[#0B0D10]/20" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-background/60 to-background sm:h-40" />
    </div>
  );
}
