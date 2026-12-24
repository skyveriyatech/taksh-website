"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, LogOut, ExternalLink, Bell, ShieldCheck, GraduationCap } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTaksh } from "@/lib/store";
import { cn } from "@/lib/format";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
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
  const { currentUser, setDemoRole, notifications } = useTaksh();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const displayName =
    currentUser?.name || (portal === "admin" ? "Supriya Nair" : "Rohan Sharma");
  const displayInitials =
    currentUser?.avatarInitials || (portal === "admin" ? "SN" : "RS");

  const switchPortal = (target: "student" | "admin") => {
    setDemoRole(target);
    router.push(target === "admin" ? "/admin" : "/student");
  };

  const renderSidebar = () => (
    <div className="flex h-full flex-col bg-white border-r border-border">
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <Link href={portal === "admin" ? "/admin" : "/student"} onClick={() => setSidebarOpen(false)}>
          <BrandLogo />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-ink-muted hover:bg-slate-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 pt-4 pb-2">
        <span
          className={cn(
            "inline-flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold",
            portal === "admin"
              ? "bg-amber-50 text-amber-800 border border-amber-200/80"
              : "bg-brand-soft text-brand border border-brand/15"
          )}
        >
          {portal === "admin" ? (
            <ShieldCheck className="h-4 w-4" />
          ) : (
            <GraduationCap className="h-4 w-4" />
          )}
          {portal === "admin" ? "Admin Control Panel" : "Student Portal"}
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isRoot =
            item.href === "/student" || item.href === "/admin";
          const active = isRoot
            ? pathname === item.href
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brand text-white shadow-xs"
                  : "text-ink-muted hover:bg-slate-100 hover:text-ink"
              )}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.badge === "number" && item.badge > 0 && (
                <span
                  className={cn(
                    "inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums",
                    active
                      ? "bg-amber-400 text-slate-950"
                      : "bg-amber-100 text-amber-800"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3 space-y-1.5">
        <button
          type="button"
          onClick={() => switchPortal(portal === "admin" ? "student" : "admin")}
          className="flex w-full items-center gap-2 rounded-xl border border-border bg-cream px-3 py-2 text-xs font-semibold text-ink hover:border-brand transition-colors"
        >
          {portal === "admin" ? (
            <>
              <GraduationCap className="h-3.5 w-3.5 text-brand" />
              Switch to Student View
            </>
          ) : (
            <>
              <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
              Switch to Admin View
            </>
          )}
        </button>

        <Link
          href="/"
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-ink-muted hover:bg-slate-100 hover:text-ink"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Public Website
        </Link>

        <button
          type="button"
          onClick={() => {
            setDemoRole("visitor");
            router.push("/");
          }}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          Log out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F5F6F8]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block lg:sticky lg:top-0 lg:h-screen">
        {renderSidebar()}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[82vw]">
            {renderSidebar()}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-white/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-ink lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate text-base font-semibold text-ink sm:text-lg">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {portal === "student" && (
              <Link
                href="/student/notifications"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-ink-muted hover:bg-slate-50 hover:text-ink"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-slate-950">
                    {unreadCount}
                  </span>
                )}
              </Link>
            )}
            <div className="flex items-center gap-2.5">
              <div className="hidden text-right sm:block">
                <p className="text-xs font-semibold text-ink leading-tight">
                  {displayName}
                </p>
                <p className="text-[11px] text-ink-muted capitalize">
                  {portal}
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                {displayInitials}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
