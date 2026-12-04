"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/content";
import { ProductImage, SourceTag } from "./ProductImage";

export function Gallery({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const count = Math.max(1, product.resolvedImages.length);

  const go = (n: number) => {
    const k = (n + count) % count;
    setI(k);
    track.current?.scrollTo({ left: k * track.current.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-[6px] bg-[#f8f5f0]">
        <div
          ref={track}
          className="no-scrollbar flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto"
          onScroll={(e) => {
            const el = e.currentTarget;
            const k = Math.round(el.scrollLeft / el.clientWidth);
            if (k !== i) setI(k);
          }}
          aria-roledescription="carousel"
          aria-label={`${product.name} pictures`}
        >
          {Array.from({ length: count }, (_, k) => (
            <div key={k} className="relative h-full w-full shrink-0 snap-center" aria-label={`Picture ${k + 1} of ${count}`}>
              <ProductImage product={product} index={k} sizes="(min-width:1024px) 60vw, 100vw" priority={k === 0} />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute left-4 top-4">
          <SourceTag source={product.imageSource} />
        </div>
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous picture" onClick={() => go(i - 1)} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next picture" onClick={() => go(i + 1)} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {Array.from({ length: count }, (_, k) => (
                <span key={k} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-charcoal" : "w-2 bg-charcoal/30"}`} />
              ))}
            </div>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
          {product.resolvedImages.map((img, k) => (
            <button
              key={img.src}
              type="button"
              onClick={() => go(k)}
              aria-label={`Show picture ${k + 1}`}
              aria-pressed={i === k}
              className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-[6px] border-2 ${i === k ? "border-charcoal" : "border-transparent"}`}
            >
              <ProductImage product={product} index={k} sizes="96px" />
            </button>
          ))}
        </div>
      )}
      <p className="mt-2 text-xs text-stone">Swipe or use the arrows to see more views.</p>
    </div>
  );
}
