import Image from "next/image";
import type { Product } from "@/lib/content";

const TAGS: Record<Product["imageSource"], { label: string; cls: string }> = {
  client: { label: "Our work", cls: "bg-navy text-white" },
  illustration: { label: "Style illustration", cls: "bg-white/90 text-stone" },
  catalogue: { label: "Design we make", cls: "bg-white/90 text-stone" },
  render: { label: "3D render", cls: "bg-crimson text-white" },
  stock: { label: "Style example", cls: "bg-white/90 text-stone" },
};

export function SourceTag({ source }: { source: Product["imageSource"] }) {
  const t = TAGS[source];
  return <span className={`rounded-full px-2.5 py-1 text-[0.68rem] font-semibold ${t.cls}`}>{t.label}</span>;
}

export function ProductImage({
  product,
  index = 0,
  sizes,
  priority,
  className = "",
}: {
  product: Product;
  index?: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const img = product.resolvedImages[index];
  if (!img) {
    return (
      <div className={`grid h-full w-full place-items-center bg-ivory-2 ${className}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">Photo coming soon</p>
      </div>
    );
  }
  const contain = product.imageSource === "illustration" && index === 0;
  return (
    <Image
      src={img.src}
      alt={img.alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={img.src.startsWith("http")}
      className={`${contain ? "object-contain p-4" : "object-cover"} ${className}`}
    />
  );
}
