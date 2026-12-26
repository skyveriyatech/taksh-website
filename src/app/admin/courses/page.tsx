"use client";

import React, { useState } from "react";
import { Plus, Eye, EyeOff, Archive, X } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/format";
import { CourseLevel, CourseMode } from "@/lib/types";

export default function AdminCoursesPage() {
  const { courses, addCourse, updateCourse } = useTaksh();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState("Mathematics");
  const [level, setLevel] = useState<CourseLevel>("Intermediate");
  const [mode, setMode] = useState<CourseMode>("Live");
  const [duration, setDuration] = useState("12 weeks");
  const [fee, setFee] = useState("4999");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    addCourse({
      slug: `${slug}-${Date.now().toString(36).slice(-3)}`,
      title: title.trim(),
      subtitle: subtitle.trim() || "Live interactive batch on Zoom",
      category,
      level,
      mode,
      description:
        subtitle.trim() ||
        "Comprehensive live course with recordings, notes, and weekly tests.",
      teacher: "Supriya Gaikwad",
      teacherRole: "Academic Director & Lead Faculty",
      duration,
      fee: Math.max(0, Number(fee) || 0),
      featured: false,
      status: "published",
      accentColor: "#003B26",
      highlights: [
        "Live Zoom sessions with Q&A",
        "Recordings & downloadable PDF notes",
        "Timed online tests with published ranks",
      ],
      syllabus: [],
      faqs: [],
    });
    setTitle("");
    setSubtitle("");
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Courses
          </h2>
          <p className="text-sm text-ink-muted">
            Add, publish, hide, or archive courses. Archived records stay intact
            so old test results remain accurate.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 self-start rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? "Cancel" : "Add Course"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="grid grid-cols-1 gap-4 rounded-lg border border-brand/20 bg-white p-6 sm:grid-cols-2"
        >
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-ink">
              Course Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Organic Chemistry Crash Course"
              className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-ink">
              Short Subtitle
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Concept clarity, reactions, and timed tests"
              className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Duration
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as CourseLevel)}
              className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink">Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as CourseMode)}
                className="mt-1.5 w-full rounded-md border border-border bg-cream px-3 py-2.5 text-sm"
              >
                <option value="Live">Live</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Recorded">Recorded</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">
                Fee (INR)
              </label>
              <input
                type="number"
                min={0}
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-cream px-3 py-2.5 text-sm tabular-nums"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Save & Publish Course
            </button>
          </div>
        </form>
      )}

      <div className="overflow-hidden rounded-lg border border-border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-border bg-cream text-xs uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Course</th>
                <th className="px-5 py-3.5 font-semibold">Mode / Level</th>
                <th className="px-5 py-3.5 font-semibold">Fee</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">{course.title}</p>
                    <p className="text-xs text-ink-muted">
                      {course.category} · {course.duration} ·{" "}
                      {course.studentsCount} students
                    </p>
                  </td>
                  <td className="px-5 py-4 text-xs text-ink-muted">
                    {course.mode} · {course.level}
                  </td>
                  <td className="px-5 py-4 font-semibold text-ink tabular-nums">
                    {formatINR(course.fee)}
                  </td>
                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        course.status === "published"
                          ? "success"
                          : course.status === "draft"
                          ? "warning"
                          : "neutral"
                      }
                    >
                      {course.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {course.status === "published" ? (
                        <button
                          type="button"
                          onClick={() =>
                            updateCourse(course.id, { status: "draft" })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-ink hover:bg-slate-100"
                        >
                          <EyeOff className="h-3.5 w-3.5" />
                          Hide
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            updateCourse(course.id, { status: "published" })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Publish
                        </button>
                      )}
                      {course.status !== "archived" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateCourse(course.id, { status: "archived" })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:bg-slate-100"
                        >
                          <Archive className="h-3.5 w-3.5" />
                          Archive
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
