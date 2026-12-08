import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="shell flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-md space-y-4">
          <Image
            src="/logo/gurwix-logo.png"
            alt="Gurwix"
            width={1729}
            height={516}
            className="h-8 w-auto object-contain object-left"
            unoptimized
          />
          <p className="lede text-sm">
            Gurwix School Management System connects administrators, teachers, and parents through one intelligent platform.
          </p>
          <p className="text-sm font-medium text-[var(--foreground)]">
            Smarter Institutions, Brighter Futures.
          </p>
          <p className="text-sm text-[var(--muted)]">
            Gurwix is a product of RgotTech Pvt. Ltd.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
            <Link href="/contact/" className="text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--brand)]">
              Contact Us
            </Link>
            <Link href="/privacy/" className="text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--brand)]">
              Privacy Policy
            </Link>
            <Link href="/#portal-ecosystem" className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--foreground)]">
              Portals
            </Link>
            <Link href="/#modules" className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--foreground)]">
              Modules
            </Link>
          </nav>
        </div>
        <p className="text-sm text-[var(--muted)]">© 2026 Gurwix. All rights reserved.</p>
      </div>
    </footer>
  );
}
