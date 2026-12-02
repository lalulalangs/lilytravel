"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const HeroHazeglowCanvas = dynamic(() => import("./HeroHazeglowCanvas"), {
  ssr: false,
});

type RenderTier = "idle" | "animated" | "static" | "fallback";

interface NavigatorHints {
  hardwareConcurrency?: number;
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

function detectRenderTier(): Exclude<RenderTier, "idle"> {
  const nav = navigator as Navigator & NavigatorHints;
  const cores = nav.hardwareConcurrency ?? 0;
  const mem = nav.deviceMemory ?? 0;
  const saveData = Boolean(nav.connection?.saveData);

  if (saveData || (cores > 0 && cores <= 2) || (mem > 0 && mem <= 2)) {
    return "fallback";
  }

  if (cores > 0 && cores <= 4 && mem > 0 && mem <= 4) {
    return "static";
  }

  return "animated";
}

export function HeroHazeglow() {
  const [tier, setTier] = useState<RenderTier>("idle");

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const schedule = () => setTier(detectRenderTier());

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(schedule, { timeout: 200 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(schedule, 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]"
    >
      {tier === "fallback" && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_95%_95%,rgba(245,194,17,0.22),rgba(212,168,83,0.08)_45%,transparent_75%)]" />
      )}
      {(tier === "animated" || tier === "static") && (
        <HeroHazeglowCanvas
          staticFrame={tier === "static"}
          onUnsupported={() => setTier("fallback")}
        />
      )}
      <div className="absolute inset-0 bg-[#0B0D10]/20" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-background/60 to-background sm:h-40" />
    </div>
  );
}
