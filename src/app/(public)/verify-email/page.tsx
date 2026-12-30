"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { takshApi } from "@/lib/api";

function VerifyEmailContent() {
  const params = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("Verifying your email address...");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Verification link is missing a token.");
      return;
    }
    takshApi
      .verifyEmail(token)
      .then((res) => {
        setStatus("success");
        setMessage(res.message || "Your email has been verified.");
      })
      .catch((err) => {
        setStatus("error");
        setMessage(err instanceof Error ? err.message : "Verification failed.");
      });
  }, [token]);

  return (
    <div className="mx-auto max-w-md border border-border bg-white p-8 text-center">
      {status === "loading" && (
        <Loader2 className="mx-auto h-10 w-10 animate-spin text-ink-muted" />
      )}
      {status === "success" && (
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
      )}
      {status === "error" && (
        <AlertCircle className="mx-auto h-10 w-10 text-rose-700" />
      )}
      <h1 className="mt-5 font-display text-3xl text-ink">
        {status === "loading"
          ? "Verifying email"
          : status === "success"
            ? "Email verified"
            : "Verification failed"}
      </h1>
      <p className="mt-3 text-ink-muted">{message}</p>
      <Link href="/login" className="btn btn-green mt-8 w-full">
        Continue to Log in
      </Link>
    </div>
  );
}

export default function VerifyEmailPage() {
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
          <VerifyEmailContent />
        </Suspense>
      </div>
    </section>
  );
}
