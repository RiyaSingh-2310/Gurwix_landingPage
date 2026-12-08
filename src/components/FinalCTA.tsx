"use client";

import { scrollToId } from "@/lib/scroll";

export default function FinalCTA() {
  return (
    <section id="final-cta" className="pad-section scroll-mt-24">
      <div className="shell">
        <div className="band-navy relative overflow-hidden rounded-[1.75rem] px-6 py-14 text-center text-white sm:px-10 sm:py-16 lg:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(239,90,33,0.28),transparent_70%)]"
          />
          <div className="relative animate-[rise_0.7s_ease-out_both]">
            <p className="eyebrow justify-center !text-[var(--orange-400)] before:!bg-[var(--orange-400)]">
              Ready when you are
            </p>
            <h2 className="display mx-auto mt-4 max-w-3xl text-[1.9rem] text-white sm:text-[2.5rem]">
              Bring your school onto one intelligent platform.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Explore the portals, browse live screens, and see how Gurwix
              connects administrators, teachers, and parents.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToId("portal-ecosystem")}
                className="btn btn-accent"
              >
                Explore portals
              </button>
              <button
                type="button"
                onClick={() => scrollToId("screenshot-gallery")}
                className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                View screenshots
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
