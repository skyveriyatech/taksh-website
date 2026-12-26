"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { TEAM } from "@/lib/site";
import { AudiencePaths } from "@/components/AudiencePaths";
import { BookStage } from "@/components/BookStage";
import { ThreeReadings } from "@/components/ThreeReadings";
import { ProgrammeFeature } from "@/components/ProgrammeFeature";
import { EnquireBand } from "@/components/EnquireBand";

export default function HomePage() {
  const { courses, siteContent } = useTaksh();
  const programmes = courses.filter((c) => c.status === "published").slice(0, 3);
  const [founder, ...advisors] = TEAM;

  return (
    <>
      <section className="relative overflow-hidden bg-brand text-white">
        <div className="wrap pointer-events-none relative z-10 lg:flex lg:min-h-[min(720px,calc(100svh-10.6rem))] lg:items-center">
          <div className="animate-fade-up pointer-events-auto py-14 sm:py-20 lg:w-[45%]">
            <h1 className="font-display text-[clamp(2.6rem,5.1vw,4.6rem)] !leading-[1.05]">
              {siteContent.heroTitle}
            </h1>
            <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-white/85 sm:text-xl">
              {siteContent.heroSubtitle}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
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
        <div className="relative h-[23rem] sm:h-[32rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%]">
          <div className="hero-photo absolute inset-0 bg-[linear-gradient(170deg,#f7f8f5_20%,#d3dcd4)]" />
          <BookStage className="absolute inset-0 touch-pan-y" />
        </div>
      </section>

      <nav aria-label="Certificate programmes" className="border-t border-white/20 bg-brand text-white">
        <ul className="wrap grid lg:grid-cols-2 lg:gap-16">
          {programmes.map((c) => (
            <li key={c.id} className="border-white/20 max-lg:[&+li]:border-t">
              <Link
                href={`/courses/${c.slug}`}
                className="group flex min-h-[5.5rem] items-center justify-between gap-4 py-4"
              >
                <span>
                  <span className="block text-sm text-gold">
                    {c.featured ? "Flagship certificate programme" : "Certificate programme"}
                  </span>
                  <span className="mt-0.5 block text-lg font-medium">{c.title}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="py-20 lg:py-28">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="slant-l aspect-[4/3] overflow-hidden lg:col-span-6">
            <img
              src="/images/hero-seminar.webp"
              alt="Students seated at a gallery talk, one raising a hand to ask a question"
              loading="lazy"
              className="h-full w-full object-cover object-[45%_50%]"
            />
          </div>
          <div className="lg:col-span-6">
            <h2 className="h-section text-brand">
              Artists create the work. Law defines its ownership. Markets
              realise its value.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              {siteContent.aboutBody}
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline underline-offset-4"
            >
              About TAKSH
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <ThreeReadings />

      <section className="py-20 lg:py-28">
        <div className="wrap">
          <h2 className="h-section text-brand">Our boutique programmes</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Begin your journey with a programme designed to bring scholarship,
            practice, and industry into meaningful conversation.
          </p>
          <div className="mt-14 space-y-20 lg:space-y-24">
            {programmes.map((course, i) => (
              <ProgrammeFeature key={course.id} course={course} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <AudiencePaths />

      <section className="py-20 lg:py-28">
        <div className="wrap">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="slant-l aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:col-span-6 lg:aspect-square">
              <img
                src={founder.image}
                alt={founder.name}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>
            <div className="lg:col-span-6">
              <h2 className="h-section text-brand">
                Led by people who work in the art world
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">
                TAKSH grew from a gap its founder saw repeatedly: people
                entering the art world with passion but without enough
                professional knowledge or guidance.
              </p>
              <p className="mt-8 font-display text-2xl text-brand">
                {founder.name}
              </p>
              <p className="mt-1 text-ink-muted">
                {founder.role}. In the Indian art world since 2013, with an MBA,
                LLB and LLM.
              </p>
              <Link href="/team" className="btn btn-line mt-8">
                Meet the team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <ul className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {advisors.map((m) => (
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
                  <p className="mt-5 font-display text-2xl text-brand">{m.name}</p>
                  <p className="mt-1 text-ink-muted">
                    {m.role}. {m.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquireBand />
    </>
  );
}
