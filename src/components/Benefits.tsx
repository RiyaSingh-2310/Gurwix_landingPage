"use client";

import {
  Building2,
  ClipboardCheck,
  MessagesSquare,
  Network,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/data/content";

const icons = [Building2, Network, ShieldCheck, ClipboardCheck, MessagesSquare, Smartphone];

export default function Benefits() {
  return (
    <section id="benefits" className="pad-section scroll-mt-24 bg-[var(--surface)]">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Why Gurwix"
            title="Built for clarity across every school role."
            description="The value is not another dashboard — it is a connected operating system for school life."
            align="left"
          />
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item, index) => {
            const Icon = icons[index]!;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="group">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--brand)] transition group-hover:border-[var(--brand)]/30 group-hover:bg-[var(--brand-soft)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="lede mt-2 text-sm sm:text-[0.95rem]">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
