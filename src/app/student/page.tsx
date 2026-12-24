"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime, formatISTTime } from "@/lib/format";

export default function StudentHomePage() {
  const { currentUser, classes, tests, attempts, notifications, enrolments, courses } =
    useTaksh();

  const studentName = currentUser?.name || "Rohan Sharma";
  const nextClass = classes.find((c) => c.status === "scheduled");
  const nextTest =
    tests.find((t) => t.status === "live") ||
    tests.find((t) => t.status === "scheduled");
  const latestResult = attempts.find((a) => a.status === "evaluated");
  const unreadNotifs = notifications.filter((n) => !n.read);
  const myEnrolments = enrolments.filter(
    (e) =>
      e.userId === (currentUser?.id || "usr-student-1") && e.status === "approved"
  );

  const minutesUntilClass = nextClass
    ? Math.round((new Date(nextClass.startsAt).getTime() - Date.now()) / 60_000)
    : null;
  const canJoinNow = minutesUntilClass !== null && minutesUntilClass <= 10;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-5">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Welcome back, {studentName.split(" ")[0]}
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          {myEnrolments.length} active course{myEnrolments.length === 1 ? "" : "s"} ·{" "}
          {unreadNotifs.length} unread notification{unreadNotifs.length === 1 ? "" : "s"} · Times in IST
        </p>
      </div>

      {/* Crisp hairline KPI bar */}
      <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-lg border border-border bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        <Link href="/student/schedule" className="p-5 hover:bg-cream/60 transition-colors">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-ink-muted">Next Class</p>
            {canJoinNow && <Badge variant="success">Join Open</Badge>}
          </div>
          <p className="mt-2 truncate text-sm font-semibold text-ink">
            {nextClass ? nextClass.title : "None scheduled"}
          </p>
          {nextClass && (
            <p className="mt-1 text-xs text-ink-muted tabular-nums">
              {formatISTTime(nextClass.startsAt)}
            </p>
          )}
        </Link>

        <Link href="/student/tests" className="p-5 hover:bg-cream/60 transition-colors">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-ink-muted">Next Test</p>
            {nextTest?.status === "live" && <Badge variant="warning">Live</Badge>}
          </div>
          <p className="mt-2 truncate text-sm font-semibold text-ink">
            {nextTest ? nextTest.title : "All caught up"}
          </p>
          {nextTest && (
            <p className="mt-1 text-xs text-ink-muted tabular-nums">
              {nextTest.durationMin} min · {nextTest.totalMarks} marks
            </p>
          )}
        </Link>

        <Link href="/student/results" className="p-5 hover:bg-cream/60 transition-colors">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-ink-muted">Latest Result</p>
            {latestResult?.rank && (
              <Badge variant="brand">Rank #{latestResult.rank}</Badge>
            )}
          </div>
          <p className="mt-2 text-lg font-bold text-ink tabular-nums">
            {latestResult
              ? `${latestResult.score}/${latestResult.totalMarks}`
              : "Pending"}
          </p>
          {latestResult && (
            <p className="mt-0.5 text-xs text-ink-muted">
              {Math.round(((latestResult.score || 0) / latestResult.totalMarks) * 100)}% published
            </p>
          )}
        </Link>

        <Link href="/student/notifications" className="p-5 hover:bg-cream/60 transition-colors">
          <p className="text-xs font-medium text-ink-muted">Notifications</p>
          <p className="mt-2 text-lg font-bold text-ink tabular-nums">
            {unreadNotifs.length} unread
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {notifications.length} total notices
          </p>
        </Link>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {nextClass && (
            <div className="rounded-lg border border-border bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Upcoming Live Session
                </p>
                <Badge variant={canJoinNow ? "success" : "brand"}>
                  {canJoinNow ? "Join unlocked" : "Opens 10m early"}
                </Badge>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                {nextClass.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{nextClass.topic}</p>
              <p className="mt-3 text-xs text-ink-muted tabular-nums">
                {formatISTDateTime(nextClass.startsAt)} · {nextClass.durationMin} min · Zoom ID {nextClass.zoomMeetingId}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/student/schedule"
                  className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover"
                >
                  {canJoinNow ? "Join Zoom Class" : "Open Schedule"}
                </Link>
                <Link
                  href="/student/recordings"
                  className="rounded-md border border-border px-4 py-2 text-sm font-medium text-ink hover:bg-cream"
                >
                  View Recordings
                </Link>
              </div>
            </div>
          )}

          <div className="rounded-lg border border-border bg-white p-6">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-semibold text-ink">Enrolled Courses</h3>
              <Link
                href="/student/courses"
                className="text-xs font-medium text-brand hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="divide-y divide-border">
              {myEnrolments.length === 0 ? (
                <p className="py-4 text-sm text-ink-muted">
                  No approved courses yet.{" "}
                  <Link href="/courses" className="font-semibold text-brand underline">
                    Browse courses
                  </Link>
                </p>
              ) : (
                myEnrolments.map((enr) => {
                  const course = courses.find((c) => c.id === enr.courseId);
                  if (!course) return null;
                  return (
                    <Link
                      key={enr.id}
                      href="/student/courses"
                      className="flex items-center justify-between gap-3 py-3.5 hover:bg-cream/50 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {course.title}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {course.mode} · {course.duration}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" />
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-lg border border-border bg-white p-6">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-semibold text-ink">Recent Notices</h3>
              <Link
                href="/student/notifications"
                className="text-xs font-medium text-brand hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="divide-y divide-border">
              {notifications.slice(0, 4).map((n) => (
                <div key={n.id} className="py-3.5 last:pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-ink">{n.title}</p>
                    {!n.read && (
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {n.body}
                  </p>
                  <p className="mt-1.5 text-[11px] text-ink-muted tabular-nums">
                    {formatISTDateTime(n.sendAt)} · {n.senderName}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
