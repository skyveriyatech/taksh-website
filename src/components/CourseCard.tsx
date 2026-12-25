import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Course } from "@/lib/types";
import { formatINR } from "@/lib/format";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function CourseCard({
  course,
  index,
}: {
  course: Course;
  index?: number;
}) {
  const num = typeof index === "number" ? ROMAN[index] || String(index + 1) : null;

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col justify-between border border-border bg-white p-7 transition-all duration-300 hover:border-ink hover:bg-cream"
    >
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          <span className="font-medium text-accent">{course.category}</span>
          {num ? (
            <span className="font-display italic text-sm normal-case tracking-normal text-ink/70">
              No. {num}
            </span>
          ) : (
            <span>{course.mode}</span>
          )}
        </div>

        <h3 className="mt-6 font-display text-[26px] font-normal leading-[1.18] text-ink group-hover:text-accent transition-colors">
          {course.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted line-clamp-3">
          {course.subtitle}
        </p>
      </div>

      <div className="mt-8 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          <span>{course.duration}</span>
          <span>{course.level}</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl text-ink tabular-nums">
            {formatINR(course.fee)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium tracking-wide text-ink group-hover:text-accent transition-colors">
            Inspect syllabus
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
