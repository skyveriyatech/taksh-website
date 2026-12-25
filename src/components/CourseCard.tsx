import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Course } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { LazyImage } from "./ui/LazyImage";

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
      className="group flex flex-col justify-between bg-white border border-border overflow-hidden transition-colors duration-300 hover:border-ink"
    >
      <div>
        {course.image && (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
            <LazyImage
              src={course.image}
              alt={course.title}
              className="group-hover:scale-[1.045]"
            />
          </div>
        )}

        <div className="p-5 pb-4">
          <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted">
            <span className="text-accent">{course.category}</span>
            <span>{num ? `No. ${num}` : course.mode}</span>
          </div>

          <h3 className="mt-2.5 font-display text-[22px] font-normal leading-[1.2] text-ink group-hover:text-accent transition-colors">
            {course.title}
          </h3>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border px-5 py-3.5 text-xs">
        <span className="text-ink-muted">
          {course.duration} · {course.mode}
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-ink tabular-nums group-hover:text-accent">
          {formatINR(course.fee)}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
