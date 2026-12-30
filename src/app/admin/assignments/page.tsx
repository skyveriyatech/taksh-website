"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, RotateCcw, AlertCircle, Loader2, ExternalLink } from "lucide-react";
import { takshApi, ApiSubmission, formatIST } from "@/lib/api";

export default function AdminAssignmentsPage() {
  const [submissions, setSubmissions] = useState<ApiSubmission[]>([]);
  const [comments, setComments] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await takshApi.adminListSubmissions();
      setSubmissions(res.submissions);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load submissions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const review = async (id: string, status: "approved" | "returned") => {
    setBusyId(id);
    setError("");
    try {
      await takshApi.adminReviewSubmission(id, {
        status,
        adminComment: comments[id]?.trim() || undefined,
      });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save review.");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading assignment submissions...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-ink">Assignments</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Review student submissions. Approving issues a unique certificate and marks the enrolment complete.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {submissions.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-white p-10 text-center text-ink-muted">
          No assignment submissions yet.
        </div>
      ) : (
        <div className="space-y-4">
          {submissions.map((s) => (
            <div key={s.id} className="rounded-lg border border-border bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-display text-xl text-ink">
                    {s.enrolment?.user.name || "Student"}{" "}
                    <span className="text-sm font-sans text-ink-muted">
                      ({s.enrolment?.user.email})
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {s.enrolment?.programme.title} · Submitted {formatIST(s.createdAt)}
                  </p>
                </div>
                <span className="rounded border border-border bg-cream px-2.5 py-0.5 text-[11px] font-semibold uppercase text-ink">
                  {s.status}
                </span>
              </div>

              {s.note && (
                <p className="mt-3 text-sm text-ink-muted">
                  <strong>Student note:</strong> {s.note}
                </p>
              )}

              <a
                href={s.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline"
              >
                Open submitted file
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <div className="mt-4 space-y-3 border-t border-border pt-4">
                <textarea
                  rows={2}
                  placeholder="Optional comment for the student..."
                  value={comments[s.id] ?? s.adminComment ?? ""}
                  onChange={(e) =>
                    setComments((prev) => ({ ...prev, [s.id]: e.target.value }))
                  }
                  className="field"
                />
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={busyId === s.id}
                    onClick={() => review(s.id, "approved")}
                    className="btn btn-green"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve & issue certificate
                  </button>
                  <button
                    type="button"
                    disabled={busyId === s.id}
                    onClick={() => review(s.id, "returned")}
                    className="btn btn-line"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Return with comments
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
