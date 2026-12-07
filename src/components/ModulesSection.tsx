import { Reveal } from "@/components/ui/Reveal";
import { moduleCategories } from "@/data/content";

export default function ModulesSection() {
  return (
    <section id="modules" className="scroll-mt-24 bg-[var(--surface)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            Modules
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.2rem]">
            School Management Modules Built Into Gurwix
          </h2>
          <p className="mt-4 text-base text-[var(--muted-foreground)] sm:text-lg">
            Verified against the live Admin, Teacher and Parent portal navigation —
            only modules that exist in the product.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {moduleCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.04}>
              <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6">
                <h3 className="text-base font-semibold text-[var(--foreground)]">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[var(--border)]/70 pb-2 text-sm text-[var(--muted-foreground)] last:border-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
