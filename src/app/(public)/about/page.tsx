"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { LazyImage } from "@/components/ui/LazyImage";
import { Reveal } from "@/components/ui/Reveal";

export default function AboutPage() {
  const { siteContent } = useTaksh();

  return (
    <div className="bg-white pb-24">
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
            About TAKSH
          </p>
          <h1 className="mt-4 font-display text-4xl font-normal leading-[1.12] text-ink sm:text-[3.5rem]">
            A private reading room for the{" "}
            <span className="text-highlight">business, law,</span> and{" "}
            <span className="text-highlight">curation</span> of art.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-[1.75] text-ink-muted">
            {siteContent.aboutBody}
          </p>
          <div className="mt-10 overflow-hidden border border-border bg-white">
            <div className="aspect-[21/9] w-full overflow-hidden">
              <LazyImage
                src="/images/hero-gallery.jpg"
                alt="Sunlit gallery interior"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          {[
            {
              num: "I",
              title: "Art Law & Provenance",
              body: "Practical legal literacy on title verification, antiquity export regulation, gallery consignment contracts, and authenticity disputes.",
            },
            {
              num: "II",
              title: "Art Market Strategy",
              body: "Pricing discipline, auction guarantees, fair economics, and advisory positioning designed for MBAs, dealers, and collectors.",
            },
            {
              num: "III",
              title: "Curatorial Atelier",
              body: "Exhibition architecture, studio visits, loan protocols, and sharp critical writing tailored for BFA/MFA graduates and curators.",
            },
            {
              num: "IV",
              title: "Discreet Cohort Model",
              body: "Small live Zoom salons capped at 15–25 participants, protected reading-room dossiers, and direct faculty evaluation.",
            },
          ].map((item) => (
            <div key={item.num} className="border-t border-ink pt-6">
              <p className="font-display italic text-lg text-accent">
                {item.num}.
              </p>
              <h2 className="mt-2 font-display text-2xl font-normal text-ink">
                {item.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-border bg-cream p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">
              Interested in the upcoming season?
            </h3>
            <p className="mt-1.5 text-sm text-ink-muted">
              Browse active cohorts or write to our admissions desk.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-accent transition-colors"
            >
              Programs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact"
              className="border border-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-ink hover:bg-white transition-colors"
            >
              Enquire
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
