import { Building2, GraduationCap, Users, ClipboardCheck, Wallet, MessagesSquare } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { introBenefits } from "@/data/content";

const icons = [Building2, GraduationCap, MessagesSquare, Users, ClipboardCheck, Wallet];

export default function ProductIntro() {
  return (
    <section id="product-intro" className="scroll-mt-24 bg-[var(--background)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            Product overview
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.2rem]">
            Everything Your School Needs, Connected in One Place.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
            Gurwix is built as a connected School Management System. Administration
            runs the institution, teachers manage academic work, and parents stay
            informed — without switching between disconnected tools.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {introBenefits.map((item, index) => {
            const Icon = icons[index]!;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_8px_24px_rgba(16,29,53,0.04)]">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-muted)] text-[var(--brand)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
