"use client";

import React, { useState } from "react";
import { Plus, Send, Clock, ClipboardList } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime } from "@/lib/format";

export default function AdminTestsPage() {
  const { tests, courses, batches, questions, addTest, publishTest } =
    useTaksh();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [batchId, setBatchId] = useState(batches[0]?.id || "");
  const [durationMin, setDurationMin] = useState("45");
  const [negative, setNegative] = useState(true);
  const [selectedQIds, setSelectedQIds] = useState<string[]>(
    questions.slice(0, 3).map((q) => q.id)
  );

  const toggleQ = (id: string) => {
    setSelectedQIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || selectedQIds.length === 0) return;
    const totalMarks = selectedQIds.reduce((sum, qid) => {
      const q = questions.find((item) => item.id === qid);
      return sum + (q?.marks || 0);
    }, 0);
    addTest({
      title: title.trim(),
      courseId,
      batchId,
      description: `Custom assessment built with ${selectedQIds.length} questions from the question bank.`,
      startsAt: new Date(Date.now() + 24 * 3600_000).toISOString(),
      endsAt: new Date(Date.now() + 48 * 3600_000).toISOString(),
      durationMin: Number(durationMin) || 45,
      totalMarks,
      passingMarks: Math.round(totalMarks * 0.4),
      negativeMarkingEnabled: negative,
      status: "draft",
      questionIds: selectedQIds,
      instructions: [
        "Questions stay hidden until the scheduled start time.",
        "Answers save automatically after each change.",
      ],
    });
    setTitle("");
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Tests Builder
          </h2>
          <p className="text-sm text-ink-muted">
            Build question papers from the question bank, set rules, assign to a
            batch, and publish to schedule.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 self-start rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
        >
          <Plus className="h-4 w-4" />
          {showForm ? "Cancel" : "Build New Test"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="space-y-4 rounded-2xl border border-brand/20 bg-white p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-ink">
                Test Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Monthly Cumulative Test — January"
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">
                Course
              </label>
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">
                Assign Batch
              </label>
              <select
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm"
              >
                {batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">
                Duration (minutes)
              </label>
              <input
                type="number"
                min={5}
                value={durationMin}
                onChange={(e) => setDurationMin(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm tabular-nums"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={negative}
                  onChange={(e) => setNegative(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand"
                />
                Enable negative marking
              </label>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink">
              Select Questions ({selectedQIds.length} selected)
            </p>
            <div className="mt-2 max-h-52 space-y-2 overflow-y-auto rounded-xl border border-border bg-cream p-3">
              {questions.map((q) => (
                <label
                  key={q.id}
                  className="flex items-start gap-2.5 rounded-lg bg-white p-2.5 text-xs text-ink border border-border cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedQIds.includes(q.id)}
                    onChange={() => toggleQ(q.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand"
                  />
                  <span className="flex-1">
                    <strong>[{q.marks}m]</strong> {q.text}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Save Test Draft
          </button>
        </form>
      )}

      <div className="space-y-3">
        {tests.map((test) => {
          const batch = batches.find((b) => b.id === test.batchId);
          return (
            <div
              key={test.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={
                      test.status === "live"
                        ? "warning"
                        : test.status === "scheduled"
                        ? "brand"
                        : test.status === "completed"
                        ? "success"
                        : "neutral"
                    }
                  >
                    {test.status}
                  </Badge>
                  <span className="text-xs text-ink-muted">{batch?.name}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-ink">
                  {test.title}
                </h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-ink-muted tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {test.durationMin} min
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ClipboardList className="h-3.5 w-3.5" />
                    {test.questionIds.length} Qs · {test.totalMarks} marks
                  </span>
                  <span>Starts {formatISTDateTime(test.startsAt)}</span>
                </div>
              </div>

              {test.status === "draft" && (
                <button
                  type="button"
                  onClick={() => publishTest(test.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-hover"
                >
                  <Send className="h-3.5 w-3.5" />
                  Publish & Notify Batch
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
