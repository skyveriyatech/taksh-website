"use client";

import React, { useState } from "react";
import { PlayCircle, Clock, Calendar, X } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDate } from "@/lib/format";
import { LiveClass } from "@/lib/types";

export default function StudentRecordingsPage() {
  const { classes, courses } = useTaksh();
  const recordings = classes.filter((c) => Boolean(c.recordingUrl));
  const [activeRec, setActiveRec] = useState<LiveClass | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">
          Class Recordings
        </h2>
        <p className="text-sm text-ink-muted">
          Re-watch past live sessions from your enrolled courses anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {recordings.map((rec) => {
          const course = courses.find((c) => c.id === rec.courseId);
          return (
            <div
              key={rec.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white"
            >
              <button
                type="button"
                onClick={() => setActiveRec(rec)}
                className="group relative flex h-40 items-center justify-center bg-[#0F1E38] text-white"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur-xs transition-transform group-hover:scale-110">
                  <PlayCircle className="h-8 w-8 text-amber-400" />
                </div>
                <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium tabular-nums">
                  {rec.recordingDuration || `${rec.durationMin}m`}
                </span>
              </button>
              <div className="flex flex-1 flex-col p-5">
                <Badge variant="brand" className="self-start">
                  {course?.category || "Course"}
                </Badge>
                <h3 className="mt-2 text-sm font-semibold text-ink">
                  {rec.title}
                </h3>
                <p className="mt-1 flex-1 text-xs text-ink-muted line-clamp-2">
                  {rec.topic}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatISTDate(rec.startsAt)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {rec.instructor}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Preview Modal */}
      {activeRec && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <p className="truncate text-sm font-semibold text-ink">
                {activeRec.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveRec(null)}
                className="rounded-lg p-1 text-ink-muted hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex aspect-video flex-col items-center justify-center bg-[#0F1E38] p-6 text-center text-white">
              <PlayCircle className="h-14 w-14 text-amber-400" />
              <p className="mt-3 text-sm font-semibold">
                Secure Recording Player Preview
              </p>
              <p className="mt-1 max-w-md text-xs text-slate-300">
                In production, this streams the Zoom cloud recording via a
                signed, enrolled-student-only link ({activeRec.recordingDuration}).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
