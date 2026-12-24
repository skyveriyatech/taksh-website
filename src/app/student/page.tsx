"use client";

import React from "react";
import Link from "next/link";
import {
  Video,
  ClipboardCheck,
  Award,
  Bell,
  ArrowRight,
  Clock,
  BookOpen,
} from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime, formatISTTime } from "@/lib/format";

export default function StudentHomePage() {
  const { currentUser, classes, tests, attempts, notifications, enrolments, courses } =
    useTaksh();

  const studentName = currentUser?.name || "Rohan Sharma";
  const nextClass = classes.find((c) => c.status === "scheduled");
  const nextTest = tests.find((t) => t.status === "live") || tests.find((t) => t.status === "scheduled");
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
      {/* Greeting Banner */}
      <div className="rounded-2xl bg-brand p-6 text-white sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
          Welcome back
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
          Hello, {studentName.split(" ")[0]}
        </h2>
        <p className="mt-1.5 text-sm text-white/80">
          You have {myEnrolments.length} active course{myEnrolments.length === 1 ? "" : "s"} and{" "}
          {unreadNotifs.length} unread notification{unreadNotifs.length === 1 ? "" : "s"}. All times are shown in IST.
        </p>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/student/schedule"
          className="rounded-2xl border border-border bg-white p-5 hover:border-brand/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Video className="h-4 w-4" />
            </span>
            {canJoinNow && <Badge variant="success">Join Open</Badge>}
          </div>
          <p className="mt-4 text-xs font-medium text-ink-muted">Next Class</p>
          <p className="mt-0.5 truncate text-sm font-semibold text-ink">
            {nextClass ? nextClass.title : "None scheduled"}
          </p>
          {nextClass && (
            <p className="mt-1 text-xs text-ink-muted tabular-nums">
              {formatISTTime(nextClass.startsAt)}
            </p>
          )}
        </Link>

        <Link
          href="/student/tests"
          className="rounded-2xl border border-border bg-white p-5 hover:border-brand/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <ClipboardCheck className="h-4 w-4" />
            </span>
            {nextTest?.status === "live" && <Badge variant="warning">Live Now</Badge>}
          </div>
          <p className="mt-4 text-xs font-medium text-ink-muted">Next Test</p>
          <p className="mt-0.5 truncate text-sm font-semibold text-ink">
            {nextTest ? nextTest.title : "All caught up"}
          </p>
          {nextTest && (
            <p className="mt-1 text-xs text-ink-muted tabular-nums">
              {nextTest.durationMin} min · {nextTest.totalMarks} marks
            </p>
          )}
        </Link>

        <Link
          href="/student/results"
          className="rounded-2xl border border-border bg-white p-5 hover:border-brand/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Award className="h-4 w-4" />
            </span>
            {latestResult?.rank && (
              <Badge variant="success">Rank #{latestResult.rank}</Badge>
            )}
          </div>
          <p className="mt-4 text-xs font-medium text-ink-muted">Latest Result</p>
          <p className="mt-0.5 text-lg font-bold text-ink tabular-nums">
            {latestResult
              ? `${latestResult.score}/${latestResult.totalMarks}`
              : "Pending"}
          </p>
          {latestResult && (
            <p className="mt-0.5 text-xs text-ink-muted">
              {Math.round(((latestResult.score || 0) / latestResult.totalMarks) * 100)}% score published
            </p>
          )}
        </Link>

        <Link
          href="/student/notifications"
          className="rounded-2xl border border-border bg-white p-5 hover:border-brand/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-ink">
              <Bell className="h-4 w-4" />
            </span>
            {unreadNotifs.length > 0 && (
              <Badge variant="brand">{unreadNotifs.length} Unread</Badge>
            )}
          </div>
          <p className="mt-4 text-xs font-medium text-ink-muted">Notifications</p>
          <p className="mt-0.5 text-lg font-bold text-ink tabular-nums">
            {notifications.length} Total
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            Class, test & result notices
          </p>
        </Link>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Next Live Class Action Card */}
        <div className="space-y-6 lg:col-span-7">
          {nextClass && (
            <div className="rounded-2xl border border-border bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-ink">
                  Up Next on Zoom
                </h3>
                <Badge variant={canJoinNow ? "success" : "brand"}>
                  {canJoinNow
                    ? "Join Button Unlocked"
                    : "Opens 10 min before start"}
                </Badge>
              </div>
              <p className="mt-3 font-display text-xl font-semibold text-ink">
                {nextClass.title}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{nextClass.topic}</p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-ink-muted tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand" />
                  {formatISTDateTime(nextClass.startsAt)} ({nextClass.durationMin} min)
                </span>
                <span>Meeting ID: {nextClass.zoomMeetingId}</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/student/schedule"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
                >
                  <Video className="h-4 w-4" />
                  {canJoinNow ? "Join Zoom Class" : "View Class Schedule"}
                </Link>
                <Link
                  href="/student/recordings"
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-ink hover:bg-slate-50"
                >
                  Past Recordings
                </Link>
              </div>
            </div>
          )}

          {/* Enrolled Courses Quick List */}
          <div className="rounded-2xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-ink">My Enrolled Courses</h3>
              <Link
                href="/student/courses"
                className="text-xs font-semibold text-brand hover:underline"
              >
                Open all →
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {myEnrolments.length === 0 ? (
                <p className="text-sm text-ink-muted">
                  No approved courses yet.{" "}
                  <Link href="/courses" className="font-semibold text-brand underline">
                    Browse catalog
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
                      className="flex items-center justify-between gap-3 rounded-xl border border-border p-3.5 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                          style={{ backgroundColor: course.accentColor }}
                        >
                          <BookOpen className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink">
                            {course.title}
                          </p>
                          <p className="text-xs text-ink-muted">
                            {course.mode} · {course.duration}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" />
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Unread Notifications */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-ink">
                Recent Notifications
              </h3>
              <Link
                href="/student/notifications"
                className="text-xs font-semibold text-brand hover:underline"
              >
                View all →
              </Link>
            </div>
            <div className="mt-4 divide-y divide-border">
              {notifications.slice(0, 4).map((n) => (
                <div key={n.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">{n.title}</p>
                    {!n.read && (
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {n.body}
                  </p>
                  <p className="mt-1.5 text-[11px] text-ink-muted/80 tabular-nums">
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
