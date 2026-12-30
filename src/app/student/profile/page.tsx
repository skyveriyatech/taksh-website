"use client";

import React, { useEffect, useState } from "react";
import { Award, CheckCircle2, FileDown, AlertCircle, Loader2 } from "lucide-react";
import {
  takshApi,
  ApiUser,
  ApiEnrolment,
  formatPaiseINR,
  formatIST,
} from "@/lib/api";

export default function StudentCertificateProfilePage() {
  const [user, setUser] = useState<ApiUser | null>(null);
  const [enrolments, setEnrolments] = useState<ApiEnrolment[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([takshApi.me(), takshApi.myEnrolments()])
      .then(([meRes, enrRes]) => {
        setUser(meRes.user);
        setName(meRes.user.name);
        setPhone(meRes.user.phone || "");
        setEnrolments(enrRes.enrolments);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Could not load profile.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      const res = await takshApi.updateMe({ name: name.trim(), phone: phone.trim() || null });
      setUser(res.user);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  const downloadCert = async (enrolmentId: string) => {
    setError("");
    try {
      const res = await takshApi.getCertificate(enrolmentId);
      if (res.certificate.downloadUrl) {
        window.open(res.certificate.downloadUrl, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Certificate unavailable.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading profile...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-ink">Certificate & Profile</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Download your issued certificates, view payment receipts, and update your name and phone number.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="rounded-lg border border-border bg-white p-6">
        <h3 className="font-display text-xl text-ink">My Certificates</h3>
        {enrolments.filter((e) => e.certificate).length === 0 ? (
          <p className="mt-3 text-sm text-ink-muted">
            Certificates appear here once your final assignment is approved.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {enrolments
              .filter((e) => e.certificate)
              .map((e) => (
                <li
                  key={e.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-border bg-cream p-4"
                >
                  <div className="flex items-start gap-3">
                    <Award className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
                    <div>
                      <p className="font-medium text-ink">{e.programme.title}</p>
                      <p className="text-xs text-ink-muted">
                        Certificate No: {e.certificate!.certificateNumber} · Issued{" "}
                        {formatIST(e.certificate!.issuedAt)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadCert(e.id)}
                    className="btn btn-green"
                  >
                    <FileDown className="h-4 w-4" />
                    Download certificate
                  </button>
                </li>
              ))}
          </ul>
        )}
      </div>

      <div className="rounded-lg border border-border bg-white p-6">
        <h3 className="font-display text-xl text-ink">Payment Receipts</h3>
        {enrolments.every((e) => e.payments.length === 0) ? (
          <p className="mt-3 text-sm text-ink-muted">No payments recorded yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-xs uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="py-2 pr-4">Programme</th>
                  <th className="py-2 pr-4">Order ID</th>
                  <th className="py-2 pr-4">Amount</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Paid At (IST)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enrolments.flatMap((e) =>
                  e.payments.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 pr-4 text-ink">{e.programme.title}</td>
                      <td className="py-3 pr-4 font-mono text-xs text-ink-muted">
                        {p.gatewayOrderId}
                      </td>
                      <td className="py-3 pr-4 tabular-nums text-ink">
                        {formatPaiseINR(p.amount)}
                      </td>
                      <td className="py-3 pr-4 capitalize text-ink">{p.status}</td>
                      <td className="py-3 text-ink-muted">
                        {p.paidAt ? formatIST(p.paidAt) : "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-lg border border-border bg-white p-6"
      >
        <h3 className="font-display text-xl text-ink">Profile Details</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-name" className="block text-sm font-medium text-ink">
              Full name
            </label>
            <input
              id="prof-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="prof-phone" className="block text-sm font-medium text-ink">
              Phone number
            </label>
            <input
              id="prof-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-ink">Email</label>
            <input
              type="email"
              disabled
              value={user?.email || ""}
              className="field bg-cream text-ink-muted"
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button type="submit" disabled={saving} className="btn btn-green">
            {saving ? "Saving..." : "Save changes"}
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
