"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTaksh } from "@/lib/store";
import { takshApi } from "@/lib/api";
import { PageHero } from "@/components/PageHero";

const EMPTY = { name: "", email: "", phone: "", message: "" };

function ContactForm() {
  const { siteContent, courses, addEnquiry } = useTaksh();
  const slug = useSearchParams().get("programme");
  const programmes = courses.filter((c) => c.status === "published");
  const [form, setForm] = useState(EMPTY);
  const [courseInterest, setCourseInterest] = useState(
    programmes.find((c) => c.slug === slug)?.title || "General Enquiry"
  );
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const bind = (key: keyof typeof EMPTY) => ({
    id: `enquiry-${key}`,
    name: key,
    value: form[key],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => setForm((f) => ({ ...f, [key]: e.target.value })),
    className: "field",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSending(true);
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      message: form.message.trim(),
    };
    try {
      await takshApi.submitEnquiry(payload);
    } catch {
      // Keep working smoothly in offline/demo mode when backend isn't running
      addEnquiry({
        name: payload.name,
        email: payload.email,
        phone: payload.phone || "Not provided",
        courseInterest,
        message: payload.message,
      });
    } finally {
      setSending(false);
      setSubmitted(true);
      setForm(EMPTY);
    }
  };

  if (submitted) {
    return (
      <div role="status" className="bg-cream p-8 sm:p-12">
        <h2 className="font-display text-3xl text-ink">Thank you</h2>
        <p className="mt-3 text-lg text-ink-muted">
          We have your enquiry and will reply by email. If it is urgent, call{" "}
          {siteContent.contactPhone}.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn btn-line mt-8"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <div>
        <label htmlFor="enquiry-name" className="font-medium">Name</label>
        <input type="text" required autoComplete="name" {...bind("name")} />
      </div>
      <div>
        <label htmlFor="enquiry-email" className="font-medium">Email</label>
        <input type="email" required autoComplete="email" {...bind("email")} />
      </div>
      <div>
        <label htmlFor="enquiry-phone" className="font-medium">
          Phone <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input type="tel" autoComplete="tel" {...bind("phone")} />
      </div>
      <div>
        <label htmlFor="enquiry-subject" className="font-medium">Subject</label>
        <select
          id="enquiry-subject"
          value={courseInterest}
          onChange={(e) => setCourseInterest(e.target.value)}
          className="field"
        >
          <option value="General Enquiry">General enquiry</option>
          {programmes.map((c) => (
            <option key={c.id} value={c.title}>{c.title}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enquiry-message" className="font-medium">Message</label>
        <textarea required rows={6} {...bind("message")} />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="btn btn-green w-full sm:w-auto"
        >
          {sending ? "Sending..." : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}

export default function ContactPage() {
  const { siteContent } = useTaksh();
  const details = [
    {
      label: "Email",
      value: siteContent.contactEmail,
      href: `mailto:${siteContent.contactEmail}`,
    },
    {
      label: "Phone",
      value: siteContent.contactPhone,
      href: `tel:${siteContent.contactPhone.replace(/\s/g, "")}`,
    },
    { label: "Location", value: siteContent.officeAddress },
  ];

  return (
    <>
      <PageHero
        title="We would love to hear from you"
        intro="Whether you’re exploring a programme, seeking academic guidance, or looking to learn more about TAKSH, we’d be pleased to hear from you."
      />
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-24">
          <dl className="space-y-10 lg:col-span-4">
            {details.map((d) => (
              <div key={d.label} className="border-t border-brand/25 pt-6">
                <dt className="text-ink-muted">{d.label}</dt>
                <dd className="mt-1 font-display text-2xl text-ink">
                  {d.href ? (
                    <a href={d.href} className="hover:underline">{d.value}</a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-8">
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
