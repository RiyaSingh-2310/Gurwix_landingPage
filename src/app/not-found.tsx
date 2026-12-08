import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[var(--background)] px-6 text-center">
      <p className="eyebrow justify-center before:content-none">Page not found</p>
      <h1 className="display mt-3 text-3xl">This page doesn’t exist.</h1>
      <p className="lede mt-3 max-w-md text-sm">
        The Gurwix marketing site is a single-page experience. Head back to the homepage to explore the product.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to Gurwix
      </Link>
    </main>
  );
}
