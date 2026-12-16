import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categoryHelp } from "@/lib/category-help";

/** Made-to-order and repair text, with links to the matching services and guides. */
export function CategoryHelp({ department, item }: { department: string; item: string }) {
  const h = categoryHelp(department, item);
  if (!h) return null;
  return (
    <section className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h2 className="text-2xl font-semibold">Made to order, and repaired too</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-stone">{h.made}</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-stone">{h.repair}</p>
        {h.guides.length > 0 && (
          <>
            <h3 className="mt-6 text-lg font-semibold">Helpful guides</h3>
            <ul className="mt-2 space-y-1">
              {h.guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="font-semibold text-crimson underline-offset-4 hover:underline">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <aside>
        <h3 className="text-lg font-semibold">Related services</h3>
        <ul className="mt-3 space-y-2">
          {h.services.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="flex items-center justify-between rounded-[6px] bg-white px-4 py-3 font-semibold hover:text-crimson">
                {s.label} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
