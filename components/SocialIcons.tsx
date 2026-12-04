import { business } from "@/lib/content";

const ICONS = {
  facebook: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z",
  instagram:
    "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2m0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6m5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0M21.4 8.3c-.1-1.5-.4-2.8-1.5-3.8-1-1.1-2.3-1.4-3.8-1.5-1.5-.1-6-.1-7.5 0-1.5.1-2.8.4-3.8 1.5-1.1 1-1.4 2.3-1.5 3.8-.1 1.5-.1 6 0 7.5.1 1.5.4 2.8 1.5 3.8 1 1.1 2.3 1.4 3.8 1.5 1.5.1 6 .1 7.5 0 1.5-.1 2.8-.4 3.8-1.5 1.1-1 1.4-2.3 1.5-3.8.1-1.5.1-6 0-7.5M19.6 17.6c-.3.8-1 1.5-1.8 1.8-1.2.5-4.2.4-5.6.4s-4.4.1-5.6-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.2-.4-4.2-.4-5.6s-.1-4.4.4-5.6c.3-.8 1-1.5 1.8-1.8 1.2-.5 4.2-.4 5.6-.4s4.4-.1 5.6.4c.8.3 1.5 1 1.8 1.8.5 1.2.4 4.2.4 5.6s.1 4.4-.4 5.6",
  tiktok:
    "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 0 1-2.6 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.4-2.5V9.6a5.7 5.7 0 0 0-6.5 5.7 5.7 5.7 0 0 0 5.7 5.7 5.7 5.7 0 0 0 5.7-5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3s-1.9.1-3.2-1.5",
} as const;

export function SocialIcons() {
  const links = (Object.keys(ICONS) as (keyof typeof ICONS)[]).filter((k) => business.social[k]);
  if (links.length === 0) return null;
  return (
    <ul className="mt-6 flex gap-3">
      {links.map((k) => (
        <li key={k}>
          <a
            href={business.social[k]!}
            target="_blank"
            rel="noopener"
            aria-label={`Furniture Repair on ${k[0].toUpperCase() + k.slice(1)}`}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d={ICONS[k]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
