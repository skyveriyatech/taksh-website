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

      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 className="h-section text-brand lg:col-span-5">
            The professional world behind every artwork
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-ink-muted lg:col-span-7 lg:text-xl lg:leading-relaxed">
            <p>
              Artists create the work, law defines its ownership and rights, and
              markets realise its value. These fields have created many new
              professional opportunities, yet they are seldom studied as one.
            </p>
            <p>{siteContent.aboutBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="wrap">
          <h2 className="h-section text-brand">How we teach</h2>
          <dl className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {APPROACH.map((item) => (
              <div key={item.title} className="border-t border-brand pt-6">
                <dt className="font-display text-[1.75rem] leading-tight text-brand">
                  {item.title}
                </dt>
                <dd className="mt-3 text-lg leading-relaxed text-ink-muted">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="h-section text-brand">What you leave with</h2>
            <Link href="/courses" className="btn btn-green mt-8">
              View programmes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="divide-y divide-border border-y border-border lg:col-span-7">
            {OUTCOMES.map((o) => (
              <div key={o.title} className="grid gap-2 py-6 sm:grid-cols-2 sm:gap-8">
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
