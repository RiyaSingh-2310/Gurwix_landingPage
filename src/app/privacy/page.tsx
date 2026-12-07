import type { Metadata } from "next";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Privacy Policy | Gurwix",
  description: "Privacy Policy for the Gurwix School Management System website.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[var(--background)]">
        <section className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            Privacy Policy
          </p>
          <h1 className="mt-3 text-[2rem] font-semibold tracking-tight text-[var(--foreground)] sm:text-[2.4rem]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">
            Last updated: December 7, 2026
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-[var(--muted-foreground)]">
            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                Overview
              </h2>
              <p className="mt-3">
                This Privacy Policy explains how the Gurwix marketing website
                handles information. This website is a public product site used
                to introduce the Gurwix School Management System.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                Information we collect
              </h2>
              <p className="mt-3">
                This marketing website does not require account creation or
                login. If you contact us by email, we receive the information
                you choose to share in that message, such as your name, email
                address, and inquiry details.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                How we use information
              </h2>
              <p className="mt-3">
                Contact information is used only to respond to your inquiry and
                provide relevant product information. We do not sell personal
                information collected through this website.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                Cookies and analytics
              </h2>
              <p className="mt-3">
                The website may use standard hosting or browser technologies
                required for page delivery and security. Any future analytics
                tools will be configured to respect applicable privacy
                requirements.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                Contact
              </h2>
              <p className="mt-3">
                For privacy-related questions, contact{" "}
                <a
                  href="mailto:support@gurwix.com"
                  className="font-medium text-[var(--brand)] hover:underline"
                >
                  support@gurwix.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
