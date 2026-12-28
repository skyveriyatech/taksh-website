"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { TEAM } from "@/lib/site";
import { AudiencePaths } from "@/components/AudiencePaths";
import { BookStage } from "@/components/BookStage";
import { ThreeReadings } from "@/components/ThreeReadings";
import { ProgrammeGrid } from "@/components/ProgrammeGrid";
import { EnquireBand } from "@/components/EnquireBand";

export default function HomePage() {
  const { courses, siteContent } = useTaksh();
  const programmes = courses.filter((c) => c.status === "published").slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-brand text-white">
        <div className="wrap pointer-events-none relative z-10 lg:flex lg:min-h-[min(780px,calc(100svh-5.5rem))] lg:items-center">
          <div className="animate-fade-up pointer-events-auto py-16 sm:py-24 lg:w-[42%]">
            <h1 className="h-page">{siteContent.heroTitle}</h1>
            <p className="lead mt-8 max-w-[30rem] text-white/85">
              {siteContent.heroSubtitle}
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link href="/courses" className="btn btn-gold">
                View programmes
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn btn-line-light">
                Enquire now
              </Link>
            </div>
          </div>
        </div>
        <div className="relative h-[24rem] sm:h-[34rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
          <div className="hero-photo absolute inset-0 bg-[linear-gradient(170deg,#ffffff_20%,#dbe3dd)]" />
          <BookStage className="absolute inset-0 touch-pan-y lg:left-[12%]" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h-section text-brand">Our boutique programmes</h2>
            <p className="lead text-ink-muted">
              Begin your journey with a programme designed to bring scholarship,
              practice, and industry into meaningful conversation.
            </p>
          </div>
          <ProgrammeGrid courses={programmes} />
        </div>
      </section>

      <section className="section bg-cream">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="/images/hero-seminar.webp"
              alt="Students seated at a gallery talk, one raising a hand to ask a question"
              loading="lazy"
              className="h-full w-full object-cover object-[45%_50%]"
            />
          </div>
          <div>
            <h2 className="h-section text-brand">
              Artists create the work. Law defines its ownership. Markets
              realise its value.
            </h2>
            <p className="lead text-ink-muted">{siteContent.aboutBody}</p>
            <Link href="/about" className="btn btn-line mt-10">
              About TAKSH
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <ThreeReadings />

      <AudiencePaths />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h-section text-brand">
              Led by people who work in the art world
            </h2>
            <p className="lead text-ink-muted">
              TAKSH grew from a gap its founder saw repeatedly: people entering
              the art world with passion but without enough professional
              knowledge or guidance.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-14 sm:gap-x-8 lg:grid-cols-4">
            {TEAM.map((m) => (
              <li key={m.slug}>
                <Link href={`/team#${m.slug}`} className="group block">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-6 text-ink-muted">{m.role}</p>
                  <p className="h-item mt-1 text-brand">{m.name}</p>
                  <p className="mt-2 leading-relaxed text-ink-muted">{m.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/team" className="btn btn-line mt-16">
            Meet the team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <EnquireBand />
    </>
  );
}
