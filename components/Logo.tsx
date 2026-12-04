import Image from "next/image";
import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Furniture Repair, home">
      <Image
        src={light ? "/media/brand/fr-emblem-white.png" : "/media/brand/fr-emblem.png"}
        alt=""
        width={40}
        height={40}
        priority
        className="h-10 w-10"
      />
      <span className="leading-none">
        <span
          className={`block font-display text-[1.15rem] font-semibold tracking-[0.12em] ${light ? "text-white" : "text-charcoal"}`}
        >
          FURNITURE
        </span>
        <span
          className={`mt-1 block text-[0.68rem] font-bold tracking-[0.42em] ${light ? "text-white/90" : "text-crimson"}`}
        >
          REPAIR
        </span>
      </span>
    </Link>
  );
}
