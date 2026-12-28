"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { APPROACH, OUTCOMES } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { EnquireBand } from "@/components/EnquireBand";

export default function AboutPage() {
  const { siteContent } = useTaksh();

  return (
    <>
      <PageHero
        title={siteContent.aboutHeading}
        intro={siteContent.heroSubtitle}
        image="/images/curatorial.jpg"
      />

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-24">
          <h2 className="h-section text-brand">
            The professional world behind every artwork
          </h2>
          <div className="space-y-6 text-lg leading-[1.75] text-ink-muted">
            <p>
              Artists create the work, law defines its ownership and rights, and
              markets realise its value. These fields have created many new
              professional opportunities, yet they are seldom studied as one.
            </p>
            <p>{siteContent.aboutBody}</p>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="wrap">
          <h2 className="h-section text-brand">How we teach</h2>
          <dl className="mt-16 grid gap-x-24 gap-y-14 md:grid-cols-2">
            {APPROACH.map((item) => (
              <div key={item.title} className="border-t border-brand/25 pt-8">
                <dt className="h-item text-brand">
                  {item.title}
                </dt>
                <dd className="mt-3 text-lg leading-[1.75] text-ink-muted">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="h-section text-brand">What you leave with</h2>
            <Link href="/courses" className="btn btn-green mt-10">
              View programmes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="divide-y divide-border border-y border-border">
            {OUTCOMES.map((o) => (
              <div key={o.title} className="grid gap-2 py-8 sm:grid-cols-2 sm:gap-8">
                <dt className="font-display text-xl text-brand">{o.title}</dt>
                <dd className="leading-relaxed text-ink-muted">{o.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <EnquireBand />
    </>
  );
}
