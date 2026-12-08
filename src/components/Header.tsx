"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { scrollToId } from "@/lib/scroll";

const NAV = [
  { id: "product-intro", label: "Product" },
  { id: "portal-ecosystem", label: "Portals" },
  { id: "screenshot-gallery", label: "Gallery" },
  { id: "modules", label: "Modules" },
  { id: "faq", label: "FAQ" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/" || pathname === "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    setOpen(false);
    if (isHome) {
      scrollToId(id);
      return;
    }
    router.push(`/#${id}`);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-b border-[var(--border)]/80 bg-[var(--surface-glass)] shadow-[var(--shadow-sm)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-[4.4rem] items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="Gurwix home">
          <Image
            src="/logo/gurwix-logo.png"
            alt="Gurwix"
            width={1729}
            height={516}
            className="h-9 w-auto object-contain object-left sm:h-10"
            preload
            unoptimized
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--muted)] transition hover:bg-white/70 hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav("final-cta")}
            className="btn btn-primary ml-3 h-10 px-4 text-sm"
          >
            Explore Gurwix
          </button>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-white/80 text-[var(--foreground)] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex w-4 flex-col gap-1">
            <span className={`h-0.5 w-full bg-current transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`h-0.5 w-full bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-full bg-current transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-[var(--border)] bg-[var(--surface)] lg:hidden">
          <div className="shell flex flex-col gap-1 py-3">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
              >
                {item.label}
              </button>
            ))}
            <Link
              href="/contact/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[var(--brand)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
