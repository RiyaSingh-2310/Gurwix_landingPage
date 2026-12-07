import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

const binancePlex = localFont({
  src: [
    {
      path: "../assets/fonts/BinancePlex-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/BinancePlex-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/BinancePlex-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-binance-plex",
  display: "swap",
  fallback: ["Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Gurwix | School Management System",
  description:
    "Gurwix brings school administrators, teachers and parents together through one intelligent School Management System.",
  applicationName: "Gurwix",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${binancePlex.variable} h-full antialiased`}>
      <body
        className={`${binancePlex.className} flex min-h-full flex-col bg-[var(--background)] text-[var(--foreground)]`}
      >
        {children}
      </body>
    </html>
  );
}
