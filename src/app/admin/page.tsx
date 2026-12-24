"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  BookOpen,
  Video,
  ClipboardCheck,
  Mail,
  History,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime } from "@/lib/format";

export default function AdminOverviewPage() {
  const {
    users,
    courses,
    classes,
    tests,
    enquiries,
    enrolments,
    auditLogs,
    updateEnquiryStatus,
    resetDemoData,
  } = useTaksh();

  const studentCount = users.filter((u) => u.role === "student").length;
  const activeCourses = courses.filter((c) => c.status === "published").length;
  const upcomingClasses = classes.filter(
    (c) => c.status === "scheduled" || c.status === "live"
  ).length;
  const liveTests = tests.filter((t) => t.status === "live").length;
  const newEnquiries = enquiries.filter((e) => e.status === "new").length;
  const pendingEnrolments = enrolments.filter((e) => e.status === "pending").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Platform Overview
          </h2>
          <p className="text-sm text-ink-muted">
            One dashboard for schedules, courses, tests, students, website
            content, and notifications.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-semibold text-ink-muted hover:text-ink hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Students", value: studentCount, icon: Users, href: "/admin/students", color: "text-brand bg-brand-soft" },
          { label: "Active Courses", value: activeCourses, icon: BookOpen, href: "/admin/courses", color: "text-emerald-700 bg-emerald-50" },
          { label: "Upcoming Classes", value: upcomingClasses, icon: Video, href: "/admin/classes", color: "text-indigo-700 bg-indigo-50" },
          { label: "Live Tests", value: liveTests, icon: ClipboardCheck, href: "/admin/tests", color: "text-amber-700 bg-amber-50" },
          { label: "New Enquiries", value: newEnquiries, icon: Mail, href: "#enquiries", color: "text-rose-700 bg-rose-50" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl border border-border bg-white p-5 hover:border-brand/30 transition-colors"
            >
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${stat.color}`}>
                <Icon className="h-4 w-4" />
              </span>
              <p className="mt-4 text-2xl font-bold text-ink tabular-nums">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink-muted">
                {stat.label}
              </p>
            </Link>
          );
        })}
      </div>

      {pendingEnrolments > 0 && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-amber-900">
            You have <strong>{pendingEnrolments}</strong> pending batch enrolment
            request{pendingEnrolments === 1 ? "" : "s"} waiting for review.
          </p>
          <Link
            href="/admin/batches"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
          >
            Review Requests
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Enquiries */}
        <section id="enquiries" className="rounded-2xl border border-border bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-ink">
              Website Enquiries
            </h3>
            <Badge variant="brand">{enquiries.length} Total</Badge>
          </div>
          <div className="mt-4 divide-y divide-border">
            {enquiries.map((enq) => (
              <div key={enq.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-ink">{enq.name}</p>
                    <p className="text-xs text-ink-muted">
                      {enq.email} · {enq.phone}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        enq.status === "new"
                          ? "warning"
                          : enq.status === "contacted"
                          ? "brand"
                          : "neutral"
                      }
                    >
                      {enq.status}
                    </Badge>
                    {enq.status === "new" && (
                      <button
                        type="button"
                        onClick={() => updateEnquiryStatus(enq.id, "contacted")}
                        className="rounded-lg border border-border px-2.5 py-1 text-[11px] font-semibold text-ink hover:bg-slate-50"
                      >
                        Mark Contacted
                      </button>
                    )}
                    {enq.status !== "closed" && (
                      <button
                        type="button"
                        onClick={() => updateEnquiryStatus(enq.id, "closed")}
                        className="rounded-lg border border-border px-2.5 py-1 text-[11px] font-medium text-ink-muted hover:bg-slate-50"
                      >
                        Close
                      </button>
                    )}
                  </div>
                </div>
                <p className="mt-1.5 text-xs font-medium text-brand">
                  Interest: {enq.courseInterest}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{enq.message}</p>
                <p className="mt-1 text-[11px] text-ink-muted/80 tabular-nums">
                  {formatISTDateTime(enq.createdAt)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Audit Log */}
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-brand" />
            <h3 className="text-base font-semibold text-ink">
              Admin Audit Log
            </h3>
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            Every change to a test, result, course, or student is recorded with
            name, time, and old value.
          </p>
          <div className="mt-4 divide-y divide-border max-h-[360px] overflow-y-auto pr-1">
            {auditLogs.slice(0, 12).map((log) => (
              <div key={log.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">
                    {log.action}
                  </span>
                  <Badge variant="neutral">{log.recordType}</Badge>
                </div>
                <p className="mt-1 text-[11px] text-ink-muted">
                  {log.oldValue} → <strong className="text-ink">{log.newValue}</strong>
                </p>
                <p className="mt-0.5 text-[10px] text-ink-muted/80 tabular-nums">
                  {log.adminName} · {formatISTDateTime(log.createdAt)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
