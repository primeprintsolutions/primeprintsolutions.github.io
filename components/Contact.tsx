"use client";

import { useState } from "react";
import { business, waLink } from "@/lib/site-data";
import { PhoneIcon, WhatsAppIcon, MailIcon, PinIcon } from "./Icons";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    organisation: "",
    requirement: "",
    quantity: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const buildMessage = () => {
    const lines = [
      "Hi, I'd like to request a quote.",
      form.name && `Name: ${form.name}`,
      form.organisation && `School/Company: ${form.organisation}`,
      form.requirement && `Requirement: ${form.requirement}`,
      form.quantity && `Approx. Quantity: ${form.quantity}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildMessage()), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            Get In Touch
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Reach out directly, or send your requirement below and we&apos;ll
            respond on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact details */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl bg-[var(--color-bg-light)] p-7 sm:p-8">
              <h3 className="text-lg font-semibold text-[var(--color-primary)]">
                Contact Details
              </h3>
              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-secondary)] text-white">
                    <PhoneIcon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Phone
                    </p>
                    <a
                      href={`tel:+${business.phoneRaw}`}
                      className="text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)]"
                    >
                      {business.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white">
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      WhatsApp
                    </p>
                    <a
                      href={waLink("Hi, I'd like to enquire about your services.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)]"
                    >
                      {business.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-secondary)] text-white">
                    <MailIcon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${business.email}`}
                      className="text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)]"
                    >
                      {business.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-secondary)] text-white">
                    <PinIcon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[var(--color-primary)]">
                      {business.location}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Quote form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 p-7 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-[var(--color-primary)]">
                Request a Quote
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Fill this in and we&apos;ll open WhatsApp with your details ready
                to send.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Anjali Sharma"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-slate-400 focus:border-[var(--color-secondary)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="organisation"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    School / Company Name
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    type="text"
                    value={form.organisation}
                    onChange={handleChange}
                    placeholder="e.g. Green Valley School"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-slate-400 focus:border-[var(--color-secondary)]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="requirement"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    What do you need?
                  </label>
                  <textarea
                    id="requirement"
                    name="requirement"
                    rows={3}
                    value={form.requirement}
                    onChange={handleChange}
                    placeholder="e.g. Student ID cards for 500 students"
                    className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-slate-400 focus:border-[var(--color-secondary)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quantity"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Approx. Quantity
                  </label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="text"
                    value={form.quantity}
                    onChange={handleChange}
                    placeholder="e.g. 200 cards"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-slate-400 focus:border-[var(--color-secondary)]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-transform hover:scale-[1.01] hover:bg-[var(--color-accent-dark)] sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
