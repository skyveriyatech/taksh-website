"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { useTaksh } from "@/lib/store";

export function PublicFooter() {
  const { siteContent, setDemoRole } = useTaksh();
  const router = useRouter();

  return (
    <footer className="mt-auto border-t border-border bg-brand text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-slate-300">
              Live Zoom classes, structured batches, recorded sessions, online
              assessments, and published results under one roof.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
              Academics
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Admissions & Contact
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Student Registration
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
              Portals & Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setDemoRole("student");
                    router.push("/student");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Student Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setDemoRole("admin");
                    router.push("/admin");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Admin Console
                </button>
              </li>
              <li>
                <Link href="/policies?tab=privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/policies?tab=terms" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/policies?tab=refund" className="hover:text-white transition-colors">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <a href={`mailto:${siteContent.contactEmail}`} className="hover:text-white">
                  {siteContent.contactEmail}
                </a>
              </li>
              <li>{siteContent.contactPhone}</li>
              <li className="text-slate-300">{siteContent.officeAddress}</li>
              <li className="text-xs text-slate-400">{siteContent.officeHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} TAKSH Studies. All rights reserved.</p>
          <p>Schedules shown in India Standard Time (IST).</p>
        </div>
      </div>
    </footer>
  );
}
