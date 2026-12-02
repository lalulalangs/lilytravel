"use client";

import { Hazeglow, parseConfig } from "hazeglow";

const HERO_HAZEGLOW_CONFIG = parseConfig({
  version: 1,
  seed: 1727930562,
  shape: "blob",
  center: [1, 0.589],
  size: [0.83, 0],
  roundness: 0.474,
  softness: 0.646,
  rotation: 325,
  rampDirection: 0.244,
  angle: 95,
  warp: 0.5,
  warpScale: 0.735,
  palette: ["#efbf04", "#d4af37"],
  background: "#000000",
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
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Hazeglow
        config={HERO_HAZEGLOW_CONFIG}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
      <div className="absolute inset-0 bg-[#0B0D10]/35" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
