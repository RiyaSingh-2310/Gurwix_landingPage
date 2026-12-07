import Image from "next/image";
import type { ScreenshotItem } from "@/data/screenshots";

type BrowserFrameProps = {
  shot: ScreenshotItem;
  className?: string;
  priority?: boolean;
};

export function BrowserFrame({ shot, className = "", priority }: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[0_24px_60px_rgba(16,29,53,0.12)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-[var(--border)] bg-[#F7F9FC] px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-white/90 ring-1 ring-[var(--border)]" />
      </div>
      <div className="relative aspect-[16/10] bg-[var(--surface-soft)]">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          className="h-full w-full object-contain object-top"
          sizes="(max-width: 1024px) 92vw, 720px"
          preload={priority}
        />
      </div>
    </div>
  );
}
