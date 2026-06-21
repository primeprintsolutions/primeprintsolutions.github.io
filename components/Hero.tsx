import { waLink } from "@/lib/site-data";
import { WhatsAppIcon, CheckIcon, ImagePlaceholderIcon } from "./Icons";

const trustIndicators = [
  "Bulk Order Support",
  "Custom Design Assistance",
  "Fast Delivery",
  "Delhi NCR Service",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[var(--color-bg-light)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-secondary)]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--color-secondary)]">
            Trusted by Schools &amp; Businesses in Delhi NCR
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight text-[var(--color-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            Professional ID Cards, Badges &amp; Printing Solutions for Schools and Businesses
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Fast turnaround, quality materials, and reliable service — with custom
            solutions designed around your school or organisation&apos;s exact
            requirements.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink("Hi, I'd like to enquire about ID cards / printing solutions for my organisation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:brightness-105"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp Now
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[var(--color-secondary)] bg-white px-6 py-3.5 text-base font-semibold text-[var(--color-secondary)] transition-colors hover:bg-[var(--color-secondary)] hover:text-white"
            >
              Request a Quote
            </a>
          </div>

          <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 sm:gap-x-4">
            {trustIndicators.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent-dark)]">
                  <CheckIcon className="h-3 w-3" />
                </span>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual placeholder block */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl bg-[var(--color-secondary)]/10 sm:-right-6 sm:-top-6" />
            <div className="relative flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
              <ImagePlaceholderIcon className="h-12 w-12 text-slate-300" />
              <p className="text-sm font-medium text-slate-400">
                Hero image placeholder
                <br />
                ID cards, badges &amp; printed materials
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
