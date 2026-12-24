"use client";

import React, { useState } from "react";
import { Send, Mail, CheckCircle2 } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime } from "@/lib/format";
import { AppNotification } from "@/lib/types";

export default function AdminNotificationsPage() {
  const { notifications, sendNotification } = useTaksh();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] =
    useState<AppNotification["audience"]>("all");
  const [audienceLabel, setAudienceLabel] = useState("All Registered Students");
  const [sendEmail, setSendEmail] = useState(true);
  const [sentToast, setSentToast] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    sendNotification({
      type: "general",
      title: title.trim(),
      body: body.trim(),
      audience,
      audienceLabel,
      sendAt: new Date().toISOString(),
      emailSent: sendEmail,
    });
    setTitle("");
    setBody("");
    setSentToast(true);
    window.setTimeout(() => setSentToast(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">
          Notifications & Notices
        </h2>
        <p className="text-sm text-ink-muted">
          Send an in-app and optional email notice to all students, a course, a
          batch, or an individual learner.
        </p>
      </div>

      <form
        onSubmit={handleSend}
        className="space-y-4 rounded-2xl border border-border bg-white p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-ink">
              Audience
            </label>
            <select
              value={audience}
              onChange={(e) => {
                const v = e.target.value as AppNotification["audience"];
                setAudience(v);
                setAudienceLabel(
                  v === "all"
                    ? "All Registered Students"
                    : v === "course"
                    ? "Foundation Mathematics Mastery"
                    : v === "batch"
                    ? "Jan 2027 Evening Batch A"
                    : "Rohan Sharma"
                );
              }}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3 py-2.5 text-sm"
            >
              <option value="all">All Students</option>
              <option value="course">One Course</option>
              <option value="batch">One Batch</option>
              <option value="student">One Student</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Audience Target
            </label>
            <input
              type="text"
              value={audienceLabel}
              onChange={(e) => setAudienceLabel(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink">
            Notice Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Sunday Doubt Clinic Rescheduled"
            className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink">
            Message *
          </label>
          <textarea
            required
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write a clear message for students..."
            className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={sendEmail}
              onChange={(e) => setSendEmail(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand"
            />
            Also send by email
          </label>

          <div className="flex items-center gap-3">
            {sentToast && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Notice sent!
              </span>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              <Send className="h-4 w-4" />
              Send Notice Now
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Sent History ({notifications.length})
        </h3>
        {notifications.map((n) => (
          <div
            key={n.id}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="brand">{n.type.replace("_", " ")}</Badge>
                <span className="text-xs text-ink-muted">
                  To: {n.audienceLabel}
                </span>
                {n.emailSent && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700">
                    <Mail className="h-3 w-3" />
                    Emailed
                  </span>
                )}
              </div>
              <span className="text-xs text-ink-muted tabular-nums">
                {formatISTDateTime(n.sendAt)}
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold text-ink">{n.title}</p>
            <p className="mt-1 text-sm text-ink-muted">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
