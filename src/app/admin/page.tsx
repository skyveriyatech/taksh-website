"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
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
      <div className="flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Overview
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Schedules, courses, assessments, enrolments, and site content.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 self-start rounded-md border border-border bg-white px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset sample data
        </button>
      </div>

      {/* Crisp flat KPI bar */}
      <div className="grid grid-cols-2 divide-y divide-border overflow-hidden rounded-lg border border-border bg-white sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
        {[
          { label: "Students", value: studentCount, href: "/admin/students" },
          { label: "Active Courses", value: activeCourses, href: "/admin/courses" },
          { label: "Upcoming Classes", value: upcomingClasses, href: "/admin/classes" },
          { label: "Live Tests", value: liveTests, href: "/admin/tests" },
          { label: "New Enquiries", value: newEnquiries, href: "#enquiries" },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="p-5 hover:bg-cream/60 transition-colors"
          >
            <p className="text-xs font-medium text-ink-muted">{stat.label}</p>
            <p className="mt-2 font-display text-2xl font-semibold text-ink tabular-nums">
              {stat.value}
            </p>
          </Link>
        ))}
      </div>

      {pendingEnrolments > 0 && (
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 sm:flex-row sm:items-center">
          <p className="text-sm text-amber-900">
            <strong>{pendingEnrolments}</strong> pending batch enrolment request
            {pendingEnrolments === 1 ? "" : "s"} awaiting approval.
          </p>
          <Link
            href="/admin/batches"
            className="text-xs font-semibold text-amber-900 underline"
          >
            Review requests →
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section id="enquiries" className="rounded-lg border border-border bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-sm font-semibold text-ink">Enquiries</h3>
            <span className="text-xs text-ink-muted tabular-nums">
              {enquiries.length} total
            </span>
          </div>
          <div className="divide-y divide-border">
            {enquiries.map((enq) => (
              <div key={enq.id} className="py-4 last:pb-0">
                <div className="flex flex-wrap items-start justify-between gap-2">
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
                        className="rounded border border-border px-2 py-1 text-[11px] font-medium text-ink hover:bg-cream"
                      >
                        Contacted
                      </button>
                    )}
                    {enq.status !== "closed" && (
                      <button
                        type="button"
                        onClick={() => updateEnquiryStatus(enq.id, "closed")}
                        className="rounded border border-border px-2 py-1 text-[11px] text-ink-muted hover:bg-cream"
                      >
                        Close
                      </button>
                    )}
                  </div>
                </div>
                <p className="mt-1.5 text-xs font-medium text-brand">
                  {enq.courseInterest}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{enq.message}</p>
                <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
                  {formatISTDateTime(enq.createdAt)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-border bg-white p-5 sm:p-6 lg:col-span-5">
          <div className="border-b border-border pb-3">
            <h3 className="text-sm font-semibold text-ink">Audit Log</h3>
          </div>
          <div className="divide-y divide-border max-h-[380px] overflow-y-auto pr-1">
            {auditLogs.slice(0, 12).map((log) => (
              <div key={log.id} className="py-3 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">
                    {log.action}
                  </span>
                  <span className="text-[11px] text-ink-muted">
                    {log.recordType}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  {log.oldValue} → <span className="text-ink">{log.newValue}</span>
                </p>
                <p className="mt-0.5 text-[10px] text-ink-muted tabular-nums">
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
