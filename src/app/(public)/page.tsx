"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { TEAM } from "@/lib/site";
import { AudiencePaths } from "@/components/AudiencePaths";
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
        <div className="wrap pointer-events-none relative z-10 lg:flex lg:min-h-[min(760px,calc(100svh-5rem))] lg:items-center">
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
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%]">
          <div className="hero-photo h-[22rem] overflow-hidden sm:h-[30rem] lg:h-full">
            <img
              src="/images/hero-seminar.webp"
              alt="Students seated at a gallery talk, one raising a hand to ask a question"
              fetchPriority="high"
              className="h-full w-full object-cover object-[42%_50%]"
            />
          </div>
          <nav
            aria-label="Certificate programmes"
            className="bg-brand px-[clamp(20px,5vw,64px)] pb-10 pt-4 lg:absolute lg:bottom-0 lg:right-0 lg:w-[27rem] lg:px-8 lg:pb-5 lg:pt-6"
          >
            <p className="font-medium text-gold">Certificate programmes</p>
            <ul className="mt-2 divide-y divide-white/20">
              {programmes.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/courses/${c.slug}`}
                    className="group flex min-h-14 items-center justify-between gap-4 py-3 text-lg"
                  >
                    {c.title}
                    <ArrowRight className="h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-16">
          <h2 className="h-section text-brand lg:col-span-6">
            Artists create the work. Law defines its ownership. Markets realise
            its value.
          </h2>
          <div className="lg:col-span-6 lg:pt-2">
            <p className="text-lg leading-relaxed text-ink-muted lg:text-xl lg:leading-relaxed">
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
