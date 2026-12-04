import { PageHeader } from "./PageHeader";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title} intro={`Last updated: ${updated}`} crumbs={[{ href: "/", label: "Home" }, { label: title }]} />
      <article className="container-x max-w-3xl py-14 text-[1.02rem] leading-relaxed text-[#3d3a36] [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-charcoal [&_li]:mt-1.5 [&_p]:mt-4 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </article>
    </>
  );
}
