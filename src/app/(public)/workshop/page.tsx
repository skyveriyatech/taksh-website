import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquireBand } from "@/components/EnquireBand";

const INCLUDES = [
  "Four-hour interactive workshop",
  "Practical case-study exercises",
  "Interaction and discussion with experts",
];

export default function WorkshopPage() {
  return (
    <>
      <PageHero
        title="Art Law, Authentication & Provenance Workshop"
        intro="A focused four-hour applied workshop exploring ownership, authenticity, and provenance through real case studies."
        image="/images/art-law.jpg"
      />

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Applied Workshop
            </p>
            <h2 className="h-section mt-3 text-ink">
              Art Law, Authentication & Provenance
            </h2>
            <p className="lead text-ink-muted">
              Designed for learners, artists, collectors, and professionals who
              want a practical introduction to how authenticity is assessed, how
              provenance is documented, and how legal rights shape the art
              market.
            </p>

            <h3 className="h-item mt-12 text-ink">Registration includes</h3>
            <ul className="mt-6 space-y-4">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-lg text-ink-muted">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-ink" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-border bg-cream p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Per participant · One-time registration
              </p>
              <p className="mt-3 font-display text-4xl text-ink tabular-nums">
                ₹4,999 <span className="text-xl text-ink-muted">+ GST</span>
              </p>

              <dl className="mt-8 space-y-4 border-t border-border pt-6 text-ink">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 shrink-0 text-ink-muted" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-muted">Date</dt>
                    <dd className="font-medium">To be announced</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-ink-muted" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-muted">Time</dt>
                    <dd className="font-medium">10:00 AM – 2:00 PM</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-ink-muted" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-muted">Location</dt>
                    <dd className="font-medium">Offline / Online</dd>
                  </div>
                </div>
              </dl>

              <Link href="/contact" className="btn btn-green mt-8 w-full">
                Register interest
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/courses/art-law-authentication-provenance"
                className="btn btn-line mt-3 w-full"
              >
                Explore 6-week certificate
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <EnquireBand />
    </>
  );
}
