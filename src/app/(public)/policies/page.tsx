"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTaksh } from "@/lib/store";
import { cn } from "@/lib/format";

type Tab = "privacy" | "terms" | "refund";

function PoliciesContent() {
  const params = useSearchParams();
  const initialTab = (params.get("tab") as Tab) || "privacy";
  const [tab, setTab] = useState<Tab>(
    ["privacy", "terms", "refund"].includes(initialTab) ? initialTab : "privacy"
  );
  const { siteContent } = useTaksh();

  const contentMap: Record<Tab, { title: string; body: string }> = {
    privacy: { title: "Privacy Policy", body: siteContent.privacyPolicy },
    terms: { title: "Terms of Use", body: siteContent.termsPolicy },
    refund: { title: "Refund Policy", body: siteContent.refundPolicy },
  };

  const active = contentMap[tab];

  return (
    <div className="bg-cream pb-20">
      <div className="border-b border-border bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
            Policies & Legal
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Platform Policies
          </h1>

          <div className="mt-6 flex flex-wrap gap-2">
            {(
              [
                { id: "privacy", label: "Privacy Policy" },
                { id: "terms", label: "Terms of Use" },
                { id: "refund", label: "Refund Policy" },
              ] as { id: Tab; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
                  tab === item.id
                    ? "bg-brand text-white"
                    : "border border-border bg-cream text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <article className="rounded-2xl border border-border bg-white p-6 sm:p-10">
          <h2 className="font-display text-2xl font-semibold text-ink">
            {active.title}
          </h2>
          <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {active.body}
          </div>
        </article>
      </div>
    </div>
  );
}

export default function PoliciesPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-ink-muted">Loading policies...</div>}>
      <PoliciesContent />
    </Suspense>
  );
}
