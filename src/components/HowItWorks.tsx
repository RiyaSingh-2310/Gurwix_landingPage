"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { workflowSteps } from "@/data/content";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="pad-section scroll-mt-24 bg-[var(--background)]">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="How Gurwix works"
            title="A clear operating rhythm for every school day."
            description="Administration sets the foundation, teachers run academic workflows, and parents stay continuously informed."
          />
        </Reveal>

        <div className="relative mt-16 grid gap-8 lg:grid-cols-3 lg:gap-6">
          <div
            aria-hidden
            className="pointer-events-none absolute top-10 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent lg:block"
          />
          {workflowSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.08}>
              <article className="relative rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[var(--shadow-sm)]">
                <p className="text-[2rem] font-semibold tracking-tight text-[var(--accent)]">
                  {step.step}
                </p>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--foreground)]">
                  {step.title}
                </h3>
                <p className="lede mt-3 text-sm sm:text-[0.95rem]">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
