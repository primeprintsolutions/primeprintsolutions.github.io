import { business, navLinks } from "@/lib/site-data";
import { PhoneIcon, MailIcon, PinIcon } from "./Icons";

const serviceLinks = [
  { label: "School Solutions", href: "#schools" },
  { label: "Corporate Solutions", href: "#corporate" },
  { label: "Printing Solutions", href: "#printing" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] pt-14 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-bold text-[var(--color-primary)] font-[family-name:var(--font-heading)]">
                PP
              </span>
              <span className="text-base font-bold text-white font-[family-name:var(--font-heading)]">
                Prime Print Solutions
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {business.tagline}. Helping schools and businesses across Delhi NCR
              with reliable identity and printing solutions.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <a href={`tel:+${business.phoneRaw}`} className="hover:text-white">
                  {business.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <a href={`mailto:${business.email}`} className="hover:text-white">
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <span>{business.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Prime Print Solutions. All rights
            reserved.
          </p>
          <p>Serving schools and businesses across Delhi NCR.</p>
        </div>
      </div>
    </footer>
  );
}
