import { Reveal } from "@/components/ui/Reveal";
import { workflowSteps } from "@/data/content";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-[var(--hero-bg)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            How Gurwix works
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.2rem]">
            One Workflow Across Three Portals
          </h2>
        </Reveal>

        <div className="relative grid gap-6 lg:grid-cols-3">
          <div
            aria-hidden
            className="pointer-events-none absolute top-[3.25rem] right-[12%] left-[12%] hidden h-px bg-[linear-gradient(90deg,transparent,rgba(11,61,110,0.25),transparent)] lg:block"
          />
          {workflowSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.08}>
              <article className="relative h-full rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[0_12px_36px_rgba(16,29,53,0.05)]">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-semibold text-white">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-[var(--foreground)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {step.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
