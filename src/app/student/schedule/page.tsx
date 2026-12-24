"use client";

import React, { useState } from "react";
import { Video, Clock, Calendar, CheckCircle2, Lock } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime } from "@/lib/format";

export default function StudentSchedulePage() {
  const { classes, courses, batches } = useTaksh();
  const [joinedId, setJoinedId] = useState<string | null>(null);

  const upcoming = classes.filter(
    (c) => c.status === "scheduled" || c.status === "live"
  );
  const past = classes.filter(
    (c) => c.status === "completed" || c.status === "cancelled"
  );

  const getJoinState = (startsAt: string, status: string) => {
    if (status === "live") return { open: true, label: "Live Now — Join Zoom" };
    const mins = Math.round((new Date(startsAt).getTime() - Date.now()) / 60_000);
    if (mins <= 10) return { open: true, label: "Join Zoom Class" };
    if (mins < 60) return { open: false, label: `Opens in ${mins - 10}m` };
    const hrs = Math.round(mins / 60);
    return { open: false, label: `Opens 10m before (~${hrs}h)` };
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">
          Live Class Schedule
        </h2>
        <p className="text-sm text-ink-muted">
          All times are shown in IST. The Join button unlocks automatically 10
          minutes before each class starts.
        </p>
      </div>

      {joinedId && (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold">
              Enrolment verified — Zoom link ready!
            </p>
            <p className="mt-0.5 text-xs text-emerald-800">
              In production, clicking Join calls{" "}
              <code className="font-mono">POST /api/v1/classes/{joinedId}/join</code>{" "}
              to verify enrolment, records attendance via Zoom webhooks, and
              launches Zoom.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Upcoming Sessions ({upcoming.length})
        </h3>
        {upcoming.map((cls) => {
          const course = courses.find((c) => c.id === cls.courseId);
          const batch = batches.find((b) => b.id === cls.batchId);
          const joinState = getJoinState(cls.startsAt, cls.status);
          return (
            <div
              key={cls.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={joinState.open ? "success" : "brand"}>
                    {joinState.open ? "Join Unlocked" : "Scheduled"}
                  </Badge>
                  <span className="text-xs font-medium text-ink-muted">
                    {course?.title}
                  </span>
                </div>
                <h4 className="mt-2 text-base font-semibold text-ink">
                  {cls.title}
                </h4>
                <p className="mt-0.5 text-sm text-ink-muted">{cls.topic}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-ink-muted tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-brand" />
                    {formatISTDateTime(cls.startsAt)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-brand" />
                    {cls.durationMin} mins
                  </span>
                  <span>{batch?.name}</span>
                  <span>Zoom ID: {cls.zoomMeetingId}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={!joinState.open}
                onClick={() => setJoinedId(cls.id)}
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                  joinState.open
                    ? "bg-brand text-white hover:bg-brand-hover"
                    : "cursor-not-allowed border border-border bg-slate-100 text-slate-500"
                }`}
              >
                {joinState.open ? (
                  <Video className="h-4 w-4" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                {joinState.label}
              </button>
            </div>
          );
        })}
      </div>

      <div className="space-y-4 pt-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Completed Classes ({past.length})
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {past.map((cls) => {
            const course = courses.find((c) => c.id === cls.courseId);
            return (
              <div
                key={cls.id}
                className="rounded-2xl border border-border bg-white p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={cls.status === "cancelled" ? "danger" : "neutral"}>
                    {cls.status}
                  </Badge>
                  <span className="text-xs text-ink-muted tabular-nums">
                    {formatISTDateTime(cls.startsAt)}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-ink">{cls.title}</p>
                <p className="text-xs text-ink-muted">{course?.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
