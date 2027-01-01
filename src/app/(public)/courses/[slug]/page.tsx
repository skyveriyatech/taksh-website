"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useTaksh } from "@/lib/store";
import { takshApi, ApiProgramme, formatPaiseINR } from "@/lib/api";
import { PageHero } from "@/components/PageHero";
import { TEAM } from "@/lib/site";
import { Badge } from "@/components/ui/Badge";
import { formatISTDate } from "@/lib/format";

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { courses } = useTaksh();
  const staticCourse = courses.find((c) => c.slug === params.slug);

  const [programme, setProgramme] = useState<ApiProgramme | null>(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    takshApi
      .getProgramme(params.slug)
      .then((res) => {
        if (!cancelled) setProgramme(res.programme);
      })
      .catch(() => {
        if (!cancelled) setProgramme(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [params.slug]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-cream text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading programme...
      </div>
    );
  }

  if (!programme) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink">
          Programme not found
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          This programme may have been archived or moved.
        </p>
        <Link
          href="/courses"
          className="mt-6 inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All programmes
        </Link>
      </div>
    );
  }

  const teacherName = staticCourse?.teacher || "Supriya Gaikwad";
  const teacherRole = staticCourse?.teacherRole || "Founder";
  const teacher = TEAM.find((m) => m.name.endsWith(teacherName));
  const lessons = programme.lessons || [];
  const highlights = staticCourse?.highlights || [];
  const careerOpportunities = staticCourse?.careerOpportunities || [];
  const faqs = staticCourse?.faqs || [];

  const handleEnrol = async () => {
    setFeedback(null);
    setEnrolling(true);
    try {
      await takshApi.createEnrolment(programme.id);
      router.push("/student");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not start enrolment.";
      if (msg.toLowerCase().includes("authentication")) {
        router.push("/login");
        return;
      }
      if (msg.toLowerCase().includes("already enrolled")) {
        router.push("/student");
        return;
      }
      setFeedback({ ok: false, message: msg });
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <div className="bg-cream pb-24 lg:pb-36">
      <PageHero
        title={programme.title}
        intro={staticCourse?.subtitle || programme.description.slice(0, 140)}
        image={staticCourse?.image}
      >
        <p className="mt-8 font-medium text-gold">
          {staticCourse?.featured ? "Flagship certificate programme" : "Certificate programme"}
          {" · "}
          {programme.duration}
          {" · "}
          {staticCourse?.mode || "Live"}
        </p>
      </PageHero>

      <div className="wrap pt-16 lg:pt-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main content */}
          <div className="space-y-10 lg:col-span-8">
            <section className="bg-white p-7 sm:p-12">
              <h2 className="font-display text-3xl text-ink">Overview</h2>
              <p className="mt-6 text-base leading-[1.75] text-ink-muted sm:text-lg">
                {programme.description}
              </p>

              {highlights.length > 0 && (
                <>
                  <h3 className="mt-10 font-display text-2xl text-ink">
                    What’s included
                  </h3>
                  <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                    {highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-base text-ink-muted"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>

            {/* Curriculum / Lessons (live from backend) */}
            <section className="bg-white p-7 sm:p-12">
              <h2 className="font-display text-3xl text-ink">Curriculum</h2>
              {lessons.length === 0 ? (
                <p className="mt-3 text-base text-ink-muted">
                  Detailed lessons will be published shortly.
                </p>
              ) : (
                <ol className="mt-8 divide-y divide-border overflow-hidden border border-border">
                  {lessons.map((lesson) => (
                    <li
                      key={lesson.id}
                      className="flex items-start gap-4 px-6 py-5"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-ink-muted">
                        {String(lesson.order).padStart(2, "0")}
                      </span>
                      <p className="text-base font-semibold text-ink">
                        {lesson.title}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            {/* Career Opportunities */}
            {careerOpportunities.length > 0 && (
              <section className="bg-white p-7 sm:p-12">
                <h2 className="font-display text-3xl text-ink">
                  Career Opportunities
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {careerOpportunities.map((item, idx) => (
                    <div
                      key={idx}
                      className="border border-border bg-cream p-5"
                    >
                      <p className="text-base font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Faculty */}
            <section className="bg-white p-7 sm:p-12">
              <h2 className="font-display text-3xl text-ink">Taught by</h2>
              <div className="mt-8 flex items-center gap-6">
                {teacher && (
                  <img
                    src={teacher.image}
                    alt=""
                    className="h-20 w-20 object-cover object-top"
                  />
                )}
                <div>
                  <p className="text-base font-semibold text-ink">
                    {teacherName}
                  </p>
                  <p className="text-base text-ink-muted">{teacherRole}</p>
                </div>
              </div>
            </section>

            {/* Course FAQs */}
            {faqs.length > 0 && (
              <section className="bg-white p-7 sm:p-12">
                <h2 className="font-display text-3xl text-ink">Questions</h2>
                <div className="mt-8 space-y-5">
                  {faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="border border-border bg-cream p-6"
                    >
                      <p className="text-base font-semibold text-ink">
                        {faq.question}
                      </p>
                      <p className="mt-1.5 text-base text-ink-muted">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Enrolment Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 border border-border bg-white p-8 shadow-sm">
              <div className="flex items-end justify-between border-b border-border pb-4">
                <div>
                  <p className="text-sm font-medium text-ink-muted">
                    Programme fee
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-ink tabular-nums">
                    {formatPaiseINR(programme.fee)}
                  </p>
                </div>
                <Badge variant={programme.fee === 0 ? "success" : "brand"}>
                  {staticCourse?.mode || "Live"}
                </Badge>
              </div>

              <div className="mt-5 space-y-2 text-sm text-ink-muted">
                <p>
                  <strong className="text-ink">Duration:</strong> {programme.duration}
                </p>
                {programme.startDate && (
                  <p className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    Starts {formatISTDate(programme.startDate)}
                  </p>
                )}
              </div>

              <button
                type="button"
                disabled={enrolling}
                onClick={handleEnrol}
                className="mt-5 w-full bg-brand px-5 py-3.5 text-base font-semibold text-white shadow-xs hover:bg-brand-hover disabled:opacity-60 transition-colors"
              >
                {enrolling ? "Starting enrolment..." : "Enrol in this programme"}
              </button>

              {feedback && (
                <div
                  className={`mt-4 border p-3 text-sm leading-relaxed ${
                    feedback.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                  }`}
                >
                  <p>{feedback.message}</p>
                </div>
              )}

              <p className="mt-4 text-center text-sm text-ink-muted">
                Fees are verified securely from the TAKSH database at checkout.
              </p>

              <div className="mt-5 border-t border-border pt-4 text-center">
                <Link
                  href={`/contact?programme=${programme.slug}`}
                  className="text-base font-semibold text-ink hover:underline"
                >
                  Have a question? Contact us
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
