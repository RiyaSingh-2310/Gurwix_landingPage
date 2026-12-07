"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { Reveal } from "@/components/ui/Reveal";
import {
  screenshots,
  type PortalId,
  type ScreenshotItem,
} from "@/data/screenshots";

const TABS: { id: PortalId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "admin", label: "Admin" },
  { id: "teacher", label: "Teacher" },
  { id: "parent", label: "Parent" },
];

const AUTO_MS = 5000;

export default function ScreenshotGallery() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<ScreenshotItem | null>(null);
  const touchX = useRef<number | null>(null);

  const items = useMemo(
    () => (tab === "all" ? screenshots : screenshots.filter((s) => s.portal === tab)),
    [tab],
  );

  const safeIndex = items.length ? index % items.length : 0;

  useEffect(() => {
    if (paused || reduce || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduce, items.length]);

  const current = items[safeIndex];

  const selectTab = (next: (typeof TABS)[number]["id"]) => {
    setTab(next);
    setIndex(0);
  };

  const go = (next: number) => {
    if (!items.length) return;
    setIndex(((next % items.length) + items.length) % items.length);
  };

  if (!current) return null;

  return (
    <section
      id="screenshot-gallery"
      className="scroll-mt-24 bg-[var(--background)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            Product gallery
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.2rem]">
            Explore Real Gurwix Screens
          </h2>
          <p className="mt-4 text-base text-[var(--muted-foreground)] sm:text-lg">
            Captured from the live Admin, Teacher and Parent portals — not mockups.
          </p>
        </Reveal>

        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectTab(item.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                tab === item.id
                  ? "bg-[var(--brand)] text-white"
                  : "border border-[var(--border)] bg-white text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            touchX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const delta = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
            touchX.current = null;
            if (Math.abs(delta) < 40) return;
            go(delta < 0 ? safeIndex + 1 : safeIndex - 1);
          }}
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-[var(--brand)]">
              {current.label}
              <span className="text-[var(--muted-foreground)]">
                {" "}
                · {current.module} · {current.device === "mobile" ? "Mobile" : "Desktop"}
              </span>
            </p>
            <div className="flex gap-2">
              <NavButton label="Previous screenshot" onClick={() => go(safeIndex - 1)}>
                <ChevronLeft className="h-4 w-4" />
              </NavButton>
              <NavButton label="Next screenshot" onClick={() => go(safeIndex + 1)}>
                <ChevronRight className="h-4 w-4" />
              </NavButton>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLightbox(current)}
            className="group block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-white text-left shadow-[0_18px_48px_rgba(16,29,53,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          >
            <div
              className={`relative flex items-center justify-center bg-[var(--surface-soft)] ${
                current.device === "mobile"
                  ? "min-h-[28rem] py-8"
                  : "min-h-[16rem] sm:min-h-[24rem]"
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.35 }}
                  className={
                    current.device === "mobile"
                      ? "mx-auto w-full max-w-[15rem]"
                      : "w-full"
                  }
                >
                  {current.device === "mobile" ? (
                    <div className="overflow-hidden rounded-[1.4rem] border-[3px] border-[#1A2438] bg-[#1A2438]">
                      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.05rem] bg-white">
                        <Image
                          src={current.src}
                          alt={current.alt}
                          width={current.width}
                          height={current.height}
                          className="h-full w-full object-contain object-top"
                          sizes="240px"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={current.src}
                        alt={current.alt}
                        width={current.width}
                        height={current.height}
                        className="h-full w-full object-contain object-top"
                        sizes="(max-width: 1024px) 92vw, 960px"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="border-t border-[var(--border)] px-4 py-3 text-center text-xs text-[var(--muted-foreground)]">
              Click to open full-screen preview
            </p>
          </button>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.module}`}
                aria-current={i === safeIndex ? "true" : undefined}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${
                  i === safeIndex
                    ? "w-7 bg-[var(--brand)]"
                    : "w-2 bg-[var(--border-strong)] hover:bg-[var(--muted-foreground)]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0b1728]/72 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              aria-label="Close preview"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[var(--foreground)]"
              onClick={() => setLightbox(null)}
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl bg-white p-2 shadow-2xl"
              initial={reduce ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.98, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={lightbox.width}
                height={lightbox.height}
                className="h-auto w-full object-contain"
                sizes="90vw"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function NavButton({
  children,
  label,
  onClick,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--foreground)] transition hover:bg-[var(--surface-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
    >
      {children}
    </button>
  );
}
