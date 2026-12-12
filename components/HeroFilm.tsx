"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

// The 2026-12 hero film: worn leather sofa restored in the workshop, finished rooms,
// then the Furniture Repair logo. 17.7 s, muted, 16:9. Three sizes:
//   480p ~0.7 MB (phones / 3G), 720p ~1.6 MB (most screens), 1080p ~3.1 MB (large, high-DPI screens)
const DIR = "/media/hero";
const POSTER = `${DIR}/restore-film-poster.webp`;

export function HeroFilm() {
  // The poster is the largest thing on first paint, so fetch it early.
  preload(POSTER, { as: "image", fetchPriority: "high" });
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    // Keep the poster only for visitors who asked to save data or are on a 2G-speed link.
    if (reduce || conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
    const pick = () => {
      // Choose by the real size the film is drawn at, not the window.
      const px = (ref.current?.clientWidth ?? window.innerWidth) * Math.min(window.devicePixelRatio || 1, 2);
      if (conn?.effectiveType === "3g" || window.innerWidth < 768 || px < 560) return `${DIR}/restore-film-480.mp4`;
      if (px > 1500) return `${DIR}/restore-film-1080.mp4`;
      return `${DIR}/restore-film-720.mp4`;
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
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      poster={POSTER}
      src={src ?? undefined}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-label="Short film: a worn leather sofa restored in our workshop, finished rooms, and the Furniture Repair logo"
    />
  );
}
