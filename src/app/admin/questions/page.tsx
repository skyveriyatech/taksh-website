"use client";

import React, { useState } from "react";
import { Plus, Copy, Lock, Upload } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { Difficulty, QuestionType } from "@/lib/types";

export default function AdminQuestionsPage() {
  const { questions, courses, addQuestion, duplicateQuestion } = useTaksh();
  const [showForm, setShowForm] = useState(false);
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [type, setType] = useState<QuestionType>("single_choice");
  const [text, setText] = useState("");
  const [subject, setSubject] = useState("Algebra");
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const [marks, setMarks] = useState("4");
  const [negativeMarks, setNegativeMarks] = useState("1");
  const [modelAnswer, setModelAnswer] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addQuestion({
      courseId,
      type,
      text: text.trim(),
      subject,
      difficulty,
      marks: Number(marks) || 4,
      negativeMarks: Number(negativeMarks) || 0,
      modelAnswer: modelAnswer.trim() || undefined,
      options:
        type === "single_choice" || type === "multiple_choice"
          ? [
              { id: "opt-a", text: "Option A (correct)", isCorrect: true },
              { id: "opt-b", text: "Option B", isCorrect: false },
              { id: "opt-c", text: "Option C", isCorrect: false },
              { id: "opt-d", text: "Option D", isCorrect: false },
            ]
          : type === "true_false"
          ? [
              { id: "opt-t", text: "True", isCorrect: true },
              { id: "opt-f", text: "False", isCorrect: false },
            ]
          : undefined,
      numericAnswer: type === "numeric" ? "42" : undefined,
    });
    setText("");
    setModelAnswer("");
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Question Bank
          </h2>
          <p className="text-sm text-ink-muted">
            Supports 5 question types. Questions used in a submitted test are
            locked to preserve results — make an editable copy instead.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              alert(
                "Demo: Excel/CSV bulk import endpoint ready (POST /api/v1/admin/questions/import)."
              )
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-4 py-2.5 text-xs font-semibold text-ink hover:bg-slate-50"
          >
            <Upload className="h-3.5 w-3.5" />
            Import CSV / Excel
          </button>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-hover"
          >
            <Plus className="h-4 w-4" />
            {showForm ? "Cancel" : "Add Question"}
          </button>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-brand/20 bg-white p-6 sm:grid-cols-2"
        >
          <div>
            <label className="block text-xs font-semibold text-ink">Course</label>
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
              Question Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as QuestionType)}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm"
            >
              <option value="single_choice">Single Choice</option>
              <option value="multiple_choice">Multiple Choice</option>
              <option value="true_false">True or False</option>
              <option value="numeric">Numeric</option>
              <option value="written">Written Answer</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-ink">
              Question Text *
            </label>
            <textarea
              required
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter the question statement..."
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-ink">
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2 text-sm"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Marks</label>
              <input
                type="number"
                min={1}
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">
                Negative Marks
              </label>
              <input
                type="number"
                step="0.5"
                min={0}
                value={negativeMarks}
                onChange={(e) => setNegativeMarks(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2 text-sm tabular-nums"
              />
            </div>
          </div>
          {type === "written" && (
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-ink">
                Model Answer (for faculty grading reference)
              </label>
              <textarea
                rows={2}
                value={modelAnswer}
                onChange={(e) => setModelAnswer(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2 text-sm"
              />
            </div>
          )}
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Save Question
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {questions.map((q) => (
          <div
            key={q.id}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="brand">{q.type.replace("_", " ")}</Badge>
                <Badge variant="neutral">{q.subject}</Badge>
                <Badge
                  variant={
                    q.difficulty === "Hard"
                      ? "danger"
                      : q.difficulty === "Medium"
                      ? "warning"
                      : "success"
                  }
                >
                  {q.difficulty}
                </Badge>
                <span className="text-xs font-semibold text-ink tabular-nums">
                  +{q.marks} / −{q.negativeMarks}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {q.usedInSubmittedTest && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 border border-amber-200">
                    <Lock className="h-3 w-3" />
                    Used in submitted test
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => duplicateQuestion(q.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-slate-50"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Make Copy
                </button>
              </div>
            </div>
            <p className="mt-3 text-sm font-medium text-ink">{q.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
