"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { useTaksh } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { TEAM } from "@/lib/site";
import { Badge } from "@/components/ui/Badge";
import { formatINR, formatISTDate } from "@/lib/format";

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { courses, batches, role, requestEnrolment, setDemoRole } = useTaksh();
  const course = courses.find((c) => c.slug === params.slug);
  const courseBatches = batches.filter((b) => b.courseId === course?.id);

  const teacher = TEAM.find((m) => m.name.endsWith(course?.teacher || "\0"));

  const [selectedBatchId, setSelectedBatchId] = useState<string>(
    courseBatches[0]?.id || ""
  );
  const [openModule, setOpenModule] = useState<string | null>(
    course?.syllabus[0]?.id || null
  );
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  if (!course) {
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

  const handleEnrol = () => {
    const batchId = selectedBatchId || courseBatches[0]?.id;
    if (!batchId) {
      router.push("/contact");
      return;
    }
    if (role === "visitor") {
      // Let visitor preview seamless enrolment with demo student or register
      setDemoRole("student");
    }
    const res = requestEnrolment(course.id, batchId);
    setFeedback(res);
  };

  return (
    <div className="bg-cream pb-24 lg:pb-36">
      <PageHero title={course.title} intro={course.subtitle} image={course.image}>
        <p className="mt-8 font-medium text-gold">
          {course.featured ? "Flagship certificate programme" : "Certificate programme"}
          {" · "}
          {course.duration}
          {" · "}
          {course.mode}
        </p>
      </PageHero>

      <div className="wrap pt-16 lg:pt-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main content */}
          <div className="space-y-10 lg:col-span-8">
            <section className="bg-white p-7 sm:p-12">
              <h2 className="font-display text-3xl text-ink">
                Overview
              </h2>
              <p className="mt-6 text-base leading-[1.75] text-ink-muted sm:text-lg">
                {course.description}
              </p>

              <h3 className="mt-10 font-display text-2xl text-ink">
                What’s included
              </h3>
              <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {course.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-base text-ink-muted"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Syllabus */}
            <section className="bg-white p-7 sm:p-12">
              <h2 className="font-display text-3xl text-ink">
                Syllabus
              </h2>
              {course.syllabus.length === 0 ? (
                <p className="mt-3 text-base text-ink-muted">
                  Detailed syllabus modules will be published shortly.
                </p>
              ) : (
                <div className="mt-8 divide-y divide-border overflow-hidden border border-border">
                  {course.syllabus.map((mod) => {
                    const isOpen = openModule === mod.id;
                    return (
                      <div key={mod.id}>
                        <button
                          type="button"
                          onClick={() => setOpenModule(isOpen ? null : mod.id)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-cream transition-colors"
                        >
                          <div>
                            <p className="text-sm font-medium text-ink-muted">
                              {mod.weeks}
                            </p>
                            <p className="mt-0.5 text-base font-semibold text-ink sm:text-base">
                              {mod.title}
                            </p>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                              isOpen ? "rotate-180 text-ink" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <ul className="space-y-3 bg-cream/60 px-6 pb-6 pt-4 text-base text-ink-muted">
                            {mod.topics.map((t, idx) => (
                              <li key={idx} className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Career Opportunities */}
            {course.careerOpportunities && course.careerOpportunities.length > 0 && (
              <section className="bg-white p-7 sm:p-12">
                <h2 className="font-display text-3xl text-ink">
                  Career Opportunities
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {course.careerOpportunities.map((item, idx) => (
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
              <h2 className="font-display text-3xl text-ink">
                Taught by
              </h2>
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
                    {course.teacher}
                  </p>
                  <p className="text-base text-ink-muted">{course.teacherRole}</p>
                </div>
              </div>
            </section>

            {/* Course FAQs */}
            {course.faqs.length > 0 && (
              <section className="bg-white p-7 sm:p-12">
                <h2 className="font-display text-3xl text-ink">
                  Questions
                </h2>
                <div className="mt-8 space-y-5">
                  {course.faqs.map((faq, idx) => (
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
                    {formatINR(course.fee)}
                  </p>
                </div>
                <Badge variant={course.fee === 0 ? "success" : "brand"}>
                  {course.mode}
                </Badge>
              </div>

              {courseBatches.length > 0 ? (
                <div className="mt-5">
                  <p className="text-sm font-medium text-ink">
                    Choose a batch (IST)
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    {courseBatches.map((batch) => {
                      const active =
                        (selectedBatchId || courseBatches[0]?.id) === batch.id;
                      const seatsLeft = Math.max(
                        0,
                        batch.capacity - batch.enrolledCount
                      );
                      return (
                        <button
                          key={batch.id}
                          type="button"
                          onClick={() => {
                            setSelectedBatchId(batch.id);
                            setFeedback(null);
                          }}
                          className={`w-full border p-3.5 text-left transition-colors ${
                            active
                              ? "border-brand bg-brand-soft/60"
                              : "border-border bg-white hover:bg-cream"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-base font-semibold text-ink">
                              {batch.name}
                            </span>
                            <span className="text-sm font-medium text-ink-muted">
                              {seatsLeft} left
                            </span>
                          </div>
                          <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-ink-muted">
                            <Calendar className="h-3 w-3" />
                            Starts {formatISTDate(batch.startDate)}
                          </p>
                          <p className="mt-0.5 text-sm text-ink-muted">
                            {batch.scheduleText}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-base text-ink-muted">
                  Next live batch dates will be announced soon. Send an enquiry to
                  get notified first.
                </p>
              )}

              <button
                type="button"
                onClick={handleEnrol}
                className="mt-5 w-full bg-brand px-5 py-3.5 text-base font-semibold text-white shadow-xs hover:bg-brand-hover transition-colors"
              >
                {courseBatches.length > 0 ? "Request enrolment" : "Send an enquiry"}
              </button>

              {feedback && (
                <div
                  className={`mt-4 border p-3 text-sm leading-relaxed ${
                    feedback.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-border bg-brand-soft text-ink"
                  }`}
                >
                  <p>{feedback.message}</p>
                  <Link
                    href="/student/courses"
                    className="mt-1.5 inline-block font-semibold underline"
                  >
                    Open Student Dashboard →
                  </Link>
                </div>
              )}

              <p className="mt-4 text-center text-sm text-ink-muted">
                The TAKSH team confirms every enrolment request.
              </p>

              <div className="mt-5 border-t border-border pt-4 text-center">
                <Link
                  href={`/contact?programme=${course.slug}`}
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
