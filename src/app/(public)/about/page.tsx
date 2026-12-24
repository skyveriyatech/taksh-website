"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Video, ClipboardCheck, Smartphone, ArrowRight } from "lucide-react";
import { useTaksh } from "@/lib/store";

export default function AboutPage() {
  const { siteContent } = useTaksh();

  return (
    <div className="bg-cream pb-20">
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            About TAKSH
          </p>
          <h1 className="mt-3 font-display text-4xl font-normal leading-[1.16] text-ink sm:text-[3.1rem]">
            Built for focused learners who value{" "}
            <span className="text-highlight">clarity</span> over clutter.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            {siteContent.aboutBody}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {[
            {
              icon: Video,
              title: "Live Zoom Teaching",
              body: "Admins schedule classes directly from the dashboard. Zoom meeting links are generated automatically and shared only with enrolled students.",
            },
            {
              icon: ClipboardCheck,
              title: "Reliable Online Assessments",
              body: "Supports single choice, multiple choice, true/false, numeric, and written answers with auto-save, server-controlled timers, and manual review.",
            },
            {
              icon: Smartphone,
              title: "Built Mobile-First",
              body: "Many students attend classes and write tests from a phone. Every screen is tuned for small displays, readable typography, and touch targets.",
            },
            {
              icon: ShieldCheck,
              title: "Safe & Transparent",
              body: "Role-based access protects student and admin screens, includes guardian consent for under-18 learners, and keeps an audit log of admin edits.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-lg border border-border bg-white p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-ink">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-lg border border-border bg-white p-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-2xl font-semibold text-ink">
              Want to learn more about upcoming batches?
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Reach our team directly or browse published programs.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              View Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-ink hover:bg-slate-50"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
