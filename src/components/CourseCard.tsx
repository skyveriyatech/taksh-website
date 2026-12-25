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
      className="group flex flex-col justify-between overflow-hidden border border-border bg-white transition-all duration-300 hover:border-ink"
    >
      <div>
        {course.image && (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream border-b border-border">
            <img
              src={course.image}
              alt={course.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>
        )}

        <div className="p-6 pb-0">
          <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            <span className="font-medium text-accent">{course.category}</span>
            {num ? (
              <span className="font-display italic text-sm normal-case tracking-normal text-ink/70">
                No. {num}
              </span>
            ) : (
              <span>{course.mode}</span>
            )}
          </div>

          <h3 className="mt-5 font-display text-[24px] font-normal leading-[1.2] text-ink group-hover:text-accent transition-colors">
            {course.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted line-clamp-2">
            {course.subtitle}
          </p>
        </div>
      </div>

      <div className="p-6 pt-6">
        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            <span>{course.duration}</span>
            <span>{course.level}</span>
          </div>

          <div className="mt-3.5 flex items-center justify-between">
            <span className="font-display text-xl text-ink tabular-nums">
              {formatINR(course.fee)}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium tracking-wide text-ink group-hover:text-accent transition-colors">
              Inspect syllabus
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
