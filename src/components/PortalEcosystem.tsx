import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Reveal } from "@/components/ui/Reveal";
import { portals } from "@/data/content";
import { heroScreenshots } from "@/data/screenshots";

const shotMap = {
  admin: heroScreenshots.web,
  teacher: heroScreenshots.teacher,
  parent: heroScreenshots.parent,
} as const;

export default function PortalEcosystem() {
  return (
    <section
      id="portal-ecosystem"
      className="scroll-mt-24 bg-[var(--surface)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            Connected ecosystem
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.2rem]">
            Three Portals. One Connected School Ecosystem.
          </h2>
          <p className="mt-4 text-base text-[var(--muted-foreground)] sm:text-lg">
            Each portal is purpose-built, while sharing the same school data and
            operational backbone.
          </p>
        </Reveal>

        <div className="space-y-16 lg:space-y-24">
          {portals.map((portal, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal key={portal.id}>
                <article
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-14 ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div>
                    <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                      {portal.eyebrow}
                    </p>
                    <h3 className="mt-3 text-[1.45rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[1.75rem]">
                      {portal.heading}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[var(--muted-foreground)]">
                      {portal.summary}
                    </p>
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                      {portal.capabilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-[var(--foreground)]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative">
                    <div
                      aria-hidden
                      className={`absolute -inset-4 rounded-[1.75rem] opacity-70 ${
                        portal.accent === "navy"
                          ? "bg-[radial-gradient(circle_at_30%_20%,rgba(11,61,110,0.12),transparent_60%)]"
                          : portal.accent === "sky"
                            ? "bg-[radial-gradient(circle_at_70%_30%,rgba(43,127,255,0.12),transparent_60%)]"
                            : "bg-[radial-gradient(circle_at_40%_40%,rgba(255,122,26,0.1),transparent_60%)]"
                      }`}
                    />
                    <BrowserFrame shot={shotMap[portal.id]} className="relative" />
                    <p className="mt-3 text-center text-xs font-medium tracking-wide text-[var(--muted-foreground)]">
                      {portal.name} · live product screenshot
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
