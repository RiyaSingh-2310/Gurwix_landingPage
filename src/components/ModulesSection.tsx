"use client";

import Image from "next/image";
import {
  BookOpen,
  GraduationCap,
  MessagesSquare,
  Settings2,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { moduleCategories } from "@/data/content";
import { screenshots } from "@/data/screenshots";

const icons: LucideIcon[] = [
  BookOpen,
  GraduationCap,
  Users,
  Wallet,
  MessagesSquare,
  Settings2,
];

const featuredShot =
  screenshots.find((s) => s.id === "admin-attendance-desktop") ??
  screenshots.find((s) => s.id === "admin-dashboard-desktop")!;

const workflowShot =
  screenshots.find((s) => s.id === "teacher-homework-desktop") ??
  screenshots.find((s) => s.id === "teacher-dashboard-desktop")!;

export default function ModulesSection() {
  const [featured, ...rest] = moduleCategories;

  return (
    <section id="modules" className="pad-section scroll-mt-24 bg-[var(--surface)]">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Modules"
            title="Verified school management modules"
            description="Mapped against live Admin, Teacher, and Parent portal navigation — only modules that exist in the product."
          />
        </Reveal>

        {featured ? (
          <Reveal className="mt-14">
            <div className="grid items-stretch overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-[var(--background)] lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-7 sm:p-9 lg:p-10">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                  <BookOpen className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="display text-[1.45rem] sm:text-[1.7rem]">{featured.title}</h3>
                <p className="lede mt-3 text-sm sm:text-base">
                  Classes, timetable, exams, homework, and lesson planning stay connected across admin and teacher workflows.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {featured.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-sm text-[var(--foreground)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative min-h-[16rem] border-t border-[var(--border)] lg:min-h-full lg:border-t-0 lg:border-l">
                <Image
                  src={featuredShot.src}
                  alt={featuredShot.alt}
                  width={featuredShot.width}
                  height={featuredShot.height}
                  className="h-full w-full object-cover object-top"
                  sizes="(max-width: 1024px) 92vw, 520px"
                />
              </div>
            </div>
          </Reveal>
        ) : null}

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="overflow-hidden rounded-[1.35rem] border border-[var(--border)] bg-[var(--background)] shadow-[var(--shadow-sm)]">
              <div className="border-b border-[var(--border)] px-5 py-4">
                <p className="text-sm font-semibold text-[var(--foreground)]">Teacher workflow in focus</p>
                <p className="mt-1 text-xs text-[var(--muted)]">Homework & assignments · live screenshot</p>
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={workflowShot.src}
                  alt={workflowShot.alt}
                  width={workflowShot.width}
                  height={workflowShot.height}
                  className="h-full w-full object-cover object-top"
                  sizes="(max-width: 1024px) 92vw, 420px"
                />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-7 sm:grid-cols-2">
            {rest.map((category, index) => {
              const Icon = icons[index + 1] ?? Settings2;
              return (
                <Reveal key={category.title} delay={index * 0.04}>
                  <article>
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-base font-semibold tracking-tight text-[var(--foreground)]">
                      {category.title}
                    </h3>
                    <ul className="mt-3 space-y-1.5">
                      {category.items.map((item) => (
                        <li key={item} className="text-sm leading-relaxed text-[var(--muted)]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
