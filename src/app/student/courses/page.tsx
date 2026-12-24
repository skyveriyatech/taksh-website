"use client";

import React from "react";
import Link from "next/link";
import { FileText, Download, BookOpen, Clock } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDate } from "@/lib/format";

export default function StudentCoursesPage() {
  const { currentUser, enrolments, courses, batches, materials } = useTaksh();
  const uid = currentUser?.id || "usr-student-1";
  const myEnrolments = enrolments.filter(
    (e) => e.userId === uid && (e.status === "approved" || e.status === "pending")
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            My Courses & Study Material
          </h2>
          <p className="text-sm text-ink-muted">
            Access syllabus, PDF notes, worksheets, and pending batch approvals.
          </p>
        </div>
        <Link
          href="/courses"
          className="inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
        >
          Browse More Courses
        </Link>
      </div>

      {myEnrolments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-white p-12 text-center">
          <p className="text-base font-semibold text-ink">No courses yet</p>
          <p className="mt-1 text-sm text-ink-muted">
            Pick a batch from our catalog to request enrolment.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {myEnrolments.map((enr) => {
            const course = courses.find((c) => c.id === enr.courseId);
            const batch = batches.find((b) => b.id === enr.batchId);
            const courseMaterials = materials.filter(
              (m) => m.courseId === enr.courseId
            );
            if (!course) return null;

            return (
              <div
                key={enr.id}
                className="overflow-hidden rounded-2xl border border-border bg-white"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: course.accentColor }}
                    >
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={
                            enr.status === "approved" ? "success" : "warning"
                          }
                        >
                          {enr.status === "approved"
                            ? "Enrolled"
                            : "Pending Admin Approval"}
                        </Badge>
                        <span className="text-xs text-ink-muted">
                          {course.mode}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-ink">
                        {course.title}
                      </h3>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <Clock className="h-3.5 w-3.5" />
                        {batch?.name || "Batch"} · {batch?.scheduleText || course.duration}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
                  >
                    Course Details
                  </Link>
                </div>

                {enr.status === "approved" && (
                  <div className="p-5 sm:p-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Study Materials (Short-lived secure links)
                    </h4>
                    {courseMaterials.length === 0 ? (
                      <p className="mt-2 text-sm text-ink-muted">
                        No files uploaded yet. Check back after your first live
                        session.
                      </p>
                    ) : (
                      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                        {courseMaterials.map((m) => (
                          <div
                            key={m.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-cream p-3.5"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <FileText className="h-5 w-5 shrink-0 text-brand" />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-ink">
                                  {m.title}
                                </p>
                                <p className="text-[11px] text-ink-muted">
                                  {m.type} · {m.size} · {formatISTDate(m.uploadedAt)}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                alert(
                                  `Demo: Generating short-lived secure download link for "${m.title}".`
                                )
                              }
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-brand hover:bg-brand hover:text-white transition-colors"
                              aria-label={`Download ${m.title}`}
                            >
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
