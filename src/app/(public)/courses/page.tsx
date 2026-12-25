"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { CourseCard } from "@/components/CourseCard";
import { CourseLevel, CourseMode } from "@/lib/types";

export default function CoursesPage() {
  const { courses } = useTaksh();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [level, setLevel] = useState<CourseLevel | "All">("All");
  const [mode, setMode] = useState<CourseMode | "All">("All");

  const published = useMemo(
    () => courses.filter((c) => c.status === "published"),
    [courses]
  );

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(published.map((c) => c.category)))],
    [published]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter((c) => {
      if (category !== "All" && c.category !== category) return false;
      if (level !== "All" && c.level !== level) return false;
      if (mode !== "All" && c.mode !== mode) return false;
      if (
        q &&
        !`${c.title} ${c.subtitle} ${c.category} ${c.description}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [published, query, category, level, mode]);

  const hasFilters =
    query.trim() !== "" || category !== "All" || level !== "All" || mode !== "All";

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setLevel("All");
    setMode("All");
  };

  return (
    <div className="bg-cream pb-20">
      <div className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Course Catalog
          </p>
          <h1 className="mt-2 font-display text-3xl font-normal leading-[1.18] text-ink sm:text-[2.75rem]">
            Explore <span className="text-highlight">TAKSH</span> courses
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
            Filter by category, level, or learning mode to find the live, hybrid,
            or recorded batch that fits your goals.
          </p>

          {/* Search & Filters */}
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses, topics, or subjects..."
                className="w-full rounded-md border border-border bg-cream py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by category"
                className="w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    Category: {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as CourseLevel | "All")}
                aria-label="Filter by level"
                className="w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
              >
                <option value="All">Level: All</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as CourseMode | "All")}
                aria-label="Filter by mode"
                className="w-full rounded-md border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
              >
                <option value="All">Mode: All</option>
                <option value="Live">Live</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Recorded">Recorded</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Showing <strong className="text-ink">{filtered.length}</strong> of{" "}
              {published.length} published courses
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-white p-12 text-center">
            <p className="text-base font-semibold text-ink">
              No courses match your filters
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Try broadening your search or clearing the active filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course, idx) => (
              <CourseCard key={course.id} course={course} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
