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

export default function HeroHazeglowCanvas() {
  return (
    <Hazeglow
      config={HERO_HAZEGLOW_CONFIG}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}
