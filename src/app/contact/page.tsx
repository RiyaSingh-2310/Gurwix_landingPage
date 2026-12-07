import type { Metadata } from "next";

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
        <section className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            Contact Us
          </p>
          <h1 className="mt-3 text-[2rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.4rem]">
            We’re here to help.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">
            For product questions, partnership inquiries, or support related to
            the Gurwix School Management System, reach out to our team.
          </p>

          <div className="mt-10 space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">
                Email
              </h2>
              <a
                href="mailto:support@gurwix.com"
                className="mt-2 inline-block text-sm text-[var(--brand)] hover:underline"
              >
                support@gurwix.com
              </a>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">
                Product
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                Gurwix School Management System — Admin, Teachers, and Parent
                portals for connected school operations.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
