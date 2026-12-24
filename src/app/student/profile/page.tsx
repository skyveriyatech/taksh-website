"use client";

import React, { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { useTaksh } from "@/lib/store";

export default function StudentProfilePage() {
  const { currentUser, updateProfile } = useTaksh();
  const [name, setName] = useState(currentUser?.name || "Rohan Sharma");
  const [phone, setPhone] = useState(currentUser?.phone || "+91 98765 21043");
  const [city, setCity] = useState(currentUser?.city || "Pune");
  const [prefs, setPrefs] = useState(
    currentUser?.notificationPrefs || {
      classReminders: true,
      testReminders: true,
      resultAlerts: true,
      generalNotices: true,
      emailEnabled: true,
    }
  );
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, city, notificationPrefs: prefs });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">
          Profile & Preferences
        </h2>
        <p className="text-sm text-ink-muted">
          Manage your contact details and notification preferences.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-2xl border border-border bg-white p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-ink">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-ink">
              Email (Verified)
            </label>
            <input
              type="email"
              disabled
              value={currentUser?.email || "rohan.sharma@example.in"}
              className="mt-1.5 w-full rounded-xl border border-border bg-slate-100 px-3.5 py-2.5 text-sm text-ink-muted"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">City</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <h3 className="text-sm font-semibold text-ink">
            Notification Choices
          </h3>
          <div className="mt-3 space-y-2.5">
            {(
              [
                ["classReminders", "Class scheduled, changed & 24h/15m reminders"],
                ["testReminders", "Test published & 24h/1h reminders"],
                ["resultAlerts", "Result published alerts"],
                ["generalNotices", "General notices from admin"],
                ["emailEnabled", "Receive email copies of notices"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center justify-between rounded-xl border border-border bg-cream px-4 py-3 text-sm text-ink"
              >
                <span>{label}</span>
                <input
                  type="checkbox"
                  checked={prefs[key]}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, [key]: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-slate-300 text-brand"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Profile updated
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
