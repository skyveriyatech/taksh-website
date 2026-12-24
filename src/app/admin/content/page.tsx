"use client";

import React, { useState } from "react";
import { Save, CheckCircle2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useTaksh } from "@/lib/store";

export default function AdminContentPage() {
  const { siteContent, updateSiteContent } = useTaksh();
  const [form, setForm] = useState(siteContent);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteContent(form);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Website Content (CMS)
          </h2>
          <p className="text-sm text-ink-muted">
            Edit homepage banners, about copy, contact details, and policies —
            updates reflect live across the public website without a developer.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-border bg-white px-4 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Preview Site
        </Link>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-2xl border border-border bg-white p-6"
      >
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-700">
            Homepage & Hero
          </h3>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Top Announcement Bar
            </label>
            <input
              type="text"
              value={form.announcementBar}
              onChange={(e) =>
                setForm((p) => ({ ...p, announcementBar: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Hero Headline
            </label>
            <input
              type="text"
              value={form.heroTitle}
              onChange={(e) =>
                setForm((p) => ({ ...p, heroTitle: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Hero Subtitle
            </label>
            <textarea
              rows={3}
              value={form.heroSubtitle}
              onChange={(e) =>
                setForm((p) => ({ ...p, heroSubtitle: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-700">
            Contact Details
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink">
                Contact Email
              </label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={(e) =>
                  setForm((p) => ({ ...p, contactEmail: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">
                Phone Number
              </label>
              <input
                type="text"
                value={form.contactPhone}
                onChange={(e) =>
                  setForm((p) => ({ ...p, contactPhone: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Office Address
            </label>
            <input
              type="text"
              value={form.officeAddress}
              onChange={(e) =>
                setForm((p) => ({ ...p, officeAddress: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-700">
            Policies
          </h3>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Privacy Policy
            </label>
            <textarea
              rows={4}
              value={form.privacyPolicy}
              onChange={(e) =>
                setForm((p) => ({ ...p, privacyPolicy: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink">
              Refund Policy
            </label>
            <textarea
              rows={4}
              value={form.refundPolicy}
              onChange={(e) =>
                setForm((p) => ({ ...p, refundPolicy: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            <Save className="h-4 w-4" />
            Save & Publish Content
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Changes published live!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
