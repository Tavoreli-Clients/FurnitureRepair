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
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    // Keep the poster only for visitors who asked to save data or are on a 2G-speed link.
    if (reduce || conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
    // Phones and slower (3G) connections get the small rendition.
    const small = window.innerWidth < 768 || conn?.effectiveType === "3g";
    const start = () => setSrc(small ? "/media/hero/hero-480.mp4" : "/media/hero/hero-720.mp4");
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
