"use client";

import { useEffect, useRef, useState } from "react";
import { createRenderer, IDLE_POINTER, parseConfig } from "hazeglow/core";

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

interface HeroHazeglowCanvasProps {
  staticFrame?: boolean;
  onUnsupported?: () => void;
}

export default function HeroHazeglowCanvas({
  staticFrame = false,
  onUnsupported,
}: HeroHazeglowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onUnsupportedRef = useRef(onUnsupported);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    onUnsupportedRef.current = onUnsupported;
  }, [onUnsupported]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = createRenderer(canvas);
    if (!renderer) {
      onUnsupportedRef.current?.();
      return;
    }

    let disposed = false;
    let inView = true;
    let stopped = false;
    let rafId = 0;
    let simTime = 0;
    let lastFrameTime = performance.now();
    let lastTick = lastFrameTime;
    const frameDeltas: number[] = [];

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const resizeAndDraw = () => {
      const cssW = Math.max(1, canvas.clientWidth);
      const cssH = Math.max(1, canvas.clientHeight);
      const dpr = window.devicePixelRatio || 1;
      const scale =
        cssW < 640
          ? Math.min(dpr, (staticFrame ? 360 : 420) / cssW)
          : Math.min(dpr, 1.5, 1600 / cssW);

      renderer.resize(
        Math.max(1, Math.round(cssW * scale)),
        Math.max(1, Math.round(cssH * scale))
      );
      renderer.render(HERO_HAZEGLOW_CONFIG, simTime, IDLE_POINTER);
    };

    const shouldAnimate = () =>
      !disposed &&
      !stopped &&
      !staticFrame &&
      !reducedMotionQuery.matches &&
      inView &&
      !document.hidden;

    const tick = (now: number) => {
      if (!shouldAnimate()) {
        rafId = 0;
        return;
      }

      const rawDelta = now - lastTick;
      lastTick = now;
      frameDeltas.push(rawDelta);
      if (frameDeltas.length > 12) frameDeltas.shift();
      if (frameDeltas.length === 12) {
        const median = [...frameDeltas].sort((a, b) => a - b)[6] ?? 0;
        if (median > 100) {
          stopped = true;
          rafId = 0;
          return;
        }
      }

      const minInterval = canvas.clientWidth < 640 ? 33.33 : 16.67;
      if (now - lastFrameTime >= minInterval - 1) {
        const elapsed = Math.min((now - lastFrameTime) / 1000, 0.1);
        lastFrameTime = now;
        simTime += elapsed * HERO_HAZEGLOW_CONFIG.speed;
        renderer.render(HERO_HAZEGLOW_CONFIG, simTime, IDLE_POINTER);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncAnimation = () => {
      if (shouldAnimate()) {
        if (!rafId) {
          lastFrameTime = performance.now();
          lastTick = lastFrameTime;
          rafId = window.requestAnimationFrame(tick);
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    renderer.ready.then((ok) => {
      if (disposed) return;
      if (!ok) {
        onUnsupportedRef.current?.();
        return;
      }
      setReady(true);
      resizeAndDraw();
      syncAnimation();
    });

    const resizeObserver = new ResizeObserver(() => {
      resizeAndDraw();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver((entries) => {
      const latest = entries[entries.length - 1];
      if (!latest) return;
      inView = latest.isIntersecting;
      syncAnimation();
    });
    intersectionObserver.observe(canvas);

    const handleVisibility = () => syncAnimation();
    const handleMotionChange = () => syncAnimation();
    const handleContextLost = () => {
      stopped = true;
      syncAnimation();
      onUnsupportedRef.current?.();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotionQuery.addEventListener("change", handleMotionChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      renderer.dispose();
    };
  }, [staticFrame]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ opacity: ready ? 1 : 0 }}
    />
  );
}
