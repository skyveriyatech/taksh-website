import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Users, Video, BookOpen } from "lucide-react";
import { Course } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { Badge } from "./ui/Badge";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md"
    >
      {/* Visual header band */}
      <div
        className="relative flex h-36 flex-col justify-between p-5 text-white"
        style={{
          background: `linear-gradient(135deg, ${course.accentColor} 0%, #0f1e38 100%)`,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-xs">
            {course.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-xs">
            {course.mode === "Live" ? (
              <Video className="h-3 w-3 text-amber-300" />
            ) : (
              <BookOpen className="h-3 w-3 text-amber-300" />
            )}
            {course.mode}
          </span>
        </div>
        <div>
          <p className="text-xs font-medium text-white/75">{course.level}</p>
          <h3 className="mt-0.5 font-display text-xl font-semibold leading-snug line-clamp-2">
            {course.title}
          </h3>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-ink-muted line-clamp-2">
          {course.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-brand" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-brand" />
            {course.studentsCount} learners
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-border/80 pt-4 mt-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Course Fee
            </p>
            <p className="text-base font-bold text-ink tabular-nums">
              {formatINR(course.fee)}
            </p>
          </div>
          {course.fee === 0 ? (
            <Badge variant="success">Free Track</Badge>
          ) : (
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand transition-transform group-hover:translate-x-0.5">
              View Details
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
