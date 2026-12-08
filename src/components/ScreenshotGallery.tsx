"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  screenshots,
  type PortalId,
  type ScreenshotItem,
} from "@/data/screenshots";

const TABS: { id: PortalId | "all"; label: string }[] = [
  { id: "all", label: "All portals" },
  { id: "admin", label: "Admin" },
  { id: "teacher", label: "Teacher" },
  { id: "parent", label: "Parent" },
];

const AUTO_MS = 5500;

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

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const current = items[safeIndex];
  if (!current) return null;

  const selectTab = (next: (typeof TABS)[number]["id"]) => {
    setTab(next);
    setIndex(0);
  };

  const go = (next: number) => {
    if (!items.length) return;
    setIndex(((next % items.length) + items.length) % items.length);
  };

  return (
    <section id="screenshot-gallery" className="pad-section scroll-mt-24 bg-[var(--background)]">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="Explore real Gurwix screens"
            description="Captured from the live Admin, Teacher, and Parent portals — not mockups or stock imagery."
          />
        </Reveal>

        <div
          role="tablist"
          aria-label="Portal filter"
          className="mt-10 flex flex-wrap justify-center gap-1 border-b border-[var(--border)]"
        >
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectTab(item.id)}
                className={`relative px-4 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                  active ? "text-[var(--brand)]" : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {item.label}
                {active ? (
                  <motion.span layoutId="gallery-tab" className="absolute inset-x-2 -bottom-px h-0.5 bg-[var(--brand)]" />
                ) : null}
              </button>
            );
          })}
        </div>

        <div
          className="relative mt-8"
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
              <span className="text-[var(--muted)]">
                {" "}· {current.module} · {current.device === "mobile" ? "Mobile" : "Desktop"}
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
            className="group block w-full overflow-hidden rounded-[1.25rem] border border-[var(--border)] bg-white text-left shadow-[var(--shadow-lg)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          >
            <div
              className={`relative flex items-center justify-center bg-[var(--surface-muted)] ${
                current.device === "mobile" ? "min-h-[28rem] py-10" : "min-h-[16rem] sm:min-h-[26rem]"
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, scale: 0.985, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.99, y: -8 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className={current.device === "mobile" ? "mx-auto w-full max-w-[15rem]" : "w-full"}
                >
                  {current.device === "mobile" ? (
                    <div className="overflow-hidden rounded-[1.5rem] border-[3px] border-[var(--navy-950)] bg-[var(--navy-950)] shadow-[var(--shadow-md)]">
                      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.1rem] bg-white">
                        <Image
                          src={current.src}
                          alt={current.alt}
                          width={current.width}
                          height={current.height}
                          className="h-full w-full object-contain object-top transition duration-500 group-hover:scale-[1.015]"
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
                        className="h-full w-full object-contain object-top transition duration-500 group-hover:scale-[1.01]"
                        sizes="(max-width: 1024px) 92vw, 960px"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="border-t border-[var(--border)] px-4 py-3 text-center text-xs text-[var(--muted)]">
              Open full-screen preview
            </p>
          </button>

          <div className="mt-6 flex flex-col items-center gap-3">
            <p className="text-xs font-medium tracking-wide text-[var(--muted)]">
              {safeIndex + 1} / {items.length}
            </p>
            {items.length <= 16 ? (
              <div className="flex flex-wrap justify-center gap-1.5">
                {items.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show ${item.module}`}
                    aria-current={i === safeIndex ? "true" : undefined}
                    onClick={() => go(i)}
                    className={`h-1.5 rounded-sm transition-all ${
                      i === safeIndex ? "w-8 bg-[var(--brand)]" : "w-2 bg-[var(--border-strong)] hover:bg-[var(--muted)]"
                    }`}
                  />
                ))}
              </div>
            ) : (
              <div className="h-1.5 w-48 overflow-hidden rounded-sm bg-[var(--border)]">
                <div
                  className="h-full rounded-sm bg-[var(--brand)] transition-all duration-300"
                  style={{ width: `${((safeIndex + 1) / items.length) * 100}%` }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--navy-950)]/75 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
          >
            <button
              type="button"
              aria-label="Close preview"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--foreground)] shadow-[var(--shadow-sm)]"
              onClick={() => setLightbox(null)}
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-[1.15rem] bg-white p-2 shadow-[var(--shadow-lg)]"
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
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-white text-[var(--foreground)] transition hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
    >
      {children}
    </button>
  );
}
