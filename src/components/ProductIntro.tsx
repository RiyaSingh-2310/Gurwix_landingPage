"use client";

import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { introPillars } from "@/data/content";
import { heroScreenshots } from "@/data/screenshots";

export default function ProductIntro() {
  return (
    <section id="product-intro" className="pad-section scroll-mt-24 bg-[var(--background)]">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Product"
            title="A school system designed as one product, not three disconnected apps."
            description="Gurwix connects administration, teaching, and family communication through portals that share the same operational backbone."
          />
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <div className="relative pb-10 pr-6">
              <div className="overflow-hidden rounded-[1.35rem] border border-[var(--border)] bg-white shadow-[var(--shadow-lg)]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={heroScreenshots.parent.src}
                    alt={heroScreenshots.parent.alt}
                    width={heroScreenshots.parent.width}
                    height={heroScreenshots.parent.height}
                    className="h-full w-full object-cover object-top"
                    sizes="(max-width: 1024px) 92vw, 560px"
                  />
                </div>
              </div>
              <div className="absolute right-0 bottom-0 w-[36%] max-w-[10rem]">
                <div className="overflow-hidden rounded-[1.4rem] border-[3px] border-[var(--navy-950)] bg-[var(--navy-950)] shadow-[var(--shadow-md)]">
                  <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.05rem] bg-white">
                    <Image
                      src={heroScreenshots.mobile.src}
                      alt={heroScreenshots.mobile.alt}
                      width={heroScreenshots.mobile.width}
                      height={heroScreenshots.mobile.height}
                      className="h-full w-full object-cover object-top"
                      sizes="180px"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-10">
            {introPillars.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="border-l-2 border-[var(--accent)] pl-5">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="lede mt-2 text-sm sm:text-base">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
