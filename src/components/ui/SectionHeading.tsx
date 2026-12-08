import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  children?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  children,
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${light ? "!text-[var(--orange-400)]" : ""}`}>{eyebrow}</p>
      <h2
        className={`display mt-4 text-[1.85rem] sm:text-[2.35rem] lg:text-[2.7rem] ${
          light ? "text-white" : "text-[var(--foreground)]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`lede mt-4 text-base sm:text-lg ${light ? "text-white/70" : ""}`}>
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
