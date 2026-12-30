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
          <h2 className="h-section text-ink">
            Where Art, Law and Business Come Together.
          </h2>
          <div className="space-y-6 text-lg leading-[1.75] text-ink-muted">
            <p>
              TAKSH – School of Applied Studies is an interdisciplinary school
              that connects art, law and business, turning academic knowledge
              into professional practice.
            </p>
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
          <h2 className="h-section text-ink">Our Approach</h2>
          <p className="mt-6 max-w-3xl text-lg leading-[1.75] text-ink-muted">
            Art schools usually focus on creating art, while business and law
            schools rarely teach how the art world works. TAKSH brings these
            together. Our learners do not have to choose between art and
            business; they learn to understand and work with both.
          </p>
          <dl className="mt-14 grid gap-x-24 gap-y-14 md:grid-cols-2">
            {APPROACH.map((item) => (
              <div key={item.title} className="border-t border-brand/25 pt-8">
                <dt className="h-item text-ink">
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
            <h2 className="h-section text-ink">Our Purpose</h2>
            <p className="mt-6 text-lg leading-[1.75] text-ink-muted">
              By connecting art, law and business, we seek to equip learners
              with the knowledge and perspective to explore new professional
              pathways in the art world, and respond to emerging opportunities.
            </p>
            <p className="mt-4 text-lg leading-[1.75] text-ink-muted">
              At TAKSH, we connect disciplines, bridge knowledge gaps and open
              pathways to specialised professional practice.
            </p>
            <Link href="/courses" className="btn btn-green mt-10">
              View programmes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="divide-y divide-border border-y border-border">
            {OUTCOMES.map((o) => (
              <div key={o.title} className="grid gap-2 py-8 sm:grid-cols-2 sm:gap-8">
                <dt className="font-display text-xl text-ink">{o.title}</dt>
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
