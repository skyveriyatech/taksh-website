"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, GraduationCap, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTaksh } from "@/lib/store";
import { cn } from "@/lib/format";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, currentUser, setDemoRole, siteContent } = useTaksh();
  const [mobileOpen, setMobileOpen] = useState(false);

  const openDashboard = (target: "student" | "admin") => {
    setDemoRole(target);
    setMobileOpen(false);
    router.push(target === "admin" ? "/admin" : "/student");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 backdrop-blur-md">
      {siteContent.announcementBar && (
        <div className="bg-brand px-4 py-1.5 text-center text-xs font-medium text-white/95">
          {siteContent.announcementBar}
        </div>
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand-soft text-brand"
                    : "text-ink-muted hover:bg-slate-100 hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          {role === "visitor" ? (
            <>
              <button
                type="button"
                onClick={() => openDashboard("student")}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-ink-muted hover:bg-slate-100 hover:text-ink transition-colors"
                title="Preview Student Dashboard"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                Student Demo
              </button>
              <button
                type="button"
                onClick={() => openDashboard("admin")}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-ink-muted hover:bg-slate-100 hover:text-ink transition-colors"
                title="Preview Admin Dashboard"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Demo
              </button>
              <Link
                href="/login"
                className="rounded-lg border border-border px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50 transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-brand-hover transition-colors"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href={role === "admin" ? "/admin" : "/student"}
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-brand-hover transition-colors"
              >
                {role === "admin" ? (
                  <ShieldCheck className="h-4 w-4" />
                ) : (
                  <GraduationCap className="h-4 w-4" />
                )}
                {role === "admin" ? "Admin Dashboard" : "Student Dashboard"}
              </Link>
              <span className="text-xs font-medium text-ink-muted hidden lg:inline">
                {currentUser?.name}
              </span>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3.5 py-2.5 text-sm font-medium",
                    active ? "bg-brand-soft text-brand" : "text-ink"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-border px-3 py-2.5 text-center text-sm font-medium text-ink"
            >
              Log in
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-brand px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Register
            </Link>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => openDashboard("student")}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-ink"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Student Demo
            </button>
            <button
              type="button"
              onClick={() => openDashboard("admin")}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-ink"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
