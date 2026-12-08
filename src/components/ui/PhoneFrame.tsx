"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import type { ScreenshotItem } from "@/data/screenshots";

type PhoneFrameProps = {
  shot: ScreenshotItem;
  className?: string;
  interactive?: boolean;
};

export function PhoneFrame({
  shot,
  className = "",
  interactive = true,
}: PhoneFrameProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`overflow-hidden rounded-[1.7rem] border-[3px] border-[var(--navy-950)] bg-[var(--navy-950)] shadow-[var(--shadow-lg)] ${className}`}
      whileHover={
        interactive && !reduce
          ? { y: -6, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }
          : undefined
      }
    >
      <div className="mx-auto mt-2 mb-1.5 h-1.5 w-14 rounded-full bg-[#31415f]" />
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.25rem] bg-white">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          className="h-full w-full object-cover object-top"
          sizes="220px"
        />
      </div>
      <div className="mx-auto my-2 h-1 w-10 rounded-full bg-[#31415f]" />
    </motion.div>
  );
}
