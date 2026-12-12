// Social page icons. Pure markup with no server-only imports, so both server
// components (Footer, pages) and the client Header can use it. Links come from
// content/business.json via `socialLinks` in lib/content.ts.

export type SocialLink = { network: "tiktok" | "instagram" | "facebook"; href: string | null };

const NAMES = { tiktok: "TikTok", instagram: "Instagram", facebook: "Facebook" } as const;

const ICONS = {
  facebook: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z",
  instagram:
    "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2m0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6m5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0M21.4 8.3c-.1-1.5-.4-2.8-1.5-3.8-1-1.1-2.3-1.4-3.8-1.5-1.5-.1-6-.1-7.5 0-1.5.1-2.8.4-3.8 1.5-1.1 1-1.4 2.3-1.5 3.8-.1 1.5-.1 6 0 7.5.1 1.5.4 2.8 1.5 3.8 1 1.1 2.3 1.4 3.8 1.5 1.5.1 6 .1 7.5 0 1.5-.1 2.8-.4 3.8-1.5 1.1-1 1.4-2.3 1.5-3.8.1-1.5.1-6 0-7.5M19.6 17.6c-.3.8-1 1.5-1.8 1.8-1.2.5-4.2.4-5.6.4s-4.4.1-5.6-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.2-.4-4.2-.4-5.6s-.1-4.4.4-5.6c.3-.8 1-1.5 1.8-1.8 1.2-.5 4.2-.4 5.6-.4s4.4-.1 5.6.4c.8.3 1.5 1 1.8 1.8.5 1.2.4 4.2.4 5.6s.1 4.4-.4 5.6",
  tiktok:
    "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 0 1-2.6 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.4-2.5V9.6a5.7 5.7 0 0 0-6.5 5.7 5.7 5.7 0 0 0 5.7 5.7 5.7 5.7 0 0 0 5.7-5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3s-1.9.1-3.2-1.5",
} as const;

const TONES = {
  // On navy or dark photos (footer, hero, transparent header)
  light: "bg-white/10 text-white hover:bg-crimson",
  // On ivory/white (solid header, mobile menu, contact page)
  dark: "bg-navy/8 text-navy hover:bg-crimson hover:text-white",
} as const;

export function SocialIcons({
  links,
  tone = "light",
  size = "md",
  className = "",
}: {
  links: SocialLink[];
  tone?: keyof typeof TONES;
  size?: "sm" | "md";
  className?: string;
}) {
  if (links.length === 0) return null;
  const box = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const icon = size === "sm" ? "h-[18px] w-[18px]" : "h-5 w-5";
  return (
    <ul className={`flex gap-2.5 ${className}`}>
      {links.map(({ network, href }) => {
        const svg = (
          <svg viewBox="0 0 24 24" className={icon} fill="currentColor" aria-hidden>
            <path d={ICONS[network]} />
          </svg>
        );
        return (
          <li key={network}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={`Furniture Repair on ${NAMES[network]}`}
                className={`grid ${box} place-items-center rounded-full transition-colors ${TONES[tone]}`}
              >
                {svg}
              </a>
            ) : (
              <span
                title={`${NAMES[network]} page coming soon`}
                aria-label={`${NAMES[network]} page coming soon`}
                role="img"
                className={`grid ${box} cursor-default place-items-center rounded-full opacity-60 ${TONES[tone].split(" hover:")[0]}`}
              >
                {svg}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
