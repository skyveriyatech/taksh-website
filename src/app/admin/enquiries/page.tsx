"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Check, AlertCircle, Loader2 } from "lucide-react";
import { takshApi, ApiEnquiry, formatIST } from "@/lib/api";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<ApiEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await takshApi.adminListEnquiries();
      setEnquiries(res.enquiries);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load enquiries.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggleStatus = async (q: ApiEnquiry) => {
    setError("");
    try {
      await takshApi.adminUpdateEnquiry(q.id, q.status === "new" ? "answered" : "new");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update enquiry.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading enquiries...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-ink">Enquiries</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Messages submitted through the website contact form.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {enquiries.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-white p-10 text-center text-ink-muted">
          No enquiries yet.
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((q) => (
            <div key={q.id} className="rounded-lg border border-border bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-display text-xl text-ink">{q.name}</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {q.email}
                    {q.phone ? ` · ${q.phone}` : ""}
                    {q.programme ? ` · ${q.programme.title}` : ""} ·{" "}
                    {formatIST(q.createdAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStatus(q)}
                  className={
                    q.status === "answered"
                      ? "inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800"
                      : "btn btn-line py-1.5 min-h-0 text-xs"
                  }
                >
                  <Check className="h-3.5 w-3.5" />
                  {q.status === "answered" ? "Answered" : "Mark answered"}
                </button>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink">
                {q.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
