"use client";

import { useState } from "react";
import type { Product } from "@/lib/content";
import { ProductCard } from "./ProductCard";

export function CollectionTabs({ tabs }: { tabs: { label: string; products: Product[] }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label="Collection" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            type="button"
            aria-selected={active === i}
            className={`pill ${active === i ? "is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
        {tabs[active].products.slice(0, 6).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
