"use client";

import React from "react";
import Link from "next/link";
import { Clock, ClipboardCheck, Lock, CheckCircle2, ArrowRight } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime } from "@/lib/format";

export default function StudentTestsPage() {
  const { tests, courses, attempts, currentUser } = useTaksh();
  const uid = currentUser?.id || "usr-student-1";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">
          Tests & Assessments
        </h2>
        <p className="text-sm text-ink-muted">
          Questions remain hidden until start time. Answers save automatically
          after every change.
        </p>
      </div>

      <div className="space-y-4">
        {tests
          .filter((t) => t.status !== "draft" && t.status !== "archived")
          .map((test) => {
            const course = courses.find((c) => c.id === test.courseId);
            const myAttempt = attempts.find(
              (a) => a.testId === test.id && a.userId === uid
            );
            const isLive = test.status === "live" && !myAttempt;
            const isScheduled = test.status === "scheduled";

            return (
              <div
                key={test.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {myAttempt ? (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3" />
                        {myAttempt.status === "evaluated"
                          ? "Result Published"
                          : "Submitted"}
                      </Badge>
                    ) : test.status === "live" ? (
                      <Badge variant="warning">Live Now</Badge>
                    ) : test.status === "scheduled" ? (
                      <Badge variant="brand">Upcoming</Badge>
                    ) : (
                      <Badge variant="neutral">Finished</Badge>
                    )}
                    <span className="text-xs font-medium text-ink-muted">
                      {course?.title}
                    </span>
                    {test.negativeMarkingEnabled && (
                      <span className="text-[11px] font-medium text-rose-600">
                        Negative marking applies
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    {test.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {test.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ink-muted tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-brand" />
                      {test.durationMin} minutes
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ClipboardCheck className="h-3.5 w-3.5 text-brand" />
                      {test.questionIds.length} questions · {test.totalMarks} marks
                    </span>
                    <span>Starts: {formatISTDateTime(test.startsAt)}</span>
                  </div>
                </div>

                <div className="shrink-0">
                  {isLive ? (
                    <Link
                      href={`/student/tests/${test.id}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
                    >
                      Start Test
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : myAttempt?.status === "evaluated" ? (
                    <Link
                      href="/student/results"
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      View Result ({myAttempt.score}/{myAttempt.totalMarks})
                    </Link>
                  ) : myAttempt ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-600">
                      Awaiting Faculty Review
                    </span>
                  ) : isScheduled ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-500">
                      <Lock className="h-3.5 w-3.5" />
                      Opens at Start Time
                    </span>
                  ) : (
                    <Link
                      href="/student/results"
                      className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-xs font-semibold text-ink hover:bg-slate-50"
                    >
                      Check Results
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
