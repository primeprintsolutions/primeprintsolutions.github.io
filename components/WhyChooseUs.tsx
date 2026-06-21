import { whyChooseUs } from "@/lib/site-data";
import { CheckIcon } from "./Icons";

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            Why Choose Prime Print Solutions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A dependable local partner for your school or organisation&apos;s identity
            and printing needs.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {whyChooseUs.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-[var(--color-bg-light)] p-6 transition-shadow hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-secondary)] text-white">
                <CheckIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-[var(--color-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
