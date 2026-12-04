import Link from "next/link";
import type { Product } from "@/lib/content";
import { ProductImage, SourceTag } from "./ProductImage";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <article className="group relative">
      <Link href={product.href} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[#f8f5f0]">
          <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]">
            <ProductImage product={product} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 50vw" priority={priority} />
          </div>
          <div className="absolute left-3 top-3 flex gap-1.5">
            <SourceTag source={product.imageSource} />
          </div>
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-sans text-[0.98rem] font-bold leading-snug group-hover:text-crimson">{product.name}</h3>
            <p className="mt-0.5 text-sm text-stone">{product.categoryName}</p>
          </div>
        </div>
        <p className="mt-2 text-sm font-semibold text-crimson">Ask for price</p>
      </Link>
    </article>
  );
}
