import { CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { benefits } from "@/data/content";

export default function WhyGurwix() {
  return (
    <section id="why-gurwix" className="scroll-mt-24 bg-[var(--background)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:px-10">
        <Reveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            Why choose Gurwix
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.2rem]">
            Built for real school operations — not slideware features.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">
            Every capability on this page maps to modules present in the Admin,
            Teacher or Parent portals. No invented statistics. No unavailable
            promises.
          </p>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {benefits.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="mb-3 text-[var(--brand)]">
                  <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
