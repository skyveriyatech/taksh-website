"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTaksh } from "@/lib/store";
import { cn } from "@/lib/format";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/courses", label: "Programmes" },
  { href: "/workshop", label: "Workshop" },
  { href: "/team", label: "Our team" },
  { href: "/contact", label: "Contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const { role, siteContent } = useTaksh();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const account =
    role === "visitor"
      ? { href: "/login", label: "Log in" }
      : role === "admin"
        ? { href: "/admin", label: "Admin console" }
        : { href: "/student", label: "My dashboard" };

  return (
    <header className="sticky top-0 z-40 bg-brand text-white">
      {siteContent.announcementBar && (
        <p className="bg-gold px-4 py-2 text-center text-sm font-medium text-ink">
          {siteContent.announcementBar}
        </p>
      )}

      <div className="wrap flex h-[5.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label="TAKSH home" className="shrink-0">
          <BrandLogo dark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b-2 py-2 text-base transition-colors",
                  active
                    ? "border-gold text-white"
                    : "border-transparent text-white/80 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-8 lg:flex">
          <Link
            href={account.href}
            className="py-2 text-base text-white/80 transition-colors hover:text-white"
          >
            {account.label}
          </Link>
          <Link href="/contact" className="btn btn-gold">
            Enquire now
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="wrap absolute inset-x-0 top-full max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-t border-white/15 bg-brand pb-8 shadow-xl lg:hidden"
        >
          {[...NAV_LINKS, account].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/15 py-4 font-display text-2xl"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn btn-gold mt-6 w-full"
          >
            Enquire now
          </Link>
        </nav>
      )}
    </header>
  );
}
