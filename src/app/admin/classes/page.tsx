"use client";

import React, { useState } from "react";
import { Plus, Video, Users, X } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime } from "@/lib/format";
import { INITIAL_ATTENDANCE } from "@/lib/mock-data";

export default function AdminClassesPage() {
  const { courses, batches, classes, scheduleClass, updateClassStatus } =
    useTaksh();
  const [showForm, setShowForm] = useState(false);
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [batchId, setBatchId] = useState(batches[0]?.id || "");
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [durationMin, setDurationMin] = useState("90");
  const [attendanceClassId, setAttendanceClassId] = useState<string | null>(
    null
  );

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    scheduleClass({
      courseId,
      batchId,
      title: title.trim(),
      topic: topic.trim() || "Live interactive lecture on Zoom",
      startsAt: new Date(Date.now() + 2 * 3600_000).toISOString(),
      durationMin: Number(durationMin) || 90,
      instructor: "Supriya Nair",
    });
    setTitle("");
    setTopic("");
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Live Classes (Zoom)
          </h2>
          <p className="text-sm text-ink-muted">
            Scheduling a class auto-generates a Zoom Meeting ID and notifies the
            enrolled batch.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
        >
          <Plus className="h-4 w-4" />
          {showForm ? "Cancel" : "Schedule Zoom Class"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSchedule}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-brand/20 bg-white p-6 sm:grid-cols-2"
        >
          <div>
            <label className="block text-xs font-semibold text-ink">Course</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">Batch</label>
            <select
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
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
              Class Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Trigonometric Identities Workshop"
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Duration (minutes)
            </label>
            <input
              type="number"
              min={15}
              value={durationMin}
              onChange={(e) => setDurationMin(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm tabular-nums"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-ink">
              Topic Summary
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="What students should prepare before joining"
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              <Video className="h-4 w-4" />
              Create Zoom Meeting & Notify Batch
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {classes.map((cls) => {
          const batch = batches.find((b) => b.id === cls.batchId);
          return (
            <div
              key={cls.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={
                      cls.status === "live"
                        ? "success"
                        : cls.status === "scheduled"
                        ? "brand"
                        : cls.status === "cancelled"
                        ? "danger"
                        : "neutral"
                    }
                  >
                    {cls.status}
                  </Badge>
                  <span className="text-xs text-ink-muted">{batch?.name}</span>
                  <span className="text-xs font-mono text-ink-muted">
                    Zoom: {cls.zoomMeetingId}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-ink">
                  {cls.title}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                  {formatISTDateTime(cls.startsAt)} · {cls.durationMin} min ·{" "}
                  Attendance: {cls.attendanceCount}/{cls.totalEnrolled}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {cls.status === "scheduled" && (
                  <>
                    <button
                      type="button"
                      onClick={() => updateClassStatus(cls.id, "live")}
                      className="rounded-xl bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-hover"
                    >
                      Start Class
                    </button>
                    <button
                      type="button"
                      onClick={() => updateClassStatus(cls.id, "cancelled")}
                      className="rounded-xl border border-rose-200 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
                    >
                      Cancel
                    </button>
                  </>
                )}
                {cls.status === "live" && (
                  <button
                    type="button"
                    onClick={() => updateClassStatus(cls.id, "completed")}
                    className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    End Class
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setAttendanceClassId(cls.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
                >
                  <Users className="h-3.5 w-3.5" />
                  Attendance
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Attendance Modal */}
      {attendanceClassId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-semibold text-ink">
                Zoom Attendance Log
              </h3>
              <button
                type="button"
                onClick={() => setAttendanceClassId(null)}
                className="rounded-lg p-1 text-ink-muted hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 divide-y divide-border">
              {INITIAL_ATTENDANCE.map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-ink">{row.studentName}</p>
                    <p className="text-xs text-ink-muted tabular-nums">
                      {row.minutesPresent} min present
                    </p>
                  </div>
                  <Badge
                    variant={row.status === "present" ? "success" : "warning"}
                  >
                    {row.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
