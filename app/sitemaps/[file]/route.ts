import { notFound } from "next/navigation";
import { SITEMAPS, urlsetXml, xmlResponse } from "@/lib/sitemaps";

// /sitemaps/departments.xml, /sitemaps/categories.xml, /sitemaps/products.xml, ...
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SITEMAPS).map((k) => ({ file: `${k}.xml` }));
}

export async function GET(_req: Request, ctx: RouteContext<"/sitemaps/[file]">) {
  const { file } = await ctx.params;
  const build = SITEMAPS[file.replace(/\.xml$/, "")];
  if (!build) notFound();
  return xmlResponse(urlsetXml(build()));
}
