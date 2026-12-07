import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10">
        <div className="max-w-md space-y-3">
          <Image
            src="/logo/gurwix-logo.png"
            alt="Gurwix"
            width={1729}
            height={516}
            className="h-8 w-auto object-contain object-left"
            unoptimized
          />
          <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
            Gurwix School Management System connects administrators, teachers and
            parents through one intelligent platform.
          </p>
          <p className="text-sm text-[var(--muted-foreground)]">
            Smarter School Management System.
          </p>
        </div>
        <p className="text-sm text-[var(--muted-foreground)]">
          © 2026 Gurwix. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
