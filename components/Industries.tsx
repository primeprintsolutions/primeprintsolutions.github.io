import { industries } from "@/lib/site-data";

export default function Industries() {
  return (
    <section id="industries" className="bg-[var(--color-bg-light)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            Industries We Serve
          </h2>
          <p className="mt-3 text-base text-slate-600">
            From classrooms to corporate offices, we support organisations that
            need reliable identity and print materials.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {industries.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-[var(--color-primary)] shadow-sm"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
