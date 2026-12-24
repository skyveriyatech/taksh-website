"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, GraduationCap, ArrowRight, KeyRound } from "lucide-react";
import { useTaksh } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { setDemoRole } = useTaksh();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [requires2FA, setRequires2FA] = useState(false);
  const [otp, setOtp] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isAdminEmail =
      email.toLowerCase().includes("admin") ||
      email.toLowerCase().includes("supriya") ||
      email.toLowerCase().includes("director");

    if (isAdminEmail && !requires2FA) {
      setRequires2FA(true);
      return;
    }

    if (isAdminEmail) {
      setDemoRole("admin");
      router.push("/admin");
    } else {
      setDemoRole("student");
      router.push("/student");
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-md flex-col justify-center px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
            Welcome Back
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            {requires2FA ? "Admin verification" : "Log in to TAKSH"}
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            {requires2FA
              ? "Enter the 6-digit email or authenticator code for your admin account."
              : "Access your live classes, tests, and results."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {!requires2FA ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.in"
                  className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-ink">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-brand hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
            </>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-ink">
                Two-Factor Code (Demo: any 6 digits)
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full rounded-xl border border-border bg-cream py-2.5 pl-10 pr-4 text-center text-base font-semibold tracking-[0.35em] text-ink tabular-nums focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-brand-hover transition-colors"
          >
            {requires2FA ? "Verify & Open Admin Dashboard" : "Log in"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Quick Demo Access */}
        <div className="mt-6 border-t border-border pt-5">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Instant Frontend Preview
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setDemoRole("student");
                router.push("/student");
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-cream px-3 py-2.5 text-xs font-semibold text-ink hover:border-brand hover:bg-brand-soft transition-colors"
            >
              <GraduationCap className="h-4 w-4 text-brand" />
              Student View
            </button>
            <button
              type="button"
              onClick={() => {
                setDemoRole("admin");
                router.push("/admin");
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-cream px-3 py-2.5 text-xs font-semibold text-ink hover:border-brand hover:bg-brand-soft transition-colors"
            >
              <ShieldCheck className="h-4 w-4 text-amber-600" />
              Admin View
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-ink-muted">
          New to TAKSH?{" "}
          <Link href="/register" className="font-semibold text-brand hover:underline">
            Create a student account
          </Link>
        </p>
      </div>
    </div>
  );
}
