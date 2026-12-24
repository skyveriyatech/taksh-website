"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { useTaksh } from "@/lib/store";

export default function ContactPage() {
  const { siteContent, courses, addEnquiry } = useTaksh();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [courseInterest, setCourseInterest] = useState(
    courses.find((c) => c.status === "published")?.title || "General Enquiry"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    addEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || "Not provided",
      courseInterest,
      message: message.trim(),
    });
    setSubmitted(true);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <div className="bg-cream pb-20">
      <div className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
            Contact & Admissions
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Send us an enquiry
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
            Questions about courses, batch timings, fees, or technical access?
            Our team responds within one business day.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-white p-6">
              <h2 className="font-display text-xl font-semibold text-ink">
                Direct Contact
              </h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      General Enquiries
                    </p>
                    <a
                      href={`mailto:${siteContent.contactEmail}`}
                      className="font-semibold text-ink hover:text-brand"
                    >
                      {siteContent.contactEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Phone</p>
                    <p className="font-semibold text-ink">
                      {siteContent.contactPhone}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Location</p>
                    <p className="font-semibold text-ink">
                      {siteContent.officeAddress}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Hours</p>
                    <p className="font-semibold text-ink">
                      {siteContent.officeHours}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-relaxed text-amber-900">
              <strong className="font-semibold">Admin Preview Tip:</strong>{" "}
              Enquiries submitted here are saved live and appear immediately in
              the Admin Dashboard Overview.
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                    Enquiry received
                  </h3>
                  <p className="mt-2 max-w-md mx-auto text-sm text-ink-muted">
                    Thank you for reaching out. Your message has been logged for{" "}
                    <strong>{siteContent.contactEmail}</strong> and our team will
                    get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Menon"
                        className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.in"
                        className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Course of Interest
                      </label>
                      <select
                        value={courseInterest}
                        onChange={(e) => setCourseInterest(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                      >
                        <option value="General Enquiry">General Enquiry</option>
                        {courses
                          .filter((c) => c.status === "published")
                          .map((c) => (
                            <option key={c.id} value={c.title}>
                              {c.title}
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the batch timing, level, or questions you have..."
                      className="mt-1.5 w-full rounded-xl border border-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-brand-hover transition-colors sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
