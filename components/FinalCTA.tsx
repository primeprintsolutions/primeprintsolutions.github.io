import { waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./Icons";

export default function FinalCTA() {
  return (
    <section className="bg-[var(--color-primary)] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Ready to Upgrade Your Identity Solutions?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
          Tell us what your school or organisation needs — we&apos;ll get back to
          you with a sample design and a clear quote.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waLink("Hi, I'd like to upgrade our identity / printing solutions. Could you share details?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:brightness-105 sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp Now
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-white bg-transparent px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[var(--color-primary)] sm:w-auto"
          >
            Request Quote
          </a>
        </div>
      </div>
    </section>
  );
}
