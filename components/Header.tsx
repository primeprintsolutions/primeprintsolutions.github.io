"use client";

import { useState, useEffect } from "react";
import { business, navLinks, waLink } from "@/lib/site-data";
import { WhatsAppIcon, MenuIcon, CloseIcon } from "./Icons";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo placeholder */}
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary)] text-base font-bold text-white font-[family-name:var(--font-heading)]">
            PP
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold text-[var(--color-primary)] font-[family-name:var(--font-heading)] sm:text-base">
              Prime Print Solutions
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">
              {business.tagline}
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex lg:items-center lg:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[var(--color-secondary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waLink("Hi, I'd like to know more about Prime Print Solutions' services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.03] hover:brightness-105 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Now
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[var(--color-primary)] lg:hidden"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-6 pt-2 shadow-lg lg:hidden">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-slate-100 py-3.5 text-[15px] font-medium text-slate-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={waLink("Hi, I'd like to know more about Prime Print Solutions' services.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Now
          </a>
        </div>
      )}
    </header>
  );
}
