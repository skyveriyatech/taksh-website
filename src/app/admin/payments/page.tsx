"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import {
  takshApi,
  ApiEnrolment,
  formatPaiseINR,
  formatIST,
} from "@/lib/api";

export default function AdminPaymentsPage() {
  const [enrolments, setEnrolments] = useState<ApiEnrolment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    takshApi
      .adminListEnrolments()
      .then((res) => setEnrolments(res.enrolments))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Could not load enrolments.")
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading students and payments...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-ink">Students & Payments</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Track each enrolled student, their programme, and verified payment status.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-cream text-xs uppercase tracking-wider text-ink-muted">
            <tr>
              <th className="px-5 py-3">Student</th>
              <th className="px-5 py-3">Programme</th>
              <th className="px-5 py-3">Fee</th>
              <th className="px-5 py-3">Enrolment</th>
              <th className="px-5 py-3">Payment</th>
              <th className="px-5 py-3">Date (IST)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {enrolments.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-ink-muted">
                  No enrolments yet.
                </td>
              </tr>
            ) : (
              enrolments.map((e) => {
                const latestPay = e.payments[0];
                return (
                  <tr key={e.id}>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink">{e.user?.name || "—"}</p>
                      <p className="text-xs text-ink-muted">{e.user?.email}</p>
                    </td>
                    <td className="px-5 py-4 text-ink">{e.programme.title}</td>
                    <td className="px-5 py-4 tabular-nums text-ink">
                      {formatPaiseINR(e.programme.fee)}
                    </td>
                    <td className="px-5 py-4 uppercase text-xs font-semibold text-ink">
                      {e.status.replace("_", " ")}
                    </td>
                    <td className="px-5 py-4 capitalize text-ink">
                      {latestPay ? latestPay.status : "unpaid"}
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-muted">
                      {formatIST(e.createdAt)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
