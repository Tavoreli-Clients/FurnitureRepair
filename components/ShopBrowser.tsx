"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Product } from "@/lib/content";
import { ProductCard } from "./ProductCard";

export function ShopBrowser({ products }: { products: Product[] }) {
  const [q, setQ] = useState("");
  const [source, setSource] = useState<"all" | "client" | "designs">("all");
  const [shown, setShown] = useState(48);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return products.filter(
      (p) =>
        (source === "all" || (source === "client" ? p.imageSource === "client" : p.imageSource !== "client")) &&
        (!t || `${p.name} ${p.categoryName} ${p.departmentName} ${p.summary}`.toLowerCase().includes(t)),
    );
  }, [products, q, source]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-sm">
          <span className="sr-only">Search the catalogue</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" aria-hidden />
          <input
            type="search"
            className="field pl-9"
            placeholder="Search sofas, beds, curtains..."
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(48);
            }}
          />
        </label>
        <div className="flex items-center gap-2" role="group" aria-label="Filter by picture type">
          {(
            [
              ["all", "All"],
              ["client", "Our work"],
              ["designs", "Designs we make"],
            ] as const
          ).map(([v, l]) => (
            <button key={v} type="button" className={`pill ${source === v ? "is-active" : ""}`} aria-pressed={source === v} onClick={() => {
              setSource(v);
              setShown(48);
            }}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm text-stone" aria-live="polite">
        {list.length} {list.length === 1 ? "piece" : "pieces"}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {list.slice(0, shown).map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 4} />
        ))}
      </div>
      {list.length > shown && (
        <div className="mt-12 text-center">
          <button type="button" className="btn btn-outline" onClick={() => setShown((n) => n + 48)}>
            Show more pieces ({list.length - shown} more)
          </button>
        </div>
      )}
      {list.length === 0 && (
        <p className="mt-10 rounded-[6px] bg-white p-8 text-center text-stone">
          Nothing matches that search. Try another word, or send us a photo of what you&rsquo;re looking for on WhatsApp.
        </p>
      )}
    </div>
  );
}
