"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { useTaksh } from "@/lib/store";
import { SOCIAL_LINKS } from "@/lib/site";

const LINK = "inline-block py-1.5 text-white/80 transition-colors hover:text-white";

export function PublicFooter() {
  const { siteContent } = useTaksh();

  return (
    <footer className="mt-auto bg-brand text-white">
      <div className="wrap grid gap-14 py-20 lg:py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <BrandLogo dark className="h-16" />
          <p className="mt-6 max-w-xs leading-relaxed text-white/80">
            A learning experience shaped for the real world of the creative
            industries.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4">
          <ul>
            <li><Link href="/about" className={LINK}>About</Link></li>
            <li><Link href="/courses" className={LINK}>Programmes</Link></li>
            <li><Link href="/team" className={LINK}>Our team</Link></li>
            <li><Link href="/contact" className={LINK}>Contact</Link></li>
          </ul>
          <ul>
            <li><Link href="/login" className={LINK}>Student login</Link></li>
            <li><Link href="/register" className={LINK}>Register</Link></li>
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={LINK}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic md:col-span-3">
          <a href={`mailto:${siteContent.contactEmail}`} className={LINK}>
            {siteContent.contactEmail}
          </a>
          <br />
          <a href={`tel:${siteContent.contactPhone.replace(/\s/g, "")}`} className={LINK}>
            {siteContent.contactPhone}
          </a>
          <p className="py-1.5 text-white/80">{siteContent.officeAddress}</p>
        </address>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-7 text-sm text-white/70">
          <p>© {new Date().getFullYear()} TAKSH School of Applied Studies · An initiative by Skyveriya LLP</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/policies?tab=privacy" className="hover:text-white">Privacy policy</Link>
            <Link href="/policies?tab=terms" className="hover:text-white">Terms of use</Link>
            <Link href="/policies?tab=refund" className="hover:text-white">Refund policy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
