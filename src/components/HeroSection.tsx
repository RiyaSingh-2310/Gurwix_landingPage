"use client";

import { motion, useReducedMotion } from "framer-motion";

import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { heroScreenshots } from "@/data/screenshots";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[var(--hero-bg)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_10%,rgba(255,122,26,0.12),transparent_42%),radial-gradient(ellipse_at_88%_18%,rgba(11,61,110,0.12),transparent_40%),linear-gradient(180deg,rgba(255,255,255,0.35),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--background)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12 lg:px-10 lg:py-20">
        <div className="animate-[fade-up_0.7s_ease-out_both]">
          <p className="mb-4 text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            School Management System
          </p>
          <h1 className="max-w-xl text-[2.15rem] leading-[1.12] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.7rem] lg:text-[3rem]">
            One School. One Platform. Smarter Management.
          </h1>
          <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-[var(--muted-foreground)]">
            Gurwix brings school administrators, teachers and parents together
            through one intelligent School Management System. Simplify academic
            operations, manage everyday activities and keep everyone connected.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToId("portal-ecosystem")}
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--brand)] px-6 text-sm font-semibold text-[var(--brand-foreground)] shadow-[0_12px_30px_rgba(11,61,110,0.22)] transition hover:-translate-y-0.5 hover:bg-[var(--brand-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
            >
              Explore Gurwix
            </button>
            <button
              type="button"
              onClick={() => scrollToId("screenshot-gallery")}
              className="inline-flex h-12 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-white/70 px-6 text-sm font-semibold text-[var(--foreground)] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
            >
              Discover Our Portals
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[38rem] pb-8 animate-[fade-up_0.85s_ease-out_0.08s_both] lg:max-w-none">
          <motion.div
            className="relative pr-12 sm:pr-16"
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <BrowserFrame shot={heroScreenshots.web} priority />
            <motion.div
              className="absolute right-0 bottom-0 w-[38%] max-w-[11rem]"
              animate={reduce ? undefined : { y: [0, 10, 0] }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4,
              }}
            >
              <PhoneFrame shot={heroScreenshots.mobile} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
