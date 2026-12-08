"use client";

import Image from "next/image";
import {
  BookOpen,
  ClipboardList,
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

function ModuleHeading({
  icon: Icon,
  title,
  iconClassName = "h-9 w-9 rounded-lg",
  iconSize = "h-4 w-4",
  titleClassName = "text-base font-semibold tracking-tight text-[var(--foreground)]",
}: {
  icon: LucideIcon;
  title: string;
  iconClassName?: string;
  iconSize?: string;
  titleClassName?: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        className={`inline-flex shrink-0 items-center justify-center bg-[var(--brand-soft)] text-[var(--brand)] ${iconClassName}`}
      >
        <Icon className={iconSize} strokeWidth={1.75} />
      </div>
      <h3 className={`min-w-0 ${titleClassName}`}>{title}</h3>
    </div>
  );
}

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
            <div className="grid overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-[var(--background)] lg:grid-cols-2 lg:items-stretch">
              <div className="relative z-10 flex flex-col justify-center border-[var(--border)] p-7 sm:p-9 lg:border-r lg:p-10">
                <ModuleHeading
                  icon={BookOpen}
                  title={featured.title}
                  iconClassName="h-11 w-11 rounded-xl"
                  iconSize="h-5 w-5"
                  titleClassName="display text-[1.45rem] text-[var(--foreground)] sm:text-[1.7rem]"
                />
                <p className="lede mt-3 pl-14 text-sm sm:text-base">
                  Classes, timetable, exams, homework, and lesson planning stay
                  connected across admin and teacher workflows.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 pl-14">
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
              <div className="relative isolate min-h-[14rem] border-t border-[var(--border)] bg-[var(--surface-muted)] sm:min-h-[18rem] lg:min-h-0 lg:border-t-0">
                <div className="absolute inset-0 p-3 sm:p-4 lg:p-5">
                  <div className="relative h-full w-full overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-[var(--shadow-sm)]">
                    <Image
                      src={featuredShot.src}
                      alt={featuredShot.alt}
                      width={featuredShot.width}
                      height={featuredShot.height}
                      className="h-full w-full object-cover object-left-top"
                      sizes="(max-width: 1024px) 92vw, 520px"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="overflow-hidden rounded-[1.35rem] border border-[var(--border)] bg-[var(--background)] shadow-[var(--shadow-sm)]">
              <div className="border-b border-[var(--border)] px-5 py-4">
                <ModuleHeading
                  icon={ClipboardList}
                  title="Teacher workflow in focus"
                  titleClassName="text-sm font-semibold text-[var(--foreground)]"
                />
                <p className="mt-1 pl-12 text-xs text-[var(--muted)]">
                  Homework & assignments · live screenshot
                </p>
              </div>
              <div className="relative aspect-[16/10] bg-[var(--surface-muted)] p-3 sm:p-4">
                <div className="relative h-full w-full overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-[var(--shadow-sm)]">
                  <Image
                    src={workflowShot.src}
                    alt={workflowShot.alt}
                    width={workflowShot.width}
                    height={workflowShot.height}
                    className="h-full w-full object-cover object-left-top"
                    sizes="(max-width: 1024px) 92vw, 420px"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-7 sm:grid-cols-2">
            {rest.map((category, index) => {
              const Icon = icons[index + 1] ?? Settings2;
              return (
                <Reveal key={category.title} delay={index * 0.04}>
                  <article className="min-w-0">
                    <ModuleHeading icon={Icon} title={category.title} />
                    <ul className="mt-3 space-y-1.5 pl-12">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-relaxed text-[var(--muted)]"
                        >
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
