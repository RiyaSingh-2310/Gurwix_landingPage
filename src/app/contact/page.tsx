import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Contact Us | Gurwix",
  description: "Get in touch with the Gurwix School Management System team.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[var(--background)]">
        <section className="shell pad-section max-w-3xl">
          <p className="eyebrow">Contact Us</p>
          <h1 className="display mt-3 text-[2rem] sm:text-[2.5rem]">We’re here to help.</h1>
          <p className="lede mt-4 text-base sm:text-lg">
            For product questions, partnership inquiries, or support related to the Gurwix School Management System, reach out to our team.
          </p>

          <div className="mt-10 space-y-8 border-t border-[var(--border)] pt-8">
            <div>
              <h2 className="text-sm font-semibold tracking-wide text-[var(--foreground)] uppercase">Email</h2>
              <a
                href="mailto:support@gurwix.com"
                className="mt-2 inline-block text-base font-medium text-[var(--brand)] transition hover:text-[var(--brand-strong)]"
              >
                support@gurwix.com
              </a>
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-wide text-[var(--foreground)] uppercase">Product</h2>
              <p className="lede mt-2 text-sm sm:text-base">
                Gurwix School Management System — Admin, Teachers, and Parent portals for connected school operations.
              </p>
            </div>
            <Link href="/" className="inline-flex text-sm font-medium text-[var(--muted)] transition hover:text-[var(--brand)]">
              ← Back to home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
