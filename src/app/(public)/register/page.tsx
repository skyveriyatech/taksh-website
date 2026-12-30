"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  AlertCircle,
  Loader2,
  MailCheck,
  ShieldAlert,
} from "lucide-react";
import { takshApi } from "@/lib/api";
import { calculateAge } from "@/lib/format";

export default function RegisterPage() {
  const [step, setStep] = useState<"form" | "sent">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianContact, setGuardianContact] = useState("");
  const [guardianConsent, setGuardianConsent] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const age = calculateAge(dateOfBirth);
  const isMinor = age !== null && age < 18;

  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!privacyAccepted) return;
    if (isMinor && (!guardianName.trim() || !guardianContact.trim() || !guardianConsent)) {
      return;
    }

    setLoading(true);
    try {
      await takshApi.register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        password,
      });
      setStep("sent");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-lg flex-col justify-center px-4 py-12 sm:px-6">
      <div className="rounded-lg border border-border bg-white p-6 shadow-sm sm:p-8">
        {step === "form" ? (
          <>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Student Self-Registration
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
                Create your TAKSH account
              </h1>
              <p className="mt-1.5 text-sm text-ink-muted">
                Register to enrol in programmes, access lessons, and submit
                assignments.
              </p>
            </div>

            {error && (
              <div className="mt-5 flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleDetailsSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Sharma"
                  className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.in"
                    className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 8 characters"
                    className="mt-1.5 w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>
              </div>

              {/* Under-18 Guardian Consent Step per India DPDP Act */}
              {isMinor && (
                <div className="space-y-3 rounded-lg border border-border bg-brand-soft p-4">
                  <div className="flex items-start gap-2 text-xs font-semibold text-ink">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                    <span>
                      Parent / Guardian consent required (Age {age})
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-ink">
                    In line with India’s data protection rules for learners under
                    18, please provide verifiable guardian contact details.
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      placeholder="Guardian full name"
                      className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={guardianContact}
                      onChange={(e) => setGuardianContact(e.target.value)}
                      placeholder="Guardian phone/email"
                      className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"
                    />
                  </div>
                  <label className="flex items-start gap-2 text-xs text-ink">
                    <input
                      type="checkbox"
                      required
                      checked={guardianConsent}
                      onChange={(e) => setGuardianConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-border text-brand"
                    />
                    <span>
                      I confirm my parent/guardian has reviewed and consented to
                      this account creation.
                    </span>
                  </label>
                </div>
              )}

              <label className="flex items-start gap-2.5 text-xs text-ink-muted">
                <input
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border text-brand"
                />
                <span>
                  I accept the{" "}
                  <Link href="/policies?tab=privacy" className="font-semibold text-ink underline">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/policies?tab=terms" className="font-semibold text-ink underline">
                    Terms of Use
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-brand-hover disabled:opacity-60 transition-colors"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-ink-muted">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-ink hover:underline">
                Log in
              </Link>
            </p>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-brand-soft text-ink">
              <MailCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
              Check your email
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              We created your account and sent a verification link to{" "}
              <strong className="text-ink">{email}</strong>. Click the link to
              verify your email address, then log in below.
            </p>

            <Link
              href="/login"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover transition-colors"
            >
              Go to Log in
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
