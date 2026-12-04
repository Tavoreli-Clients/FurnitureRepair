import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Articles live in content/articles/<slug>.md. Each file starts with a block like:
 * ---
 * title: How to care for wooden furniture
 * description: One or two sentences for search results.
 * date: 2026-12-04
 * image: /media/client/dining-solid-wood-6.webp
 * imageAlt: Solid wood dining set
 * draft: false
 * ---
 * The body uses simple Markdown: ## and ### headings, paragraphs, "- " lists,
 * **bold** and [link text](/path). Set draft: true to hide an article.
 */
export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  image?: string;
  imageAlt?: string;
  draft: boolean;
  body: string;
};

const DIR = path.join(process.cwd(), "content", "articles");

function parse(file: string): Article {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Article ${file} is missing its --- header block`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  for (const k of ["title", "description", "date"]) if (!meta[k]) throw new Error(`Article ${file} needs "${k}"`);
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title,
    description: meta.description,
    date: meta.date,
    updated: meta.updated,
    image: meta.image,
    imageAlt: meta.imageAlt,
    draft: meta.draft === "true",
    body: m[2].trim(),
  };
}

export const articles: Article[] = fs.existsSync(DIR)
  ? fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".md"))
      .map(parse)
      .filter((a) => !a.draft)
      .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
  : [];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export type Block = { type: "h2" | "h3" | "p"; text: string } | { type: "ul"; items: string[] };

export function blocks(body: string): Block[] {
  const out: Block[] = [];
  for (const chunk of body.split(/\n\s*\n/)) {
    const lines = chunk.trim().split("\n");
    if (!lines[0]) continue;
    if (lines.every((l) => l.startsWith("- "))) out.push({ type: "ul", items: lines.map((l) => l.slice(2)) });
    else if (lines[0].startsWith("### ")) out.push({ type: "h3", text: lines.join(" ").slice(4) });
    else if (lines[0].startsWith("## ")) out.push({ type: "h2", text: lines.join(" ").slice(3) });
    else out.push({ type: "p", text: lines.join(" ") });
  }
  return out;
}

/** Internal links found in an article body, used for the audit and related links. */
export const linksIn = (body: string) => [...body.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
