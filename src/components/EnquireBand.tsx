"use client";

import React from "react";
import Link from "next/link";
import { useTaksh } from "@/lib/store";

export function EnquireBand() {
  const { siteContent } = useTaksh();
  return (
    <section className="section bg-cream">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-24">
        <h2 className="h-section text-brand">We would love to hear from you</h2>
        <div>
          <p className="text-lg leading-[1.75] text-ink-muted">
            Whether you’re exploring a programme, seeking academic guidance, or
            looking to learn more about TAKSH.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/contact" className="btn btn-green">Send an enquiry</Link>
            <p className="text-lg text-ink-muted">
              or call{" "}
              <a
                href={`tel:${siteContent.contactPhone.replace(/\s/g, "")}`}
                className="font-semibold text-brand underline underline-offset-4"
              >
                {siteContent.contactPhone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
