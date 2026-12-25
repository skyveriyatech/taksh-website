"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTaksh } from "@/lib/store";
import { cn, formatINR } from "@/lib/format";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const { role, currentUser, siteContent, courses } = useTaksh();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const publishedCourses = courses.filter((c) => c.status === "published");

  // Close dropdown on route change
  useEffect(() => {
    setCoursesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!coursesOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setCoursesOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCoursesOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [coursesOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-md">
      {siteContent.announcementBar && (
        <div className="bg-brand px-4 py-1.5 text-center text-xs font-medium text-white/90">
          {siteContent.announcementBar}
        </div>
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/"
            className={cn(
              "text-sm font-medium transition-colors",
              pathname === "/" ? "text-brand" : "text-ink-muted hover:text-ink"
            )}
          >
            Home
          </Link>

          {/* Courses Dropdown Trigger (no separate page navigation) */}
          <button
            type="button"
            onClick={() => setCoursesOpen((v) => !v)}
            aria-expanded={coursesOpen}
            className={cn(
              "inline-flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer",
              coursesOpen || pathname.startsWith("/courses")
                ? "text-accent"
                : "text-ink-muted hover:text-ink"
            )}
          >
            Courses
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-300",
                coursesOpen && "rotate-180"
              )}
            />
          </button>

          {NAV_LINKS.slice(1).map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active ? "text-brand" : "text-ink-muted hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 md:flex">
          {role === "visitor" ? (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="bg-ink px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-accent transition-colors"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-xs text-ink-muted hidden lg:inline">
                {currentUser?.name}
              </span>
              <Link
                href={role === "admin" ? "/admin" : "/student"}
                className="bg-ink px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-accent transition-colors"
              >
                {role === "admin" ? "Admin Console" : "My Dashboard"}
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center border border-border text-ink md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Translucent Frosted-Glass Courses Dropdown (Desktop) */}
      {coursesOpen && (
        <div className="hidden md:block absolute left-0 right-0 top-full z-50 border-b border-border/80 bg-white/80 backdrop-blur-xl shadow-lg shadow-black/[0.04] animate-fade-up" style={{ animationDuration: "240ms" }}>
          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
            <div className="mb-5 flex items-center justify-between border-b border-border/80 pb-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                Boutique Cohorts · {publishedCourses.length} Programs
              </p>
              <button
                type="button"
                onClick={() => setCoursesOpen(false)}
                className="text-[11px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink transition-colors"
              >
                Close ✕
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {publishedCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.slug}`}
                  onClick={() => setCoursesOpen(false)}
                  className="group flex flex-col justify-between overflow-hidden border border-border/80 bg-white/75 backdrop-blur-md transition-all duration-300 hover:border-ink hover:bg-white"
                >
                  <div>
                    {course.image && (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-cream">
                        <img
                          src={course.image}
                          alt={course.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      </div>
                    )}
                    <div className="p-3.5">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent">
                        {course.category}
                      </p>
                      <h3 className="mt-1 font-display text-[17px] leading-snug text-ink group-hover:text-accent transition-colors">
                        {course.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-border/70 px-3.5 py-2.5 text-[11px] text-ink-muted">
                    <span className="tabular-nums">{formatINR(course.fee)}</span>
                    <span className="inline-flex items-center gap-0.5 text-ink group-hover:text-accent">
                      {course.duration}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-white/95 backdrop-blur-xl px-4 pb-5 pt-2 md:hidden">
          <nav className="flex flex-col divide-y divide-border/70">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm font-medium text-ink"
            >
              Home
            </Link>

            <div className="py-2">
              <button
                type="button"
                onClick={() => setMobileCoursesOpen((v) => !v)}
                className="flex w-full items-center justify-between py-1 text-sm font-medium text-ink"
              >
                <span>Courses ({publishedCourses.length})</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    mobileCoursesOpen && "rotate-180"
                  )}
                />
              </button>
              {mobileCoursesOpen && (
                <div className="mt-2 space-y-2 border-l border-border pl-3 pb-1">
                  {publishedCourses.map((c) => (
                    <Link
                      key={c.id}
                      href={`/courses/${c.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-sm text-ink-muted hover:text-ink"
                    >
                      <span className="block font-medium text-ink">{c.title}</span>
                      <span className="text-[11px]">
                        {c.category} · {c.duration} · {formatINR(c.fee)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {NAV_LINKS.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="border border-border px-3 py-2.5 text-center text-sm font-medium text-ink"
            >
              Log in
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="bg-ink px-3 py-2.5 text-center text-sm font-medium text-white"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
