"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-md flex-col justify-center px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
        {sent ? (
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
              Reset link sent
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              If an account exists for <strong>{email}</strong>, we have emailed
              instructions to reset your password.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white"
            >
              Back to Log in
            </Link>
          </div>
        ) : (
          <>
            <h1 className="font-display text-2xl font-semibold text-ink">
              Reset your password
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">
              Enter your registered email address and we’ll send a reset code.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.in"
                  className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Send Reset Instructions
              </button>
            </form>
            <Link
              href="/login"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Log in
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
