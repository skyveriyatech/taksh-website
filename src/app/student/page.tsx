"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Lock,
  CheckCircle2,
  ExternalLink,
  CreditCard,
  FileDown,
  AlertCircle,
  Loader2,
  ArrowRight,
} from "lucide-react";
import {
  takshApi,
  ApiEnrolment,
  ApiProgramme,
  formatPaiseINR,
} from "@/lib/api";

export default function StudentMyProgrammePage() {
  const [enrolments, setEnrolments] = useState<ApiEnrolment[]>([]);
  const [programmes, setProgrammes] = useState<ApiProgramme[]>([]);
  const [selected, setSelected] = useState<ApiEnrolment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [enrRes, progRes] = await Promise.all([
        takshApi.myEnrolments(),
        takshApi.listProgrammes(),
      ]);
      setEnrolments(enrRes.enrolments);
      setProgrammes(progRes.programmes);
      if (enrRes.enrolments.length > 0) {
        const detail = await takshApi.myEnrolment(enrRes.enrolments[0].id);
        setSelected(detail.enrolment);
      } else {
        setSelected(null);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load your programme. Please log in again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSelect = async (id: string) => {
    setBusyId(id);
    setError("");
    try {
      const detail = await takshApi.myEnrolment(id);
      setSelected(detail.enrolment);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load programme details.");
    } finally {
      setBusyId(null);
    }
  };

  const handleJoin = async (programmeId: string) => {
    setBusyId(programmeId);
    setError("");
    setNotice("");
    try {
      const res = await takshApi.createEnrolment(programmeId);
      setNotice(
        res.order.mode === "test_stub"
          ? `Your enrolment request for ${formatPaiseINR(res.order.amount)} is reserved (Ref: ${res.order.orderId}). Our team will share payment instructions shortly.`
          : `Payment order ${res.order.orderId} is ready for ${formatPaiseINR(res.order.amount)}.`
      );
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not initiate enrolment.");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading your programme...
      </div>
    );
  }

  const otherProgrammes = programmes.filter(
    (p) => !enrolments.some((e) => e.programme.id === p.id)
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-ink">My Programme</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Review your programme details, complete payment, and access unlocked lessons and materials.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p>{error}</p>
            <Link href="/login" className="mt-1 inline-block font-semibold underline">
              Log in to your account
            </Link>
          </div>
        </div>
      )}

      {notice && (
        <div className="rounded-lg border border-gold/50 bg-cream p-4 text-sm text-ink">
          {notice}
        </div>
      )}

      {/* Only show enrolment switcher when student has more than 1 enrolment */}
      {enrolments.length > 1 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {enrolments.map((e) => {
            const isPaid = e.status === "active" || e.status === "completed";
            const isSelected = selected?.id === e.id;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => handleSelect(e.id)}
                className={`rounded-lg border p-5 text-left transition-colors ${
                  isSelected
                    ? "border-brand bg-white ring-1 ring-brand"
                    : "border-border bg-white hover:border-brand/50"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl text-ink">{e.programme.title}</p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {e.programme.duration} · {formatPaiseINR(e.programme.fee)}
                    </p>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                      isPaid
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {e.status.replace("_", " ")}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {selected && (
        <div className="rounded-lg border border-border bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-2xl text-ink">
                  {selected.programme.title}
                </h3>
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                    selected.unlocked
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-amber-50 text-amber-800 border border-amber-200"
                  }`}
                >
                  {selected.status.replace("_", " ")}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                {selected.programme.duration} · {formatPaiseINR(selected.programme.fee)}
              </p>
              <p className="mt-2 max-w-2xl text-sm text-ink-muted">
                {selected.programme.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/courses/${selected.programme.slug}`}
                className="btn btn-line"
              >
                View Details
                <ArrowRight className="h-4 w-4" />
              </Link>
              {!selected.unlocked ? (
                <button
                  type="button"
                  disabled={busyId === selected.programme.id}
                  onClick={() => handleJoin(selected.programme.id)}
                  className="btn btn-gold"
                >
                  <CreditCard className="h-4 w-4" />
                  Pay {formatPaiseINR(selected.programme.fee)}
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 border border-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                  Programme unlocked
                </span>
              )}
            </div>
          </div>

          {!selected.unlocked ? (
            <div className="mt-6 flex flex-col items-center justify-center rounded-md border border-dashed border-border bg-cream px-6 py-12 text-center">
              <Lock className="h-8 w-8 text-ink-muted" />
              <p className="mt-3 font-medium text-ink">
                Lessons and files unlock after payment confirmation
              </p>
              <p className="mt-1 max-w-md text-sm text-ink-muted">
                Review the full curriculum and details above before completing payment. Access is granted automatically once your payment is confirmed.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                Lessons & Materials
              </h4>
              {(selected.lessons || []).length === 0 ? (
                <p className="text-sm text-ink-muted">
                  No lessons have been published yet.
                </p>
              ) : (
                <ol className="space-y-3">
                  {(selected.lessons || []).map((lesson) => (
                    <li
                      key={lesson.id}
                      className="rounded-md border border-border bg-cream p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-ink-muted">
                            Lesson {lesson.order}
                          </p>
                          <p className="font-medium text-ink">{lesson.title}</p>
                          {lesson.text && (
                            <p className="mt-2 text-sm text-ink-muted">{lesson.text}</p>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {lesson.videoLink && (
                            <a
                              href={lesson.videoLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded border border-border bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                            >
                              Watch video
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {lesson.fileUrl && (
                            <a
                              href={lesson.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded border border-border bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                            >
                              Download file
                              <FileDown className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      )}

      {otherProgrammes.length > 0 && (
        <div className="rounded-lg border border-border bg-white p-6">
          <h3 className="font-display text-2xl text-ink">
            {enrolments.length > 0 ? "Explore Other Programmes" : "Available Programmes"}
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {otherProgrammes.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-md border border-border bg-cream p-5"
              >
                <div>
                  <p className="font-display text-xl text-ink">{p.title}</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {p.duration} · {formatPaiseINR(p.fee)}
                  </p>
                  <p className="mt-3 text-sm text-ink-muted line-clamp-3">
                    {p.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <Link
                    href={`/courses/${p.slug}`}
                    className="btn btn-line flex-1"
                  >
                    View Details
                  </Link>
                  <button
                    type="button"
                    disabled={busyId === p.id}
                    onClick={() => handleJoin(p.id)}
                    className="btn btn-green flex-1"
                  >
                    {busyId === p.id
                      ? "Starting..."
                      : `Join & pay ${formatPaiseINR(p.fee)}`}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
