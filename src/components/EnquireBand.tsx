"use client";

import React from "react";
import Link from "next/link";
import { useTaksh } from "@/lib/store";

export function EnquireBand() {
  const { siteContent } = useTaksh();
  return (
    <section className="bg-gold text-ink">
      <div className="wrap flex flex-col gap-10 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
        <div>
          <h2 className="h-section max-w-2xl">We would love to hear from you</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Whether you’re exploring a programme, seeking academic guidance, or
            looking to learn more about TAKSH.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-4">
          <Link href="/contact" className="btn btn-green">Send an enquiry</Link>
          <p className="text-lg">
            or call{" "}
            <a
              href={`tel:${siteContent.contactPhone.replace(/\s/g, "")}`}
              className="font-semibold underline underline-offset-4"
            >
              {siteContent.contactPhone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
