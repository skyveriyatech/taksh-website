"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, AlertCircle, Loader2 } from "lucide-react";
import { takshApi } from "@/lib/api";
import { useTaksh } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { setDemoRole } = useTaksh();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await takshApi.login({
        email: email.trim(),
        password,
      });
      setDemoRole(res.user.role);
      router.push(res.user.role === "admin" ? "/admin" : "/student");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not log in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-md flex-col justify-center px-4 py-14 sm:px-6">
      <div className="rounded-lg border border-border bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Welcome Back
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Log in to TAKSH
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Access your programmes, assignments, and certificates.
          </p>
        </div>

        {error && (
          <div className="mt-5 flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-ink">
              Email Address
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.in"
              className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-ink">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-ink hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-brand-hover disabled:opacity-60 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Logging in...
              </>
            ) : (
              <>
                Log in
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-ink-muted">
          New to TAKSH?{" "}
          <Link href="/register" className="font-semibold text-ink hover:underline">
            Create a student account
          </Link>
        </p>
      </div>
    </div>
  );
}
