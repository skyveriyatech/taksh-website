"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { CourseCard } from "@/components/CourseCard";
import { Reveal } from "@/components/ui/Reveal";
import { LazyImage } from "@/components/ui/LazyImage";
import { formatISTDate } from "@/lib/format";

const AUDIENCES = ["Law", "MBA", "BFA / MFA", "Collectors", "Curators", "Galleries"];

export default function HomePage() {
  const { courses, batches, siteContent } = useTaksh();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const publishedCourses = courses.filter((c) => c.status === "published");
  const featuredCourses = publishedCourses.filter((c) => c.featured).slice(0, 3);
  const upcomingBatches = batches.filter((b) => b.status !== "completed").slice(0, 4);

  return (
    <div className="bg-surface">
      {/* Visual-First Split Hero with staggered entrance */}
      <section className="border-b border-border bg-cream overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between px-6 py-16 sm:px-10 lg:col-span-5 lg:py-24 lg:pr-12">
            <p
              className="animate-fade-up text-[11px] font-medium uppercase tracking-[0.22em] text-accent"
              style={{ animationDelay: "60ms" }}
            >
              Art · Law · Market
            </p>

            <div className="my-10 lg:my-0">
              <h1
                className="animate-fade-up font-display text-5xl font-normal leading-[1.06] text-ink sm:text-6xl"
                style={{ animationDelay: "140ms" }}
              >
                Boutique <span className="text-highlight">programs</span> for
                the art world.
              </h1>
              <p
                className="animate-fade-up mt-5 max-w-sm text-sm leading-relaxed text-ink-muted"
                style={{ animationDelay: "230ms" }}
              >
                Live, small-cohort seminars capped at 15–25 fellows.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-wrap items-center gap-5"
                style={{ animationDelay: "310ms" }}
              >
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-accent"
                >
                  Programs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/register"
                  className="border-b border-ink pb-1 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  Apply
                </Link>
              </div>
            </div>

            <p
              className="animate-fade-up text-[11px] uppercase tracking-[0.18em] text-ink-muted"
              style={{ animationDelay: "380ms" }}
            >
              Winter 2027 · Live Online (IST)
            </p>
          </div>

          <div className="relative min-h-[360px] overflow-hidden bg-ink lg:col-span-7 lg:min-h-[620px]">
            <div className="animate-slow-settle h-full w-full">
              <LazyImage
                src="/images/hero-gallery.jpg"
                alt="Minimalist contemporary art gallery"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Single-Line Audience Strip */}
      <section className="border-b border-border bg-white">
        <Reveal>
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-5 sm:px-10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
              Built For
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              {AUDIENCES.map((aud, i) => (
                <React.Fragment key={aud}>
                  <span className="font-display italic text-lg text-ink">{aud}</span>
                  {i < AUDIENCES.length - 1 && (
                    <span className="text-border hidden sm:inline">/</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Curated Programs — Staggered Scroll Reveal */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:py-24">
        <Reveal>
          <div className="flex items-end justify-between gap-4 border-b border-border pb-5">
            <h2 className="font-display text-3xl font-normal text-ink sm:text-5xl">
              Featured <span className="text-highlight">cohorts</span>
            </h2>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-ink hover:text-accent transition-colors"
            >
              All {publishedCourses.length}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredCourses.map((course, idx) => (
            <Reveal key={course.id} delay={idx * 95}>
              <CourseCard course={course} index={idx} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visual Story Diptych */}
      <section className="border-y border-border bg-cream">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <figure className="group overflow-hidden border border-border bg-white">
                <div className="aspect-[16/10] overflow-hidden">
                  <LazyImage
                    src="/images/art-law.jpg"
                    alt="Archival provenance documents and gloves"
                    className="group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-5 py-4 text-xs">
                  <span className="font-medium uppercase tracking-[0.14em] text-ink">
                    01 · Case Dossiers & Live Salons
                  </span>
                  <span className="text-ink-muted hidden sm:inline">
                    Contracts, provenance & valuation
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal className="md:col-span-5" delay={120}>
              <figure className="group h-full overflow-hidden border border-border bg-white flex flex-col">
                <div className="aspect-[4/3] md:aspect-auto md:flex-1 overflow-hidden">
                  <LazyImage
                    src="/images/unsplash-sculpture.jpg"
                    alt="Classical museum marble sculpture"
                    className="group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-5 py-4 text-xs">
                  <span className="font-medium uppercase tracking-[0.14em] text-ink">
                    02 · Direct Critique
                  </span>
                  <span className="text-ink-muted">15–25 seats</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Minimal Schedule List */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:py-24">
        <Reveal>
          <div className="flex items-end justify-between border-b border-border pb-5">
            <h2 className="font-display text-3xl font-normal text-ink sm:text-4xl">
              Upcoming <span className="text-highlight">dates</span>
            </h2>
            <span className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              IST
            </span>
          </div>
        </Reveal>

        <div className="divide-y divide-border border-b border-border">
          {upcomingBatches.map((batch, idx) => {
            const course = courses.find((c) => c.id === batch.courseId);
            if (!course) return null;
            const seatsLeft = Math.max(0, batch.capacity - batch.enrolledCount);
            return (
              <Reveal key={batch.id} delay={idx * 65} y={14}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="group flex flex-col justify-between gap-2 py-5 transition-colors duration-300 hover:bg-cream sm:flex-row sm:items-center sm:px-3"
                >
                  <span className="font-display text-2xl text-ink group-hover:text-accent transition-colors">
                    {course.title}
                  </span>
                  <div className="flex items-center gap-6 text-xs text-ink-muted tabular-nums">
                    <span>{formatISTDate(batch.startDate)}</span>
                    <span className="hidden md:inline">{seatsLeft} seats left</span>
                    <ArrowUpRight className="h-4 w-4 text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Single Monumental Obsidian Quote */}
      <section className="bg-ink text-cream">
        <Reveal y={26}>
          <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:px-10 lg:py-28">
            <blockquote className="font-display italic text-3xl leading-[1.3] text-white sm:text-5xl">
              “{siteContent.testimonials[0]?.quote}”
            </blockquote>
            <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-[#e5b5bc]">
              {siteContent.testimonials[0]?.name} · {siteContent.testimonials[0]?.courseTitle}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Compact FAQ with smooth CSS grid accordion */}
      <section className="mx-auto max-w-3xl px-6 py-16 sm:px-10 lg:py-20">
        <Reveal>
          <div className="divide-y divide-border border-y border-border">
            {siteContent.faqs.slice(0, 4).map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-xl text-ink">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-accent" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-ink-muted" />
                    )}
                  </button>
                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <p className="pb-5 text-sm leading-relaxed text-ink-muted">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Minimal Closing CTA */}
      <section className="border-t border-border bg-cream">
        <Reveal y={16}>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 sm:flex-row sm:items-center sm:px-10">
            <h2 className="font-display text-3xl font-normal text-ink sm:text-4xl">
              Reserve a <span className="text-highlight">seat</span> for Winter 2027.
            </h2>
            <div className="flex items-center gap-5">
              <Link
                href="/register"
                className="bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-accent"
              >
                Register
              </Link>
              <Link
                href="/contact"
                className="border-b border-ink pb-1 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Enquire
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
