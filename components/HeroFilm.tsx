"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

export function HeroFilm() {
  // The poster is the largest thing on first paint, so fetch it early.
  preload("/media/hero/hero-poster.webp", { as: "image", fetchPriority: "high" });
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduce || conn?.saveData) return;
    // Choose the rendition once the screen size is known (browser-only information).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSrc(window.innerWidth < 768 ? "/media/hero/hero-480.mp4" : "/media/hero/hero-720.mp4");
  }, []);

  useEffect(() => {
    if (src) ref.current?.play().catch(() => {});
  }, [src]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      poster="/media/hero/hero-poster.webp"
      src={src ?? undefined}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-hidden="true"
    />
  );
}
