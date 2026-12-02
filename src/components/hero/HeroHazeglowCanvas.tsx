"use client";

import { Hazeglow, parseConfig } from "hazeglow";

const RAW_HAZEGLOW_CONFIG = {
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
} as const;

const HERO_HAZEGLOW_CONFIG = parseConfig({ ...RAW_HAZEGLOW_CONFIG });

const HERO_HAZEGLOW_STATIC_CONFIG = parseConfig({
  ...RAW_HAZEGLOW_CONFIG,
  motion: "none",
});

interface HeroHazeglowCanvasProps {
  staticFrame?: boolean;
  onUnsupported?: () => void;
}

export default function HeroHazeglowCanvas({
  staticFrame = false,
  onUnsupported,
}: HeroHazeglowCanvasProps) {
  return (
    <Hazeglow
      config={staticFrame ? HERO_HAZEGLOW_STATIC_CONFIG : HERO_HAZEGLOW_CONFIG}
      onUnsupported={onUnsupported}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}
