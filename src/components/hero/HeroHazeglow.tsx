"use client";

import { Hazeglow, parseConfig } from "hazeglow";

const HERO_HAZEGLOW_CONFIG = parseConfig({
  version: 1,
  seed: 1727930562,
  shape: "blob",
  center: [1, 1],
  size: [0, 0.24],
  roundness: 0.25,
  softness: 0.66,
  rotation: 325,
  rampDirection: 0.25,
  angle: 90,
  warp: 0.48,
  warpScale: 0.735,
  palette: ["#f5c211", "#d4a853"],
  background: "#0b0d10",
  mesh: [],
  grain: 0.41,
  motion: "drift",
  speed: 2,
  loop: 0,
  hover: 0,
  hoverMode: "pull",
  effect: "glass",
  effectSize: 34,
  effectAmount: 0.51,
});

export function HeroHazeglow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]"
    >
      <Hazeglow
        config={HERO_HAZEGLOW_CONFIG}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
      <div className="absolute inset-0 bg-[#0B0D10]/20" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-background/60 to-background sm:h-40" />
    </div>
  );
}
