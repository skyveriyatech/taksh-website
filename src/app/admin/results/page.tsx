"use client";

import React, { useState } from "react";
import { Award, CheckCircle2, Download, Send } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";

export default function AdminResultsPage() {
  const { tests, attempts, questions, gradeAttempt, publishResults } =
    useTaksh();
  const [markDrafts, setMarkDrafts] = useState<Record<string, string>>({});

  const exportCsv = (testTitle: string, testId: string) => {
    const rows = attempts.filter((a) => a.testId === testId);
    const csv = [
      ["Student Name", "Score", "Total Marks", "Status"].join(","),
      ...rows.map((r) =>
        [r.studentName, r.score ?? 0, r.totalMarks, r.status].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${testTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-results.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">
          Results & Written Evaluation
        </h2>
        <p className="text-sm text-ink-muted">
          Review student submissions, grade written answers, publish results to
          batches, and export CSV/Excel sheets.
        </p>
      </div>

      <div className="space-y-6">
        {tests.map((test) => {
          const testAttempts = attempts.filter((a) => a.testId === test.id);
          const published = Boolean(test.resultsPublishedAt);

          return (
            <div
              key={test.id}
              className="rounded-2xl border border-border bg-white p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={published ? "success" : "warning"}>
                      {published ? "Results Published" : "Draft / Un-published"}
                    </Badge>
                    <span className="text-xs text-ink-muted">
                      {testAttempts.length} submission
                      {testAttempts.length === 1 ? "" : "s"}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold text-ink">
                    {test.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => exportCsv(test.title, test.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3.5 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                  {!published && (
                    <button
                      type="button"
                      onClick={() => publishResults(test.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Publish Results
                    </button>
                  )}
                </div>
              </div>

              {testAttempts.length === 0 ? (
                <p className="text-sm text-ink-muted">
                  No submissions recorded yet for this test.
                </p>
              ) : (
                <div className="space-y-4">
                  {testAttempts.map((atm) => (
                    <div
                      key={atm.id}
                      className="rounded-xl border border-border bg-cream p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-brand" />
                          <span className="text-sm font-semibold text-ink">
                            {atm.studentName}
                          </span>
                          <Badge
                            variant={
                              atm.status === "evaluated" ? "success" : "warning"
                            }
                          >
                            {atm.status}
                          </Badge>
                        </div>
                        <span className="text-sm font-bold text-ink tabular-nums">
                          Score: {atm.score ?? 0}/{atm.totalMarks}
                        </span>
                      </div>

                      {atm.answers
                        .map((ans) => ({
                          ans,
                          q: questions.find((item) => item.id === ans.questionId),
                        }))
                        .filter((item) => item.q?.type === "written")
                        .map(({ ans, q }) => {
                          if (!q) return null;
                          const draftKey = `${atm.id}:${q.id}`;
                          return (
                            <div
                              key={q.id}
                              className="rounded-lg border border-border bg-white p-3.5 space-y-2"
                            >
                              <p className="text-xs font-semibold text-brand">
                                Written Answer Review ({q.marks} marks max)
                              </p>
                              <p className="text-xs text-ink-muted">{q.text}</p>
                              <p className="rounded-md bg-slate-50 p-2.5 text-xs text-ink">
                                {typeof ans.answer === "string" && ans.answer
                                  ? ans.answer
                                  : "(No written response)"}
                              </p>
                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                <input
                                  type="number"
                                  min={0}
                                  max={q.marks}
                                  value={
                                    markDrafts[draftKey] ??
                                    String(ans.marksAwarded ?? 0)
                                  }
                                  onChange={(e) =>
                                    setMarkDrafts((prev) => ({
                                      ...prev,
                                      [draftKey]: e.target.value,
                                    }))
                                  }
                                  className="w-20 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold tabular-nums"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    gradeAttempt(
                                      atm.id,
                                      q.id,
                                      Math.min(
                                        q.marks,
                                        Math.max(
                                          0,
                                          Number(
                                            markDrafts[draftKey] ??
                                              ans.marksAwarded ??
                                              0
                                          )
                                        )
                                      ),
                                      "Reviewed by faculty"
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-hover"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Save Marks
                                </button>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
