"use client";

import React, { useMemo, useState } from "react";
import { Search, Download, Ban, CheckCircle2 } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDate } from "@/lib/format";

export default function AdminStudentsPage() {
  const { users, enrolments, toggleStudentBlock } = useTaksh();
  const [query, setQuery] = useState("");

  const students = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users
      .filter((u) => u.role === "student")
      .filter(
        (u) =>
          !q ||
          `${u.name} ${u.email} ${u.phone} ${u.city || ""}`
            .toLowerCase()
            .includes(q)
      );
  }, [users, query]);

  const exportCsv = () => {
    const csv = [
      ["Name", "Email", "Phone", "City", "Status"].join(","),
      ...students.map((s) =>
        [s.name, s.email, s.phone, s.city || "", s.status].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "taksh-students.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Students
          </h2>
          <p className="text-sm text-ink-muted">
            Search learners, view batch count, block or unblock accounts, and
            export the roster.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-border bg-white px-4 py-2.5 text-xs font-semibold text-ink hover:bg-slate-50"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, email, phone, or city..."
          className="w-full rounded-xl border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-ink focus:border-brand focus:outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-border bg-cream text-xs uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Student</th>
                <th className="px-5 py-3.5 font-semibold">City / Joined</th>
                <th className="px-5 py-3.5 font-semibold">Enrolments</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {students.map((s) => {
                const count = enrolments.filter(
                  (e) => e.userId === s.id && e.status === "approved"
                ).length;
                return (
                  <tr key={s.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink">{s.name}</p>
                      <p className="text-xs text-ink-muted">
                        {s.email} · {s.phone}
                      </p>
                      {s.guardianName && (
                        <p className="mt-0.5 text-[11px] text-amber-700">
                          Guardian: {s.guardianName} (consent verified)
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-muted">
                      <p>{s.city || "—"}</p>
                      <p className="tabular-nums">{formatISTDate(s.createdAt)}</p>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-ink tabular-nums">
                      {count} active
                    </td>
                    <td className="px-5 py-4">
                      <Badge
                        variant={s.status === "active" ? "success" : "danger"}
                      >
                        {s.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => toggleStudentBlock(s.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                          s.status === "blocked"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "border-rose-200 text-rose-600 hover:bg-rose-50"
                        }`}
                      >
                        {s.status === "blocked" ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Unblock
                          </>
                        ) : (
                          <>
                            <Ban className="h-3.5 w-3.5" />
                            Block
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
