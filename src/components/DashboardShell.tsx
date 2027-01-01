"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, LogOut, ExternalLink, Loader2 } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { takshApi, ApiUser } from "@/lib/api";
import { useTaksh } from "@/lib/store";
import { cn } from "@/lib/format";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export function DashboardShell({
  portal,
  title,
  navItems,
  children,
}: {
  portal: "student" | "admin";
  title: string;
  navItems: NavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { setDemoRole } = useTaksh();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<ApiUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let cancelled = false;
    takshApi
      .me()
      .then((res) => {
        if (cancelled) return;
        if (portal === "admin" && res.user.role !== "admin") {
          router.replace("/student");
          return;
        }
        setUser(res.user);
        setDemoRole(res.user.role);
        setCheckingAuth(false);
      })
      .catch(() => {
        if (cancelled) return;
        setUser(null);
        router.replace("/login");
      });
    return () => {
      cancelled = true;
    };
    // Run once on mount to verify active session and role without refetch loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [portal]);

  const handleLogout = async () => {
    try {
      await takshApi.logout();
    } catch {
      // Clear client state even if session is already expired
    }
    setUser(null);
    setDemoRole("visitor");
    router.push("/login");
  };

  const displayName = user?.name || (portal === "admin" ? "Admin" : "Student");
  const displayInitials = getInitials(displayName) || (portal === "admin" ? "A" : "S");

  const renderSidebar = () => (
    <div className="flex h-full flex-col bg-white border-r border-border">
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <Link href={portal === "admin" ? "/admin" : "/student"} onClick={() => setSidebarOpen(false)}>
          <BrandLogo />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded p-1.5 text-ink-muted hover:bg-slate-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-5 pt-4 pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          {portal === "admin" ? "Admin Console" : "Student Portal"}
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-1 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isRoot = item.href === "/student" || item.href === "/admin";
          const active = isRoot
            ? pathname === item.href
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center justify-between gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-brand-soft text-ink font-semibold"
                  : "text-ink-muted hover:bg-slate-50 hover:text-ink"
              )}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.badge === "number" && item.badge > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded bg-slate-200 px-1.5 text-[11px] font-semibold text-ink tabular-nums">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3 space-y-1">
        <Link
          href="/"
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-ink-muted hover:bg-slate-50 hover:text-ink"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Public Website
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          Log out
        </button>
      </div>
    </div>
  );

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Checking access...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 lg:block lg:sticky lg:top-0 lg:h-screen">
        {renderSidebar()}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 max-w-[82vw]">
            {renderSidebar()}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate text-sm font-semibold text-ink sm:text-base">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <div className="hidden text-right sm:block">
                <p className="text-xs font-semibold text-ink leading-tight">
                  {displayName}
                </p>
                <p className="text-[11px] text-ink-muted capitalize">
                  {user?.role || portal}
                </p>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded bg-brand text-xs font-semibold text-white">
                {displayInitials}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
