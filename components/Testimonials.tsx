import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  if (testimonials.length === 0) return null;
  const loop = [...testimonials, ...testimonials];
  return (
    <section className="overflow-hidden bg-ivory-2 py-20" aria-labelledby="testimonials-title">
      <div className="container-x">
        <p className="eyebrow">Testimonials</p>
        <h2 id="testimonials-title" className="mt-2 text-4xl font-semibold">
          What our clients say
        </h2>
      </div>
      <div className="group mt-10">
        <ul className="flex w-max animate-[marquee_40s_linear_infinite] gap-6 px-6 group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <li key={i} aria-hidden={i >= testimonials.length} className="w-[300px] shrink-0 rounded-[6px] bg-white p-6 sm:w-[380px]">
              <Quote className="h-7 w-7 text-crimson" aria-hidden />
              <p className="mt-4 leading-relaxed text-charcoal">{t.quote}</p>
              <p className="mt-5 font-bold">{t.name}</p>
              <p className="text-sm text-stone">
                {t.service}
                {t.area ? ` · ${t.area}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
