import React from "react";
import type { Metadata } from "next";
import { TEAM } from "@/lib/site";
import { cn } from "@/lib/format";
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
      {TEAM.map((m, i) => (
        <section
          key={m.slug}
          id={m.slug}
          className={cn("scroll-mt-20 py-16 lg:py-24", i % 2 === 1 && "bg-cream")}
        >
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-2")}>
              <div
                className={cn(
                  "portrait aspect-[4/5] max-w-lg overflow-hidden",
                  i % 2 === 1 ? "slant-r lg:ml-auto" : "slant-l"
                )}
              >
                <img
                  src={m.image}
                  alt={m.name}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="self-center lg:col-span-7">
              <p className="font-medium text-accent">{m.role}</p>
              <h2 className="h-section mt-2 text-brand">{m.name}</h2>
              <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-muted">
                {m.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
      <EnquireBand />
    </>
  );
}
