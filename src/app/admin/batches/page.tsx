"use client";

import React, { useState } from "react";
import { Plus, Check, X as XIcon } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDate } from "@/lib/format";

export default function AdminBatchesPage() {
  const { courses, batches, enrolments, addBatch, updateEnrolmentStatus } =
    useTaksh();
  const [showForm, setShowForm] = useState(false);
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [name, setName] = useState("");
  const [scheduleText, setScheduleText] = useState(
    "Mon, Wed, Fri · 6:00 PM – 7:30 PM IST"
  );
  const [capacity, setCapacity] = useState("50");
  const [startDate, setStartDate] = useState("2027-02-01");
  const [endDate, setEndDate] = useState("2027-05-01");

  const handleAddBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !courseId) return;
    addBatch({
      courseId,
      name: name.trim(),
      scheduleText,
      capacity: Math.max(1, Number(capacity) || 50),
      startDate,
      endDate,
      status: "upcoming",
    });
    setName("");
    setShowForm(false);
  };

  return (
    <div className="space-y-8">
      {/* Batches */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Batches & Enrolment
            </h2>
            <p className="text-sm text-ink-muted">
              Create batches and approve or remove student enrolment requests.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            <Plus className="h-4 w-4" />
            {showForm ? "Cancel" : "Create Batch"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleAddBatch}
            className="grid grid-cols-1 gap-4 rounded-2xl border border-brand/20 bg-white p-6 sm:grid-cols-2"
          >
            <div>
              <label className="block text-xs font-semibold text-ink">
                Course
              </label>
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
              <label className="block text-xs font-semibold text-ink">
                Batch Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Feb 2027 Evening Batch"
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-ink">
                Schedule Text (IST)
              </label>
              <input
                type="text"
                value={scheduleText}
                onChange={(e) => setScheduleText(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-3 sm:col-span-2">
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Capacity
                </label>
                <input
                  type="number"
                  min={1}
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2 text-sm tabular-nums"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Save Batch
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {batches.map((b) => {
            const course = courses.find((c) => c.id === b.courseId);
            return (
              <div
                key={b.id}
                className="rounded-2xl border border-border bg-white p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={b.status === "active" ? "success" : "brand"}>
                    {b.status}
                  </Badge>
                  <span className="text-xs font-semibold text-ink tabular-nums">
                    {b.enrolledCount}/{b.capacity} seats
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-ink">
                  {b.name}
                </h3>
                <p className="text-xs font-medium text-brand">{course?.title}</p>
                <p className="mt-2 text-xs text-ink-muted">{b.scheduleText}</p>
                <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
                  {formatISTDate(b.startDate)} – {formatISTDate(b.endDate)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Enrolment Requests */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-ink">Enrolment Requests</h3>
        <div className="overflow-hidden rounded-2xl border border-border bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-border bg-cream text-xs uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Student</th>
                  <th className="px-5 py-3.5 font-semibold">Course / Batch</th>
                  <th className="px-5 py-3.5 font-semibold">Requested</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enrolments.map((enr) => {
                  const course = courses.find((c) => c.id === enr.courseId);
                  const batch = batches.find((b) => b.id === enr.batchId);
                  return (
                    <tr key={enr.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-ink">{enr.studentName}</p>
                        <p className="text-xs text-ink-muted">{enr.studentEmail}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-xs font-semibold text-ink">
                          {course?.title}
                        </p>
                        <p className="text-xs text-ink-muted">{batch?.name}</p>
                      </td>
                      <td className="px-5 py-4 text-xs text-ink-muted tabular-nums">
                        {formatISTDate(enr.enrolledAt)}
                      </td>
                      <td className="px-5 py-4">
                        <Badge
                          variant={
                            enr.status === "approved"
                              ? "success"
                              : enr.status === "pending"
                              ? "warning"
                              : "danger"
                          }
                        >
                          {enr.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          {enr.status !== "approved" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateEnrolmentStatus(enr.id, "approved")
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <Check className="h-3.5 w-3.5" />
                              Approve
                            </button>
                          )}
                          {enr.status === "pending" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateEnrolmentStatus(enr.id, "rejected")
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-ink-muted hover:bg-slate-100"
                            >
                              <XIcon className="h-3.5 w-3.5" />
                              Reject
                            </button>
                          )}
                          {enr.status === "approved" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateEnrolmentStatus(enr.id, "removed")
                              }
                              className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
