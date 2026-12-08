"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { heroScreenshots } from "@/data/screenshots";
import { scrollToId } from "@/lib/scroll";

export default function HeroSection() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yDesktop = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 56]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden hero-canvas">
      <div className="shell relative pt-8 pb-5 text-center sm:pt-10 sm:pb-6 lg:pt-12">
        <div className="mx-auto max-w-4xl animate-[rise_0.75s_ease-out_both]">
          <Image
            src="/logo/gurwix-logo.png"
            alt="Gurwix"
            width={1729}
            height={516}
            className="mx-auto h-10 w-auto object-contain sm:h-11 lg:h-12"
            preload
            unoptimized
          />
          <p className="eyebrow mt-4 justify-center before:content-none">
            School Management System
          </p>
          <h1 className="display mx-auto mt-3 max-w-3xl text-[2rem] sm:text-[2.85rem] lg:text-[3.25rem]">
            School operations,
            <span className="block text-[var(--navy-800)]">beautifully connected.</span>
          </h1>
          <p className="lede mx-auto mt-4 max-w-2xl text-base sm:text-lg">
            Gurwix unifies administrators, teachers, and parents in one intelligent
            platform — designed for clarity, speed, and everyday school work.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={() => scrollToId("portal-ecosystem")} className="btn btn-primary">
              Explore the portals
            </button>
            <button type="button" onClick={() => scrollToId("screenshot-gallery")} className="btn btn-secondary">
              View live screens
            </button>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[90rem] px-3 pb-14 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
        <motion.div style={{ y: yDesktop }} className="relative animate-[rise_0.9s_ease-out_0.08s_both]">
          <BrowserFrame shot={heroScreenshots.web} priority className="mx-auto w-full max-w-5xl" />
          <motion.div
            className="absolute right-[1%] bottom-[-7%] hidden w-[21%] max-w-[12.5rem] sm:block lg:right-[5%]"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <PhoneFrame shot={heroScreenshots.mobile} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
