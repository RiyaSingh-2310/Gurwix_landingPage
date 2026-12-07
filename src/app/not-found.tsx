import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[var(--background)] px-6 text-center">
      <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
        Page not found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
        This page doesn’t exist.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[var(--muted-foreground)]">
        The Gurwix marketing site is a single-page experience. Head back to the
        homepage to explore the product.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center justify-center rounded-xl bg-[var(--brand)] px-5 text-sm font-semibold text-[var(--brand-foreground)]"
      >
        Back to Gurwix
      </Link>
    </main>
  );
}
