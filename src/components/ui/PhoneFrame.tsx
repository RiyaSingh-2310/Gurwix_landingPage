import Image from "next/image";
import type { ScreenshotItem } from "@/data/screenshots";

type PhoneFrameProps = {
  shot: ScreenshotItem;
  className?: string;
};

export function PhoneFrame({ shot, className = "" }: PhoneFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-[1.5rem] border-[3px] border-[#1A2438] bg-[#1A2438] shadow-[0_18px_40px_rgba(16,29,53,0.24)] ${className}`}
    >
      <div className="mx-auto mt-1.5 mb-1 h-1 w-10 rounded-full bg-[#2C3A55]" />
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.1rem] bg-white">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          className="h-full w-full object-contain object-top"
          sizes="180px"
        />
      </div>
      <div className="mx-auto my-1.5 h-1 w-8 rounded-full bg-[#2C3A55]" />
    </div>
  );
}
