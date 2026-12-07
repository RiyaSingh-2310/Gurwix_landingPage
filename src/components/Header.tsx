import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)]/80 bg-[var(--surface)]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.35rem] w-full max-w-6xl items-center px-5 sm:px-8 lg:px-10">
        <Image
          src="/logo/gurwix-logo.png"
          alt="Gurwix"
          width={1729}
          height={516}
          className="h-9 w-auto object-contain object-left sm:h-10"
          preload
          unoptimized
        />
      </div>
    </header>
  );
}
