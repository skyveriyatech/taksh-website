import type { Metadata } from "next";
import { Hanken_Grotesk, Marcellus } from "next/font/google";
import "./globals.css";
import { TakshProvider } from "@/lib/store";

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
});

const display = Marcellus({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
});

export const metadata: Metadata = {
  title: "TAKSH School of Applied Studies | Art, Law and Business",
  description:
    "TAKSH is an interdisciplinary school in Mumbai that connects art, law and business, turning academic knowledge into professional practice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-screen flex flex-col bg-surface text-ink antialiased">
        <TakshProvider>{children}</TakshProvider>
      </body>
    </html>
  );
}
