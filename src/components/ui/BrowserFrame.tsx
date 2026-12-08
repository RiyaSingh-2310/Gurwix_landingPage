"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import type { ScreenshotItem } from "@/data/screenshots";

type BrowserFrameProps = {
  shot: ScreenshotItem;
  className?: string;
  priority?: boolean;
  interactive?: boolean;
};

export function BrowserFrame({
  shot,
  className = "",
  priority,
  interactive = true,
}: BrowserFrameProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`overflow-hidden rounded-[1.15rem] border border-[var(--border)] bg-white shadow-[var(--shadow-lg)] ${className}`}
      whileHover={
        interactive && !reduce
          ? { y: -5, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }
          : undefined
      }
    >
      <div className="frame-chrome">
        <span className="dot bg-[#ff5f57]" />
        <span className="dot bg-[#febc2e]" />
        <span className="dot bg-[#28c840]" />
        <span className="ml-2 flex h-6 min-w-0 flex-1 items-center truncate rounded-md bg-white/90 px-3 text-[0.68rem] text-[var(--muted)] ring-1 ring-[var(--border)]">
          gurwix · {shot.module.toLowerCase()}
        </span>
      </div>
      <div className="relative aspect-[16/10] bg-[var(--surface-muted)]">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          className="h-full w-full object-cover object-top"
          sizes="(max-width: 1024px) 94vw, 920px"
          preload={priority}
        />
      </div>
    </motion.div>
  );
}
