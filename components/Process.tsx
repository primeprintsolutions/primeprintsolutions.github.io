import { processSteps } from "@/lib/site-data";

export default function Process() {
  return (
    <section id="process" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A simple, four-step process from first message to delivery.
          </p>
        </div>

        <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* connecting line on large screens */}
          <div
            className="absolute left-0 right-0 top-7 hidden h-0.5 bg-slate-200 lg:block"
            aria-hidden="true"
          />
          {processSteps.map((step) => (
            <div key={step.step} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-lg font-bold text-white">
                {step.step}
              </span>
              <h3 className="mt-4 text-base font-semibold text-[var(--color-primary)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
