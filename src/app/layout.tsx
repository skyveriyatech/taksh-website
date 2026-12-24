import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { TakshProvider } from "@/lib/store";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TAKSH — Live Classes, Timed Tests & Learning Platform",
  description:
    "Register, attend live Zoom classes, access recordings and study materials, take timed online tests, and track results on one mobile-first platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream text-ink antialiased">
        <TakshProvider>{children}</TakshProvider>
      </body>
    </html>
  );
}
