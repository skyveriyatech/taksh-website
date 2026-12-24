"use client";

import React from "react";
import { Award, CheckCircle2, MessageSquare } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDate } from "@/lib/format";

export default function StudentResultsPage() {
  const { attempts, tests, questions, currentUser } = useTaksh();
  const uid = currentUser?.id || "usr-student-1";
  const myAttempts = attempts.filter((a) => a.userId === uid);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">
          Published Results
        </h2>
        <p className="text-sm text-ink-muted">
          Scores, percentages, ranks, correct answers, and teacher remarks appear
          only after faculty publishes the test.
        </p>
      </div>

      {myAttempts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-white p-12 text-center">
          <p className="text-base font-semibold text-ink">No results yet</p>
          <p className="mt-1 text-sm text-ink-muted">
            Complete a live test to see your evaluated performance here.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {myAttempts.map((attempt) => {
            const test = tests.find((t) => t.id === attempt.testId);
            const published = Boolean(test?.resultsPublishedAt);
            const pct = Math.round(
              ((attempt.score || 0) / attempt.totalMarks) * 100
            );

            return (
              <div
                key={attempt.id}
                className="overflow-hidden rounded-2xl border border-border bg-white"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={published ? "success" : "warning"}>
                        {published ? "Published" : "Pending Publication"}
                      </Badge>
                      {attempt.submittedAt && (
                        <span className="text-xs text-ink-muted">
                          Submitted {formatISTDate(attempt.submittedAt)}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                      {test?.title || "Assessment"}
                    </h3>
                  </div>

                  {published ? (
                    <div className="flex items-center gap-5">
                      <div className="text-right">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                          Score
                        </p>
                        <p className="text-2xl font-bold text-ink tabular-nums">
                          {attempt.score}/{attempt.totalMarks}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                          Percent
                        </p>
                        <p className="text-2xl font-bold text-emerald-700 tabular-nums">
                          {pct}%
                        </p>
                      </div>
                      {attempt.rank && (
                        <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-center">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                            Rank
                          </p>
                          <p className="text-lg font-bold text-amber-900 tabular-nums">
                            #{attempt.rank}
                            <span className="text-xs font-normal text-amber-700">
                              /{attempt.totalParticipants}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800">
                      <Award className="h-4 w-4" />
                      Under teacher review
                    </span>
                  )}
                </div>

                {published && (
                  <div className="p-5 sm:p-6 space-y-4">
                    {attempt.teacherRemark && (
                      <div className="flex items-start gap-3 rounded-xl border border-brand/15 bg-brand-soft/60 p-4">
                        <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <div>
                          <p className="text-xs font-semibold text-brand">
                            Teacher Remark
                          </p>
                          <p className="mt-1 text-sm text-ink">
                            {attempt.teacherRemark}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Answer Breakdown
                      </h4>
                      {attempt.answers.map((ans, idx) => {
                        const q = questions.find((item) => item.id === ans.questionId);
                        if (!q) return null;
                        return (
                          <div
                            key={ans.questionId}
                            className="rounded-xl border border-border bg-cream p-4"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <p className="text-sm font-medium text-ink">
                                <span className="font-bold text-brand mr-1.5">
                                  Q{idx + 1}.
                                </span>
                                {q.text}
                              </p>
                              <Badge variant="success" className="shrink-0 tabular-nums">
                                <CheckCircle2 className="h-3 w-3" />
                                {ans.marksAwarded ?? 0}/{q.marks}
                              </Badge>
                            </div>
                            {ans.remark && (
                              <p className="mt-2 text-xs text-ink-muted">
                                <strong className="text-ink">Remark:</strong>{" "}
                                {ans.remark}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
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
