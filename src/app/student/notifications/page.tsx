"use client";

import React from "react";
import { Bell, CheckCheck, Mail } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";
import { formatISTDateTime } from "@/lib/format";

export default function StudentNotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } =
    useTaksh();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Notifications
          </h2>
          <p className="text-sm text-ink-muted">
            Class reminders, test alerts, result notices, and general updates.
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-4 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
          >
            <CheckCheck className="h-4 w-4 text-brand" />
            Mark all as read ({unreadCount})
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => !n.read && markNotificationRead(n.id)}
            className={`cursor-pointer rounded-2xl border p-5 transition-colors ${
              n.read
                ? "border-border bg-white"
                : "border-brand/30 bg-brand-soft/40 hover:bg-brand-soft/60"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Bell
                  className={`h-4 w-4 ${
                    n.read ? "text-ink-muted" : "text-brand"
                  }`}
                />
                <Badge variant={n.read ? "neutral" : "brand"}>
                  {n.type.replace("_", " ")}
                </Badge>
                {n.emailSent && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                    <Mail className="h-3 w-3" />
                    Also emailed
                  </span>
                )}
              </div>
              <span className="text-xs text-ink-muted tabular-nums">
                {formatISTDateTime(n.sendAt)}
              </span>
            </div>
            <h3 className="mt-2.5 text-sm font-semibold text-ink">{n.title}</h3>
            <p className="mt-1 text-sm text-ink-muted">{n.body}</p>
            <p className="mt-2 text-[11px] text-ink-muted/80">
              From: {n.senderName} · Audience: {n.audienceLabel}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
