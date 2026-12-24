"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cloud,
  AlertTriangle,
} from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { AttemptAnswer } from "@/lib/types";

export default function TestAttemptPage() {
  const params = useParams<{ id: string }>();
  const { tests, questions, currentUser, submitAttempt } = useTaksh();
  const test = tests.find((t) => t.id === params.id);

  const testQuestions = useMemo(
    () =>
      test
        ? test.questionIds
            .map((qid) => questions.find((q) => q.id === qid))
            .filter((q): q is NonNullable<typeof q> => Boolean(q))
        : [],
    [test, questions]
  );

  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState((test?.durationMin || 30) * 60);

  const handleSubmit = useCallback(() => {
    if (!test || submitted) return;
    const attemptAnswers: AttemptAnswer[] = testQuestions.map((q) => {
      const userAns = answers[q.id];
      let marksAwarded: number | undefined = undefined;
      if (q.type === "single_choice" || q.type === "true_false") {
        const correct = q.options?.find((o) => o.isCorrect)?.id;
        if (!userAns) marksAwarded = 0;
        else if (userAns === correct) marksAwarded = q.marks;
        else marksAwarded = test.negativeMarkingEnabled ? -q.negativeMarks : 0;
      } else if (q.type === "multiple_choice") {
        const correctIds = (q.options || [])
          .filter((o) => o.isCorrect)
          .map((o) => o.id)
          .sort();
        const picked = Array.isArray(userAns) ? [...userAns].sort() : [];
        if (picked.length === 0) marksAwarded = 0;
        else if (JSON.stringify(picked) === JSON.stringify(correctIds))
          marksAwarded = q.marks;
        else marksAwarded = test.negativeMarkingEnabled ? -q.negativeMarks : 0;
      } else if (q.type === "numeric") {
        if (!userAns) marksAwarded = 0;
        else if (String(userAns).trim() === String(q.numericAnswer).trim())
          marksAwarded = q.marks;
        else marksAwarded = test.negativeMarkingEnabled ? -q.negativeMarks : 0;
      }
      return {
        questionId: q.id,
        answer: userAns ?? "",
        marksAwarded,
      };
    });

    const objectiveScore = attemptAnswers.reduce(
      (sum, a) => sum + (a.marksAwarded ?? 0),
      0
    );

    submitAttempt({
      testId: test.id,
      userId: currentUser?.id || "usr-student-1",
      studentName: currentUser?.name || "Rohan Sharma",
      startedAt: new Date(Date.now() - ((test.durationMin * 60 - secondsLeft) * 1000)).toISOString(),
      submittedAt: new Date().toISOString(),
      score: Math.max(0, Math.round(objectiveScore * 100) / 100),
      totalMarks: test.totalMarks,
      status: "submitted",
      answers: attemptAnswers,
    });
    setSubmitted(true);
  }, [test, submitted, testQuestions, answers, currentUser, secondsLeft, submitAttempt]);

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted, handleSubmit]);

  const setAnswer = (questionId: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setSavedAt(
      new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    );
  };

  if (!test) {
    return (
      <div className="rounded-2xl border border-border bg-white p-8 text-center">
        <p className="text-base font-semibold text-ink">Test not found</p>
        <Link href="/student/tests" className="mt-4 inline-block text-sm font-semibold text-brand underline">
          Back to Tests
        </Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-white p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
          Test submitted successfully
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Your responses for <strong>{test.title}</strong> have been saved.
          Objective questions are auto-graded; written answers will be marked by
          your teacher. Scores, ranks, and correct answers appear only after
          results are published.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/student/tests"
            className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Back to Tests
          </Link>
          <Link
            href="/student/results"
            className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-ink hover:bg-slate-50"
          >
            View Results
          </Link>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-white p-6 sm:p-8">
        <Link
          href="/student/tests"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Tests
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge variant="warning">Ready to Start</Badge>
          {test.negativeMarkingEnabled && (
            <Badge variant="danger">Negative Marking</Badge>
          )}
        </div>
        <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
          {test.title}
        </h2>
        <p className="mt-2 text-sm text-ink-muted">{test.description}</p>

        <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-border bg-cream p-4 text-center">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Duration
            </p>
            <p className="mt-1 text-base font-bold text-ink tabular-nums">
              {test.durationMin} min
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Questions
            </p>
            <p className="mt-1 text-base font-bold text-ink tabular-nums">
              {testQuestions.length}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Total Marks
            </p>
            <p className="mt-1 text-base font-bold text-ink tabular-nums">
              {test.totalMarks}
            </p>
          </div>
        </div>

        <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink">
          Instructions
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-ink-muted">
          {test.instructions.map((ins, i) => (
            <li key={i} className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{ins}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => {
            setStarted(true);
            setSecondsLeft(test.durationMin * 60);
          }}
          className="mt-8 w-full rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-hover sm:w-auto"
        >
          Start Timed Test Now
        </button>
      </div>
    );
  }

  const q = testQuestions[currentIndex];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const currentAnswer = answers[q.id];
  const answeredCount = testQuestions.filter((item) => {
    const val = answers[item.id];
    if (Array.isArray(val)) return val.length > 0;
    return typeof val === "string" && val.trim() !== "";
  }).length;

  return (
    <div className="space-y-4">
      {/* Top sticky test status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{test.title}</p>
          <p className="text-xs text-ink-muted">
            Question {currentIndex + 1} of {testQuestions.length} ·{" "}
            {answeredCount} answered
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedAt && (
            <span className="hidden items-center gap-1.5 text-xs text-emerald-700 sm:inline-flex">
              <Cloud className="h-4 w-4" />
              Saved {savedAt}
            </span>
          )}
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold tabular-nums ${
              secondsLeft < 300
                ? "bg-rose-50 text-rose-700 border border-rose-200"
                : "bg-brand-soft text-brand border border-brand/15"
            }`}
          >
            <Clock className="h-4 w-4" />
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Submit Test
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Question Card */}
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-7 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="brand">
                {q.type.replace("_", " ").toUpperCase()}
              </Badge>
              <span className="text-xs text-ink-muted">{q.subject}</span>
              <span className="text-xs text-ink-muted">· {q.difficulty}</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold tabular-nums">
              <span className="text-emerald-700">+{q.marks} marks</span>
              {test.negativeMarkingEnabled && q.negativeMarks > 0 && (
                <span className="text-rose-600">−{q.negativeMarks} wrong</span>
              )}
            </div>
          </div>

          <p className="mt-5 text-base font-medium leading-relaxed text-ink sm:text-lg">
            {q.text}
          </p>

          <div className="mt-6 space-y-3">
            {(q.type === "single_choice" || q.type === "true_false") &&
              q.options?.map((opt) => {
                const selected = currentAnswer === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAnswer(q.id, opt.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition-colors ${
                      selected
                        ? "border-brand bg-brand-soft/70 font-semibold text-ink"
                        : "border-border bg-cream hover:bg-slate-100 text-ink"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        selected
                          ? "border-brand bg-brand text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                    </span>
                    <span>{opt.text}</span>
                  </button>
                );
              })}

            {q.type === "multiple_choice" &&
              q.options?.map((opt) => {
                const selectedArr = Array.isArray(currentAnswer)
                  ? currentAnswer
                  : [];
                const checked = selectedArr.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      const next = checked
                        ? selectedArr.filter((id) => id !== opt.id)
                        : [...selectedArr, opt.id];
                      setAnswer(q.id, next);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition-colors ${
                      checked
                        ? "border-brand bg-brand-soft/70 font-semibold text-ink"
                        : "border-border bg-cream hover:bg-slate-100 text-ink"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      readOnly
                      className="h-4 w-4 rounded border-slate-300 text-brand"
                    />
                    <span>{opt.text}</span>
                  </button>
                );
              })}

            {q.type === "numeric" && (
              <div>
                <label className="block text-xs font-semibold text-ink-muted">
                  Enter numeric answer
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={typeof currentAnswer === "string" ? currentAnswer : ""}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder="Type your final number..."
                  className="mt-2 w-full max-w-xs rounded-xl border border-border bg-cream px-4 py-3 text-base font-semibold text-ink tabular-nums focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
            )}

            {q.type === "written" && (
              <div>
                <label className="block text-xs font-semibold text-ink-muted">
                  Write your complete derivation or explanation (marked by teacher)
                </label>
                <textarea
                  rows={6}
                  value={typeof currentAnswer === "string" ? currentAnswer : ""}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder="Show your working clearly..."
                  className="mt-2 w-full rounded-xl border border-border bg-cream px-4 py-3 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-2 text-sm font-semibold text-ink disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>
            {currentIndex < testQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) =>
                    Math.min(testQuestions.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Finish & Submit
              </button>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <aside className="rounded-2xl border border-border bg-white p-5 lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Question Palette
          </h3>
          <div className="mt-4 grid grid-cols-5 gap-2 lg:grid-cols-4">
            {testQuestions.map((item, idx) => {
              const val = answers[item.id];
              const isAnswered = Array.isArray(val)
                ? val.length > 0
                : typeof val === "string" && val.trim() !== "";
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`flex h-10 items-center justify-center rounded-xl text-sm font-semibold tabular-nums transition-colors ${
                    isCurrent
                      ? "bg-brand text-white ring-2 ring-brand/30"
                      : isAnswered
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                      : "bg-cream text-ink-muted border border-border hover:bg-slate-100"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-emerald-200" />
              Answered ({answeredCount})
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-cream border border-border" />
              Unanswered ({testQuestions.length - answeredCount})
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
