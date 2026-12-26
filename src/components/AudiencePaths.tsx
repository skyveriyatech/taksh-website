"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { AUDIENCES } from "@/lib/site";
import { useTaksh } from "@/lib/store";
import { cn } from "@/lib/format";

/** Visitors pick who they are and see why TAKSH is relevant to them. */
export function AudiencePaths() {
  const { courses } = useTaksh();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="h-section text-brand lg:sticky lg:top-32">
            Where are you coming from?
          </h2>
        </div>
        <ul className="border-t border-brand lg:col-span-8">
          {AUDIENCES.map((a, i) => {
            const isOpen = open === i;
            const course = courses.find(
              (c) => c.slug === a.programme && c.status === "published"
            );
            return (
              <li key={a.name} className="border-b border-brand">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`path-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[1.75rem] leading-tight text-brand sm:py-6 sm:text-4xl"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      {a.name}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        "h-6 w-6 shrink-0 transition-transform duration-300",
                        isOpen && "rotate-45"
                      )}
                    />
                  </button>
                </h3>
                <div id={`path-${i}`} className="accordion-panel" data-open={isOpen} inert={!isOpen}>
                  <div className="accordion-inner">
                    <p className="max-w-xl text-lg leading-relaxed text-ink-muted">{a.body}</p>
                    <Link
                      href={course ? `/courses/${course.slug}` : "/courses"}
                      className="mb-8 mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline underline-offset-4"
                    >
                      {course ? course.title : "View programmes"}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
