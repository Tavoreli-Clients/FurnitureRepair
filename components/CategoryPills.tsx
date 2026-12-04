import Link from "next/link";
import type { Department } from "@/lib/content";

export function CategoryPills({ department, active }: { department: Department; active?: string }) {
  return (
    <div className="no-scrollbar -mx-6 mt-8 flex gap-2 overflow-x-auto px-6">
      <Link href={`/shop/${department.slug}`} className="pill" aria-current={!active ? "page" : undefined}>
        All {department.name.toLowerCase()}
      </Link>
      {department.categories.map((c) => (
        <Link
          key={c.slug}
          href={`/shop/${department.slug}/${c.slug}`}
          className="pill"
          aria-current={active === c.slug ? "page" : undefined}
        >
          {c.name}
        </Link>
      ))}
    </div>
  );
}
