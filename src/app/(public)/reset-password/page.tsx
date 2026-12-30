"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { takshApi } from "@/lib/api";

function ResetPasswordContent() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!token) {
      setError("Password reset link is missing a valid token.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await takshApi.resetPassword({ token, password });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to reset password.");
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="mx-auto max-w-md border border-border bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
        <h1 className="mt-5 font-display text-3xl text-ink">Password updated</h1>
        <p className="mt-3 text-ink-muted">
          You can now sign in with your new password.
        </p>
        <Link href="/login" className="btn btn-green mt-8 w-full">
          Go to Log in
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-md border border-border bg-white p-8"
    >
      <h1 className="font-display text-3xl text-ink">Set a new password</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Choose a strong password with at least 8 characters.
      </p>

      {error && (
        <div className="mt-5 flex items-start gap-2 border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="new-password" className="block text-sm font-medium text-ink">
            New password
          </label>
          <input
            id="new-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="confirm-password" className="block text-sm font-medium text-ink">
            Confirm new password
          </label>
          <input
            id="confirm-password"
            type="password"
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="field"
          />
        </div>
      </div>

      <button type="submit" disabled={busy} className="btn btn-green mt-8 w-full">
        {busy ? "Updating..." : "Update password"}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <section className="section">
      <div className="wrap">
        <Suspense
          fallback={
            <div className="mx-auto max-w-md border border-border bg-white p-8 text-center text-ink-muted">
              Loading...
            </div>
          }
        >
          <ResetPasswordContent />
        </Suspense>
      </div>
    </section>
  );
}
