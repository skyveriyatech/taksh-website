import React from "react";
import type { Metadata } from "next";
import { TEAM } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { EnquireBand } from "@/components/EnquireBand";

export const metadata: Metadata = {
  title: "Our team | TAKSH School of Applied Studies",
  description:
    "Meet the founder and advisors of TAKSH: practitioners across art, law, curation, writing and the art market.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="The people behind TAKSH"
        intro="A founder and advisors whose work spans art advisory, law, curation, writing and studio practice."
      />
      <div className="wrap divide-y divide-brand/25">
        {TEAM.map((m, i) => (
          <section
            key={m.slug}
            id={m.slug}
            className="section grid scroll-mt-20 gap-12 lg:grid-cols-12 lg:gap-24"
          >
            <div className="aspect-[4/5] max-w-md overflow-hidden lg:col-span-5">
              <img
                src={m.image}
                alt={m.name}
                loading={i === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-lg text-ink-muted">{m.role}</p>
              <h2 className="h-section mt-2 text-brand">{m.name}</h2>
              <div className="mt-8 max-w-2xl space-y-6 text-lg leading-[1.75] text-ink-muted">
                {m.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
      <EnquireBand />
    </>
  );
}
