"use client";

import { Reveal } from "@/components/ui/Reveal";

export default function FinalCTA() {
  return (
    <section className="bg-[var(--background)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-[var(--brand)] px-6 py-12 text-center text-white sm:px-10 sm:py-14">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,122,26,0.28),transparent_40%),radial-gradient(circle_at_90%_80%,rgba(255,255,255,0.12),transparent_35%)]"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-[1.7rem] font-semibold tracking-tight sm:text-[2.15rem]">
                Bring Your School Management Together with Gurwix.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Explore a connected school management experience designed for
                administrators, teachers and parents.
              </p>
              <button
              
                type="button"
                onClick={() =>
                  document
                    .getElementById("portal-ecosystem")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-white px-6 text-sm font-semibold text-[var(--brand)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand)]"
              >
                Explore Gurwix
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
