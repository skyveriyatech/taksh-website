"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, MailCheck, ShieldAlert } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { calculateAge } from "@/lib/format";

export default function RegisterPage() {
  const router = useRouter();
  const { registerStudent } = useTaksh();

  const [step, setStep] = useState<"form" | "verify">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianContact, setGuardianContact] = useState("");
  const [guardianConsent, setGuardianConsent] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [otp, setOtp] = useState("");

  const age = calculateAge(dateOfBirth);
  const isMinor = age !== null && age < 18;

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyAccepted) return;
    if (isMinor && (!guardianName.trim() || !guardianContact.trim() || !guardianConsent)) {
      return;
    }
    setStep("verify");
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerStudent({
      name,
      email,
      phone,
      dateOfBirth: dateOfBirth || undefined,
      guardianName: isMinor ? guardianName : undefined,
      guardianContact: isMinor ? guardianContact : undefined,
      guardianConsentGiven: isMinor ? guardianConsent : undefined,
    });
    router.push("/student");
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-lg flex-col justify-center px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
        {step === "form" ? (
          <>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                Student Self-Registration
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
                Create your TAKSH account
              </h1>
              <p className="mt-1.5 text-sm text-ink-muted">
                Verify your email to browse batches, attend live classes, and
                attempt tests.
              </p>
            </div>

            <form onSubmit={handleDetailsSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Sharma"
                  className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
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
                    className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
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
                    className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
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
                    className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>
              </div>

              {/* Under-18 Guardian Consent Step per India DPDP Act */}
              {isMinor && (
                <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                  <div className="flex items-start gap-2 text-xs font-semibold text-amber-900">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>
                      Parent / Guardian consent required (Age {age})
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-amber-800">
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
                      className="w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm text-ink focus:border-amber-500 focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={guardianContact}
                      onChange={(e) => setGuardianContact(e.target.value)}
                      placeholder="Guardian phone/email"
                      className="w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm text-ink focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <label className="flex items-start gap-2 text-xs text-amber-900">
                    <input
                      type="checkbox"
                      required
                      checked={guardianConsent}
                      onChange={(e) => setGuardianConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-amber-400 text-brand"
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
                  <Link href="/policies?tab=privacy" className="font-semibold text-brand underline">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/policies?tab=terms" className="font-semibold text-brand underline">
                    Terms of Use
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-brand-hover transition-colors"
              >
                Continue to Email Verification
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-ink-muted">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-brand hover:underline">
                Log in
              </Link>
            </p>
          </>
        ) : (
          <form onSubmit={handleVerifySubmit} className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
              <MailCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
              Verify your email
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              We sent a 6-digit verification code to{" "}
              <strong className="text-ink">{email}</strong>.
            </p>
            <p className="mt-1 text-xs text-amber-700">
              (Demo preview: enter any 6 digits to activate your account.)
            </p>

            <input
              type="text"
              required
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="000000"
              className="mt-6 w-full rounded-xl border border-border bg-cream py-3 text-center text-xl font-bold tracking-[0.4em] text-ink tabular-nums focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
            />

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover transition-colors"
            >
              <CheckCircle2 className="h-4 w-4" />
              Verify & Open Dashboard
            </button>

            <button
              type="button"
              onClick={() => setStep("form")}
              className="mt-4 text-xs font-medium text-ink-muted hover:text-ink"
            >
              ← Edit registration details
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
