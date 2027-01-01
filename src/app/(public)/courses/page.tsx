"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Loader2, Search } from "lucide-react";
import { useTaksh } from "@/lib/store";
import { takshApi, ApiProgramme } from "@/lib/api";
import { PageHero } from "@/components/PageHero";
import { ProgrammeGrid } from "@/components/ProgrammeGrid";
import { EnquireBand } from "@/components/EnquireBand";
import type { Course } from "@/lib/types";

const FILTER_THRESHOLD = 4;

function toCourseCard(p: ApiProgramme, fallbackCourses: Course[]): Course {
  const staticMatch = fallbackCourses.find((c) => c.slug === p.slug);
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    subtitle: staticMatch?.subtitle || p.description.slice(0, 140),
    category: staticMatch?.category || "Certificate Programme",
    level: staticMatch?.level || "Intermediate",
    mode: staticMatch?.mode || "Live",
    description: p.description,
    teacher: staticMatch?.teacher || "Supriya Gaikwad",
    teacherRole: staticMatch?.teacherRole || "Founder",
    duration: p.duration,
    fee: Math.round(p.fee / 100),
    featured: staticMatch?.featured ?? false,
    status: p.status,
    accentColor: staticMatch?.accentColor || "#0B2E1F",
    image: staticMatch?.image,
    studentsCount: staticMatch?.studentsCount || 0,
    highlights: staticMatch?.highlights || [],
    syllabus: staticMatch?.syllabus || [],
    careerOpportunities: staticMatch?.careerOpportunities,
    faqs: staticMatch?.faqs || [],
    createdAt: new Date().toISOString(),
  };
}

export default function CoursesPage() {
  const { courses: fallbackCourses } = useTaksh();
  const [liveProgrammes, setLiveProgrammes] = useState<ApiProgramme[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let cancelled = false;
    takshApi
      .listProgrammes()
      .then((res) => {
        if (!cancelled) setLiveProgrammes(res.programmes);
      })
      .catch(() => {
        if (!cancelled) setLiveProgrammes([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const published = useMemo(() => {
    if (liveProgrammes !== null) {
      return liveProgrammes.map((p) => toCourseCard(p, fallbackCourses));
    }
    return fallbackCourses.filter((c) => c.status === "published");
  }, [liveProgrammes, fallbackCourses]);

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

      <section className="section">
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

          {loading ? (
            <div className="flex items-center justify-center py-20 text-ink-muted">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading programmes...
            </div>
          ) : filtered.length === 0 ? (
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
            <ProgrammeGrid courses={filtered} />
          )}
        </div>
      </section>

      <EnquireBand />
    </>
  );
}
