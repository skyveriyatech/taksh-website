"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { CourseCard } from "@/components/CourseCard";
import { formatISTDate } from "@/lib/format";

export default function HomePage() {
  const { courses, batches, siteContent } = useTaksh();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const publishedCourses = courses.filter((c) => c.status === "published");
  const featuredCourses = publishedCourses.filter((c) => c.featured).slice(0, 3);
  const upcomingBatches = batches.filter((b) => b.status !== "completed").slice(0, 4);

  return (
    <div className="bg-white">
      {/* Editorial Hero — no floating fake dashboard cards */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                {siteContent.heroEyebrow}
              </p>

              <h1 className="mt-4 font-display text-4xl font-normal leading-[1.16] text-ink sm:text-5xl lg:text-[3.5rem]">
                Structured learning,{" "}
                <span className="text-highlight">live</span> with your mentor —
                all in <span className="text-highlight">one place.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
                {siteContent.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-medium text-white hover:bg-brand-hover transition-colors"
                >
                  Explore Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-md border border-border bg-white px-6 py-3 text-sm font-medium text-ink hover:border-brand/40 transition-colors"
                >
                  Register as Student
                </Link>
              </div>
            </div>

            <div className="border-t border-border pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-5">
                <div>
                  <dt className="text-xs text-ink-muted">Published Courses</dt>
                  <dd className="mt-0.5 font-display text-2xl font-semibold text-ink tabular-nums">
                    {publishedCourses.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Live Format</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink">
                    Zoom + Recordings
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Assessments</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink">
                    Timed tests & published ranks
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Academic Programs
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-normal leading-[1.2] text-ink sm:text-[2.25rem]">
              Featured <span className="text-highlight">courses</span>
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            View all {publishedCourses.length} courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* How It Works — clean editorial columns with top hairline */}
      <section className="border-y border-border bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              How It Works
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-normal leading-[1.2] text-ink sm:text-[2.25rem]">
              One platform from enrolment to{" "}
              <span className="text-highlight">results</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Register & verify",
                body: "Create your student account and verify your email. Under-18 students complete guardian consent during sign-up.",
              },
              {
                step: "02",
                title: "Choose a batch",
                body: "Review syllabus modules, faculty details, and IST timings, then submit your enrolment request.",
              },
              {
                step: "03",
                title: "Attend live on Zoom",
                body: "Join directly from your schedule when the link unlocks 10 minutes early. Recordings stay linked afterward.",
              },
              {
                step: "04",
                title: "Tests & feedback",
                body: "Take timed exams with auto-save across five question types. View scores, ranks, and remarks after publishing.",
              },
            ].map((item) => (
              <div key={item.step} className="border-t-2 border-brand/80 pt-5">
                <p className="text-xs font-semibold tracking-wider text-ink-muted tabular-nums">
                  {item.step}
                </p>
                <h3 className="mt-2 text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Batches — crisp institutional table */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Timetable (IST)
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-normal leading-[1.2] text-ink sm:text-[2.25rem]">
              Upcoming <span className="text-highlight">batches</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="text-sm font-semibold text-brand hover:underline"
          >
            Enquire about schedules
          </Link>
        </div>

        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs font-medium uppercase tracking-wider text-ink-muted">
                <th className="py-3.5 pr-4">Course & Batch</th>
                <th className="py-3.5 px-4">Start Date</th>
                <th className="py-3.5 px-4">Schedule</th>
                <th className="py-3.5 px-4">Seats Left</th>
                <th className="py-3.5 pl-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {upcomingBatches.map((batch) => {
                const course = courses.find((c) => c.id === batch.courseId);
                if (!course) return null;
                const seatsLeft = Math.max(0, batch.capacity - batch.enrolledCount);
                return (
                  <tr key={batch.id} className="hover:bg-cream/60 transition-colors">
                    <td className="py-4 pr-4">
                      <p className="font-semibold text-ink">{course.title}</p>
                      <p className="text-xs text-ink-muted">{batch.name}</p>
                    </td>
                    <td className="py-4 px-4 text-ink-muted tabular-nums">
                      {formatISTDate(batch.startDate)}
                    </td>
                    <td className="py-4 px-4 text-ink-muted">
                      {batch.scheduleText}
                    </td>
                    <td className="py-4 px-4 text-ink tabular-nums">
                      {seatsLeft} / {batch.capacity}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="text-xs font-semibold text-brand hover:underline"
                      >
                        Details →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Testimonials — flat editorial quote columns */}
      <section className="border-y border-border bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Student Feedback
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-normal leading-[1.2] text-ink sm:text-[2.25rem]">
                What <span className="text-highlight">learners</span> say
              </h2>
            </div>
            <p className="text-xs text-ink-muted">
              Placeholder copy — update with real student reviews in Admin CMS.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:divide-x md:divide-border">
            {siteContent.testimonials.map((t, idx) => (
              <figure
                key={t.id}
                className={idx === 0 ? "flex flex-col" : "flex flex-col md:pl-8"}
              >
                <blockquote className="flex-1 text-sm leading-relaxed text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-border/80 pt-3">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.courseTitle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-border pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Questions
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-ink">
            Frequently asked questions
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
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors"
                >
                  <span className="text-sm font-semibold text-ink sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                      isOpen ? "rotate-180 text-brand" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 text-sm leading-relaxed text-ink-muted">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Restrained Closing Band */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-normal leading-[1.2] text-ink sm:text-[2.2rem]">
              Admissions open for{" "}
              <span className="text-highlight">upcoming batches</span>
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Register online to request a seat, or send an enquiry to our
              admissions team for guidance on batch selection.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-hover transition-colors"
            >
              Create Account
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-border bg-white px-5 py-2.5 text-sm font-medium text-ink hover:border-brand/40 transition-colors"
            >
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
