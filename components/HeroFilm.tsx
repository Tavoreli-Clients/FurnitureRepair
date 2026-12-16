"use client";

import { useEffect, useRef, useState } from "react";

// Full-screen hero film (2026-12): worn leather sofa restored in the workshop, finished
// rooms, then the Furniture Repair logo on navy. 17.7 s, muted. Two cuts so it fills the
// screen without cutting the logo off:
//   wide (16:9, logo on the right, clear of the headline): 720p ~1.8 MB, 1080p ~3.5 MB
//   tall (9:16 for phones, logo in the top third, above the headline): 540p ~0.9 MB, 720p ~1.4 MB
const DIR = "/media/hero";

export function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    // Keep the still picture only for visitors who asked to save data or are on a 2G-speed link.
    if (reduce || conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
    const pick = () => {
      const tall = window.matchMedia("(max-aspect-ratio: 4/5)").matches;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const slow = conn?.effectiveType === "3g";
      if (tall) return `${DIR}/hero-tall-${!slow && window.innerWidth * dpr > 600 ? 720 : 540}.mp4`;
      return `${DIR}/hero-wide-${!slow && window.innerWidth * dpr > 1600 ? 1080 : 720}.mp4`;
    };
    const start = () => setSrc(pick());
    // Start the film only after the page has loaded, so it doesn't compete with
    // the poster, fonts and scripts for bandwidth during first paint.
    let idle = 0;
    const schedule = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      idle = ric ? ric(start, { timeout: 1500 }) : window.setTimeout(start, 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (cic) cic(idle);
      window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    if (src) ref.current?.play().catch(() => {});
  }, [src]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* Still picture shown first (and kept for reduced motion / save-data), matched to the cut */}
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={`${DIR}/hero-tall-poster.webp`} />
        <img src={`${DIR}/hero-wide-poster.webp`} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
        src={src ?? undefined}
        onPlaying={() => setPlaying(true)}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
      />
    </div>
  );
}
