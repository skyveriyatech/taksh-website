"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { CourseCard } from "@/components/CourseCard";
import { formatISTDate } from "@/lib/format";

const AUDIENCES = [
  "Law Students",
  "MBA Candidates",
  "BFA & MFA Artists",
  "Art Collectors",
  "Curators",
  "Gallery Principals",
];

export default function HomePage() {
  const { courses, batches, siteContent } = useTaksh();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const publishedCourses = courses.filter((c) => c.status === "published");
  const featuredCourses = publishedCourses.filter((c) => c.featured).slice(0, 3);
  const upcomingBatches = batches.filter((b) => b.status !== "completed").slice(0, 4);

  return (
    <div className="bg-surface">
      {/* Gallery-Grade Minimal Dramatic Hero */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
                {siteContent.heroEyebrow}
              </p>

              <h1 className="mt-6 font-display text-4xl font-normal leading-[1.08] text-ink sm:text-6xl lg:text-[4.25rem]">
                Where <span className="text-highlight">law</span>, capital, and
                the <span className="text-highlight">art world</span> meet in
                sharp focus.
              </h1>

              <p className="mt-7 max-w-xl text-[15px] leading-[1.7] text-ink-muted sm:text-base">
                {siteContent.heroSubtitle}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2.5 bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent"
                >
                  Explore Programs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 border-b border-ink pb-1 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Apply for a Seat
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Dramatic Obsidian Exhibition Index Plate */}
            <div className="lg:col-span-4">
              <div className="bg-ink p-7 text-cream">
                <div className="flex items-center justify-between border-b border-white/15 pb-3.5 text-[10px] uppercase tracking-[0.22em] text-white/60">
                  <span>Winter 2027 Season</span>
                  <span>Live Online</span>
                </div>
                <div className="divide-y divide-white/10">
                  {featuredCourses.map((c, idx) => (
                    <Link
                      key={c.id}
                      href={`/courses/${c.slug}`}
                      className="group flex items-start justify-between gap-3 py-4 transition-opacity hover:opacity-85"
                    >
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#e5b5bc]">
                          0{idx + 1} · {c.category}
                        </p>
                        <p className="mt-1 font-display text-lg leading-snug text-white">
                          {c.title}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-white/40 transition-colors group-hover:text-white" />
                    </Link>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-4 text-[11px] text-white/60">
                  <span>Capped at 15–25 fellows</span>
                  <span className="tabular-nums">IST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Editorial Gallery Plate */}
          <figure className="mt-14 overflow-hidden border border-border bg-white">
            <div className="aspect-[21/9] w-full overflow-hidden bg-cream">
              <img
                src="/images/hero-gallery.jpg"
                alt="Minimalist contemporary art gallery interior"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <span>Plate 01 — Contemporary Exhibition Practice & Market Context</span>
              <span className="font-display italic normal-case tracking-normal text-sm text-ink">
                Mumbai · New Delhi · Live Worldwide
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Audience Positioning Strip */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
              Convened For
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {AUDIENCES.map((aud, i) => (
                <React.Fragment key={aud}>
                  <span className="font-display italic text-[17px] text-ink">
                    {aud}
                  </span>
                  {i < AUDIENCES.length - 1 && (
                    <span className="text-border hidden sm:inline">/</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Curated Programs Grid */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              The Curriculum
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal leading-tight text-ink sm:text-[2.75rem]">
              Curated <span className="text-highlight">boutique</span> programs
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ink hover:text-accent transition-colors"
          >
            All {publishedCourses.length} Programs
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course, idx) => (
            <CourseCard key={course.id} course={course} index={idx} />
          ))}
        </div>
      </section>

      {/* Editorial Method Strip */}
      <section className="border-y border-border bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              The Format
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal leading-tight text-ink sm:text-[2.6rem]">
              Quiet rigor, built for people who{" "}
              <span className="text-highlight">work</span> with art.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Intimate Seminars",
                body: "Live Zoom salons capped at 15–25 fellows so every question, contract clause, or painting receives real attention.",
              },
              {
                num: "02",
                title: "Private Reading Room",
                body: "Annotated consignment templates, auction compendiums, and heritage case dossiers served securely to your portal.",
              },
              {
                num: "03",
                title: "Assessed Briefs",
                body: "Timed evaluations and written legal memos, pricing strategies, or exhibition proposals — auto-saved and reviewed.",
              },
              {
                num: "04",
                title: "Direct Critique",
                body: "Individual written commentary, cohort standings, and recordings archived for every session you attend.",
              },
            ].map((item) => (
              <div key={item.num} className="border-t border-ink pt-5">
                <p className="font-display italic text-lg text-accent tabular-nums">
                  {item.num}
                </p>
                <h3 className="mt-3 text-sm font-semibold uppercase tracking-[0.1em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Cohorts — Gallery Exhibition Schedule */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              Calendar (IST)
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal leading-tight text-ink sm:text-[2.6rem]">
              Upcoming <span className="text-highlight">cohorts</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="text-xs font-medium uppercase tracking-[0.14em] text-ink hover:text-accent transition-colors"
          >
            Private Enquiry →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                <th className="py-4 pr-4">Program & Cohort</th>
                <th className="py-4 px-4">Commences</th>
                <th className="py-4 px-4">Schedule</th>
                <th className="py-4 px-4">Seats</th>
                <th className="py-4 pl-4 text-right">Admission</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {upcomingBatches.map((batch) => {
                const course = courses.find((c) => c.id === batch.courseId);
                if (!course) return null;
                const seatsLeft = Math.max(0, batch.capacity - batch.enrolledCount);
                return (
                  <tr key={batch.id} className="group transition-colors hover:bg-cream">
                    <td className="py-5 pr-4">
                      <p className="font-display text-xl text-ink group-hover:text-accent transition-colors">
                        {course.title}
                      </p>
                      <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-ink-muted">
                        {batch.name}
                      </p>
                    </td>
                    <td className="py-5 px-4 text-xs text-ink tabular-nums">
                      {formatISTDate(batch.startDate)}
                    </td>
                    <td className="py-5 px-4 text-xs text-ink-muted">
                      {batch.scheduleText}
                    </td>
                    <td className="py-5 px-4 text-xs text-ink tabular-nums">
                      {seatsLeft} remaining
                    </td>
                    <td className="py-5 pl-4 text-right">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.12em] text-ink hover:text-accent"
                      >
                        Reserve
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Dramatic Obsidian Testimonials Band */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-2 border-b border-white/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#e5b5bc]">
                Voices from the Room
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal leading-tight text-white sm:text-[2.6rem]">
                Notes from <span className="italic text-[#e5b5bc]">past fellows</span>
              </h2>
            </div>
            <p className="text-[11px] text-white/45">
              Placeholder copy — replace with real reviews in Admin CMS.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:divide-x md:divide-white/15">
            {siteContent.testimonials.map((t, idx) => (
              <figure
                key={t.id}
                className={idx === 0 ? "flex flex-col" : "flex flex-col md:pl-10"}
              >
                <blockquote className="flex-1 font-display italic text-[22px] leading-[1.45] text-white/95">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 border-t border-white/10 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                    {t.name}
                  </p>
                  <p className="mt-1 text-xs text-white/55">{t.courseTitle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="border-b border-border pb-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            Admissions Guide
          </p>
          <h2 className="mt-2 font-display text-3xl font-normal text-ink sm:text-[2.5rem]">
            Frequently <span className="text-highlight">asked</span>
          </h2>
        </div>

        <div className="divide-y divide-border border-b border-border">
          {siteContent.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors"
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
                {isOpen && (
                  <div className="pb-6 text-sm leading-relaxed text-ink-muted max-w-2xl">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing Invitation */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Winter 2027 Intake
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal leading-tight text-ink sm:text-[2.6rem]">
              Request a seat in the{" "}
              <span className="text-highlight">next cohort.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Each program accepts a limited number of fellows across law,
              business, fine arts, collecting, and curatorial practice.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/register"
              className="bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent"
            >
              Register Now
            </Link>
            <Link
              href="/contact"
              className="border-b border-ink pb-1 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Speak With Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
