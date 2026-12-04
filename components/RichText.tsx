import Link from "next/link";
import type { Block } from "@/lib/articles";

/** Renders **bold** and [text](href) inside a line of article text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const cls = "font-semibold text-crimson underline underline-offset-4";
          return m[2].startsWith("/") ? (
            <Link key={i} href={m[2]} className={cls}>
              {m[1]}
            </Link>
          ) : (
            <a key={i} href={m[2]} className={cls} target="_blank" rel="noopener">
              {m[1]}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

export function RichText({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-charcoal">
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i} className="!mt-12 text-3xl font-semibold"><Inline text={b.text} /></h2>;
        if (b.type === "h3") return <h3 key={i} className="!mt-8 text-xl font-semibold"><Inline text={b.text} /></h3>;
        if (b.type === "ul")
          return (
            <ul key={i} className="list-disc space-y-2 pl-6">
              {b.items.map((it, k) => (
                <li key={k}><Inline text={it} /></li>
              ))}
            </ul>
          );
        return <p key={i}><Inline text={b.text} /></p>;
      })}
    </div>
  );
}
