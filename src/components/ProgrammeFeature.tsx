import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Course } from "@/lib/types";
import { cn } from "@/lib/format";

/** Full-width programme row: photograph on one side, details on the other. */
export function ProgrammeFeature({
  course,
  flip = false,
}: {
  course: Course;
  flip?: boolean;
}) {
  return (
    <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
      <Link
        href={`/courses/${course.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          "block aspect-[3/2] overflow-hidden lg:col-span-7",
          flip ? "slant-r lg:order-2" : "slant-l"
        )}
      >
        {course.image && (
          <img
            src={course.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
      </Link>
      <div className="lg:col-span-5">
        <p className="font-medium text-accent">
          {course.featured ? "Flagship certificate programme" : "Certificate programme"}
        </p>
        <h3 className="mt-3 font-display text-3xl text-brand sm:text-[2.6rem]">
          <Link href={`/courses/${course.slug}`}>{course.title}</Link>
        </h3>
        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          {course.subtitle}
        </p>
        <p className="mt-3 text-ink-muted">
          Certificate awarded upon successful completion.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/courses/${course.slug}`} className="btn btn-green">
            Programme details
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/contact?programme=${course.slug}`}
            className="btn btn-line"
          >
            Enquire now
          </Link>
        </div>
      </div>
    </article>
  );
}
