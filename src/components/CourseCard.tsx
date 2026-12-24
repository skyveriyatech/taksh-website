import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Course } from "@/lib/types";
import { formatINR } from "@/lib/format";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col border border-border bg-white rounded-lg overflow-hidden transition-colors hover:border-brand/50"
    >
      <div
        className="h-1 w-full"
        style={{ backgroundColor: course.accentColor }}
      />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="font-semibold uppercase tracking-[0.08em] text-brand">
            {course.category}
          </span>
          <span>
            {course.mode} · {course.level}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-ink group-hover:text-brand transition-colors">
          {course.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted line-clamp-2">
          {course.subtitle}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 border-y border-border/80 py-3 text-xs">
          <div>
            <p className="text-ink-muted">Duration</p>
            <p className="mt-0.5 font-medium text-ink">{course.duration}</p>
          </div>
          <div>
            <p className="text-ink-muted">Faculty</p>
            <p className="mt-0.5 font-medium text-ink truncate">{course.teacher}</p>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-base font-bold text-ink tabular-nums">
            {formatINR(course.fee)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand group-hover:underline">
            View syllabus
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
