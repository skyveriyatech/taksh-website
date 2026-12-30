"use client";

import React, { useCallback, useEffect, useState } from "react";
import { UploadCloud, FileText, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { takshApi, ApiEnrolment, formatIST } from "@/lib/api";

export default function StudentAssignmentsPage() {
  const [enrolments, setEnrolments] = useState<ApiEnrolment[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [detail, setDetail] = useState<ApiEnrolment | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadList = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await takshApi.myEnrolments();
      setEnrolments(res.enrolments);
      if (res.enrolments.length > 0) {
        const firstId = selectedId || res.enrolments[0].id;
        setSelectedId(firstId);
        const det = await takshApi.myEnrolment(firstId);
        setDetail(det.enrolment);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load assignments.");
    } finally {
      setLoading(false);
    }
  }, [selectedId]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!detail || !file) {
      setError("Please select a file to upload.");
      return;
    }
    setSubmitting(true);
    setError("");
    setSuccess("");
    try {
      const form = new FormData();
      form.append("file", file);
      if (note.trim()) form.append("note", note.trim());
      await takshApi.submitAssignment(detail.id, form);
      setSuccess("Assignment submitted successfully.");
      setFile(null);
      setNote("");
      const refreshed = await takshApi.myEnrolment(detail.id);
      setDetail(refreshed.enrolment);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading assignment...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-ink">Final Assignment</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Read the brief, upload your work, and review faculty feedback. Returned assignments can be resubmitted.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {enrolments.length > 1 && (
        <select
          value={selectedId}
          onChange={async (e) => {
            const id = e.target.value;
            setSelectedId(id);
            const det = await takshApi.myEnrolment(id);
            setDetail(det.enrolment);
          }}
          className="field max-w-md"
        >
          {enrolments.map((e) => (
            <option key={e.id} value={e.id}>
              {e.programme.title}
            </option>
          ))}
        </select>
      )}

      {!detail ? (
        <div className="rounded-lg border border-dashed border-border bg-white p-10 text-center text-ink-muted">
          You are not enrolled in any programme yet.
        </div>
      ) : (
        <>
          <div className="rounded-lg border border-border bg-white p-6">
            <h3 className="font-display text-2xl text-ink">
              {detail.programme.title} — Brief
            </h3>
            {detail.programme.assignmentDueDate && (
              <p className="mt-1 text-xs font-medium text-ink-muted">
                Due: {formatIST(detail.programme.assignmentDueDate)}
              </p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {detail.unlocked
                ? detail.programme.assignmentBrief || "Assignment brief will be posted soon."
                : "Complete payment to unlock the assignment brief and upload portal."}
            </p>
          </div>

          {detail.status === "active" && (
            <form
              onSubmit={handleUpload}
              className="rounded-lg border border-border bg-white p-6 space-y-4"
            >
              <h3 className="font-display text-xl text-ink">Submit your work</h3>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Upload file (PDF, DOC, DOCX, TXT, PNG, JPG · max 15 MB)
                </label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="mt-2 block w-full text-sm text-ink-muted file:mr-4 file:border file:border-border file:bg-cream file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink"
                />
              </div>
              <div>
                <label htmlFor="sub-note" className="block text-sm font-medium text-ink">
                  Note to reviewer (optional)
                </label>
                <textarea
                  id="sub-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="field"
                  placeholder="Add any context or notes about this submission..."
                />
              </div>
              <button type="submit" disabled={submitting} className="btn btn-green">
                <UploadCloud className="h-4 w-4" />
                {submitting ? "Uploading..." : "Upload submission"}
              </button>
            </form>
          )}

          <div className="rounded-lg border border-border bg-white p-6">
            <h3 className="font-display text-xl text-ink">Submission history</h3>
            {(detail.submissions || []).length === 0 ? (
              <p className="mt-3 text-sm text-ink-muted">No submissions yet.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {(detail.submissions || []).map((s) => (
                  <li key={s.id} className="rounded-md border border-border bg-cream p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                        <FileText className="h-4 w-4" />
                        Submitted {formatIST(s.createdAt)}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase ${
                          s.status === "approved"
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : s.status === "returned"
                              ? "bg-amber-50 text-amber-800 border border-amber-200"
                              : "bg-slate-100 text-ink border border-border"
                        }`}
                      >
                        {s.status}
                      </span>
                    </div>
                    {s.note && (
                      <p className="mt-2 text-sm text-ink-muted">
                        <strong>Your note:</strong> {s.note}
                      </p>
                    )}
                    {s.adminComment && (
                      <p className="mt-2 rounded border border-border bg-white p-3 text-sm text-ink">
                        <strong>Admin comment:</strong> {s.adminComment}
                      </p>
                    )}
                    <a
                      href={s.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-xs font-semibold text-ink underline"
                    >
                      Open uploaded file
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
