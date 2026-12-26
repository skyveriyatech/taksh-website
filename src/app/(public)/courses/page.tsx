"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { ProgrammeFeature } from "@/components/ProgrammeFeature";
import { EnquireBand } from "@/components/EnquireBand";

// Search and filtering only earn their place once the catalogue grows.
const FILTER_THRESHOLD = 4;

export default function CoursesPage() {
  const { courses } = useTaksh();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const published = useMemo(
    () => courses.filter((c) => c.status === "published"),
    [courses]
  );
  const categories = ["All", ...new Set(published.map((c) => c.category))];
  const q = query.trim().toLowerCase();
  const filtered = published.filter(
    (c) =>
      (category === "All" || c.category === category) &&
      `${c.title} ${c.subtitle} ${c.category} ${c.description}`
        .toLowerCase()
        .includes(q)
  );

  return (
    <>
      <PageHero
        title="Programmes"
        intro="Certificate programmes that bring scholarship, practice, and industry into meaningful conversation."
      />

      <section className="py-16 lg:py-24">
        <div className="wrap">
          {published.length >= FILTER_THRESHOLD && (
            <div className="mb-14 grid gap-4 md:grid-cols-3">
              <label className="relative md:col-span-2">
                <span className="sr-only">Search programmes</span>
                <Search className="pointer-events-none absolute left-4 top-[1.65rem] h-4 w-4 text-ink-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search programmes"
                  className="field !pl-11"
                />
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by category"
                className="field"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === "All" ? "All categories" : c}
                  </option>
                ))}
              </select>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="border border-border p-12 text-center">
              <p className="text-lg text-ink">No programmes match your search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="btn btn-line mt-6"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="space-y-20 lg:space-y-28">
              {filtered.map((course, i) => (
                <ProgrammeFeature key={course.id} course={course} flip={i % 2 === 1} />
              ))}
            </div>
          )}
        </div>
      </section>

      <EnquireBand />
    </>
  );
}
