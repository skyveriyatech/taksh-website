import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Course } from "@/lib/types";

/** Programmes side by side; titles, text and buttons share the same rows. */
export function ProgrammeGrid({ courses }: { courses: Course[] }) {
  return (
    <div className="grid gap-x-12 gap-y-20 md:grid-cols-2 lg:gap-x-16">
      {courses.map((course) => (
        <article
          key={course.id}
          className="group grid content-start md:row-span-5 md:grid-rows-subgrid md:gap-y-0"
        >
          <Link
            href={`/courses/${course.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="block aspect-[4/3] overflow-hidden"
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
          <p className="mt-8 text-ink-muted">
            {course.featured ? "Flagship certificate programme" : "Certificate programme"}
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.75rem,2.5vw,2.25rem)] !leading-[1.2] text-brand">
            <Link href={`/courses/${course.slug}`}>{course.title}</Link>
          </h3>
          <p className="mt-4 max-w-[34rem] text-lg leading-[1.7] text-ink-muted">
            {course.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-start gap-4">
            <Link href={`/courses/${course.slug}`} className="btn btn-green">
              Programme details
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={`/contact?programme=${course.slug}`} className="btn btn-line">
              Enquire now
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
