"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portals } from "@/data/content";
import {
  heroScreenshots,
  screenshotsByPortal,
  type PortalId,
} from "@/data/screenshots";

const primaryShot = {
  admin: heroScreenshots.web,
  teacher: heroScreenshots.teacher,
  parent: heroScreenshots.parent,
} as const;

const mobileShot: Record<PortalId, ReturnType<typeof screenshotsByPortal>[number] | undefined> = {
  admin: screenshotsByPortal("admin").find((s) => s.device === "mobile"),
  teacher: screenshotsByPortal("teacher").find((s) => s.device === "mobile"),
  parent: screenshotsByPortal("parent").find((s) => s.device === "mobile"),
};

const toneGlow = {
  navy: "bg-[radial-gradient(circle_at_30%_20%,rgba(11,61,110,0.16),transparent_62%)]",
  sky: "bg-[radial-gradient(circle_at_70%_30%,rgba(19,80,138,0.14),transparent_62%)]",
  sand: "bg-[radial-gradient(circle_at_40%_40%,rgba(239,90,33,0.14),transparent_62%)]",
} as const;

export default function PortalEcosystem() {
  const reduce = useReducedMotion();

  return (
    <section id="portal-ecosystem" className="pad-section scroll-mt-24 bg-[var(--surface)]">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Portals"
            title="Three portals. One connected school ecosystem."
            description="Each experience is purpose-built for its role, while sharing the same school data and operational backbone."
          />
        </Reveal>

        <div className="mt-16 space-y-24 lg:space-y-32">
          {portals.map((portal, index) => {
            const reverse = index % 2 === 1;
            const secondary = screenshotsByPortal(portal.id).find(
              (s) => s.device === "web" && s.id !== primaryShot[portal.id].id,
            );
            const phone = mobileShot[portal.id];

            return (
              <Reveal key={portal.id}>
                <article
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div>
                    <p className="eyebrow">{portal.eyebrow}</p>
                    <h3 className="display mt-4 text-[1.55rem] sm:text-[1.95rem]">
                      {portal.heading}
                    </h3>
                    <p className="lede mt-4 text-base">{portal.summary}</p>
                    <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                      {portal.capabilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--foreground)]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative overflow-visible px-1 pb-12 sm:px-2">
                    <div aria-hidden className={`absolute -inset-5 rounded-[2rem] opacity-90 ${toneGlow[portal.tone]}`} />
                    <motion.div
                      className="relative"
                      whileHover={reduce ? undefined : { scale: 1.01 }}
                      transition={{ duration: 0.35 }}
                    >
                      <BrowserFrame shot={primaryShot[portal.id]} />
                      {secondary ? (
                        <div
                          className={`absolute -bottom-8 w-[48%] max-w-[15rem] ${
                            reverse ? "-left-2 sm:-left-5" : "-right-2 sm:-right-5"
                          }`}
                        >
                          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-[var(--shadow-md)]">
                            <div className="relative aspect-[16/10]">
                              <Image
                                src={secondary.src}
                                alt={secondary.alt}
                                width={secondary.width}
                                height={secondary.height}
                                className="h-full w-full object-cover object-top"
                                sizes="240px"
                              />
                            </div>
                          </div>
                        </div>
                      ) : null}
                      {phone ? (
                        <div
                          className={`absolute top-[18%] hidden w-[30%] max-w-[8.5rem] sm:block ${
                            reverse ? "right-0 translate-x-1/4" : "left-0 -translate-x-1/4"
                          }`}
                        >
                          <PhoneFrame shot={phone} />
                        </div>
                      ) : null}
                    </motion.div>
                    <p className="relative mt-6 text-center text-xs font-medium tracking-wide text-[var(--muted)]">
                      {portal.name} · captured from the live product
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
