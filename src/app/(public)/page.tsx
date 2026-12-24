"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Video,
  Award,
  Bell,
} from "lucide-react";
import { useTaksh } from "@/lib/store";
import { CourseCard } from "@/components/CourseCard";
import { Badge } from "@/components/ui/Badge";
import { formatISTDate, formatISTTime } from "@/lib/format";

export default function HomePage() {
  const { courses, batches, classes, siteContent } = useTaksh();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const publishedCourses = courses.filter((c) => c.status === "published");
  const featuredCourses = publishedCourses.filter((c) => c.featured).slice(0, 3);
  const upcomingBatches = batches.filter((b) => b.status !== "completed").slice(0, 4);
  const nextClass = classes.find((c) => c.status === "scheduled");

  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-white bg-grid-subtle">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-soft px-3.5 py-1 text-xs font-semibold text-brand">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                {siteContent.heroEyebrow}
              </div>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
                {siteContent.heroTitle}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {siteContent.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-hover transition-colors"
                >
                  Register as Student
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:bg-slate-50 transition-colors"
                >
                  Browse Courses
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone className="h-4 w-4 text-brand" />
                  Mobile-first design
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Video className="h-4 w-4 text-brand" />
                  Live Zoom + recordings
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-brand" />
                  Verified student accounts
                </span>
              </div>
            </div>

            {/* Live Platform Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Student Dashboard Preview
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-ink">
                      Today on TAKSH
                    </p>
                  </div>
                  <Badge variant="success">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live Ready
                  </Badge>
                </div>

                {/* Next class snippet */}
                {nextClass && (
                  <div className="mt-4 rounded-2xl border border-brand/15 bg-brand-soft/60 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                        <Video className="h-3.5 w-3.5" />
                        Next Live Zoom Class
                      </span>
                      <span className="text-[11px] font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                        Opens 10m early
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-ink">
                      {nextClass.title}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted tabular-nums">
                      {formatISTTime(nextClass.startsAt)} · {nextClass.durationMin} mins · {nextClass.instructor}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[11px] text-ink-muted">
                        Zoom ID: {nextClass.zoomMeetingId}
                      </span>
                      <Link
                        href="/student/schedule"
                        className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-hover"
                      >
                        Join Class
                      </Link>
                    </div>
                  </div>
                )}

                {/* Quick status rows */}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-cream p-3.5">
                    <ClipboardCheck className="h-4 w-4 text-amber-600" />
                    <p className="mt-2 text-xs font-semibold text-ink">
                      Auto-Saved Tests
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      5 question types supported
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-cream p-3.5">
                    <Award className="h-4 w-4 text-emerald-600" />
                    <p className="mt-2 text-xs font-semibold text-ink">
                      Verified Results
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      Ranks & faculty remarks
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 rounded-xl border border-border px-3.5 py-2.5 text-xs text-ink-muted">
                  <Bell className="h-4 w-4 shrink-0 text-brand" />
                  <span>
                    Automated reminders sent 24h and 15m before every live class.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
              Featured Programs
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Learn with structured live batches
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

      {/* How it works */}
      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
              How TAKSH Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              From sign-up to published results in four simple steps
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Register & Verify",
                body: "Create your student account with email OTP verification. Under-18 learners complete guardian consent seamlessly.",
                icon: ShieldCheck,
              },
              {
                step: "02",
                title: "Pick a Batch",
                body: "Explore syllabus, timings, and faculty details, then send an enrolment request for your preferred batch.",
                icon: Calendar,
              },
              {
                step: "03",
                title: "Attend Live on Zoom",
                body: "Join classes straight from your schedule when the button unlocks 10 minutes early — or revise via recordings.",
                icon: PlayCircle,
              },
              {
                step: "04",
                title: "Test & Track Growth",
                body: "Attempt timed tests with auto-save, and view scores, ranks, correct answers, and teacher remarks once published.",
                icon: Award,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-cream p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-2xl font-semibold text-slate-300">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Batches */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
              Schedule (IST)
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Upcoming & Active Batches
            </h2>
          </div>
          <Link
            href="/contact"
            className="text-sm font-semibold text-brand hover:underline"
          >
            Need help choosing a batch? Enquire →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {upcomingBatches.map((batch) => {
            const course = courses.find((c) => c.id === batch.courseId);
            if (!course) return null;
            const seatsLeft = Math.max(0, batch.capacity - batch.enrolledCount);
            return (
              <div
                key={batch.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={batch.status === "active" ? "success" : "brand"}>
                      {batch.status === "active" ? "Active Batch" : "Starting Soon"}
                    </Badge>
                    <span className="text-xs font-medium text-ink-muted">
                      {seatsLeft} seats left
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-ink">
                    {course.title}
                  </h3>
                  <p className="text-sm font-medium text-brand">{batch.name}</p>
                  <p className="mt-1 text-xs text-ink-muted tabular-nums">
                    Starts {formatISTDate(batch.startDate)} · {batch.scheduleText}
                  </p>
                </div>
                <Link
                  href={`/courses/${course.slug}`}
                  className="inline-flex shrink-0 items-center justify-center rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand transition-colors"
                >
                  View Batch
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border bg-[#0F1E38] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-400">
                Student Voices
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">
                What learners say about TAKSH
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Sample placeholders — editable with real student reviews in Admin CMS.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {siteContent.testimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs"
              >
                <p className="flex-1 text-sm leading-relaxed text-slate-200">
                  “{t.quote}”
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-300">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.courseTitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            Everything you need to know
          </h2>
        </div>

        <div className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
          {siteContent.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors sm:px-6"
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
                  <div className="px-5 pb-5 text-sm leading-relaxed text-ink-muted sm:px-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand px-6 py-10 text-white sm:px-10 md:flex-row md:items-center lg:py-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Ready to join the next live batch?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Register in under two minutes to browse batches, attend live Zoom
              sessions, and track your progress across every test.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-amber-400" />
                Free account registration
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-amber-400" />
                Instant enquiry support
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
            >
              Create Account
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
