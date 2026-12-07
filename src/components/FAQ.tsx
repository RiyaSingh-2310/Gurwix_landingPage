"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/data/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="scroll-mt-24 bg-[var(--surface)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-10">
        <Reveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            FAQ
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.2rem]">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">
            Straight answers based on the current Gurwix portal capabilities.
          </p>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={item.q} delay={index * 0.03}>
                <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)]">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span className="text-sm font-semibold text-[var(--foreground)] sm:text-base">
                      {item.q}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-[var(--brand)] transition ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                      >
                        <p className="border-t border-[var(--border)] px-5 py-4 text-sm leading-relaxed text-[var(--muted-foreground)]">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
