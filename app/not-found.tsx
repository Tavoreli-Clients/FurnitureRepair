import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[70vh] place-items-center pt-[72px] text-center">
      <div>
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-2 text-5xl font-semibold">We couldn&rsquo;t find that page.</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">
            Shop furniture
          </Link>
          <Link href="/" className="btn btn-outline">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
