import { serviceCategories, waLink } from "@/lib/site-data";
import { CheckIcon } from "./Icons";

export default function Services() {
  return (
    <section id="services" className="bg-[var(--color-bg-light)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            Our Services
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Identity and printing solutions organised around what schools and
            businesses actually need.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {serviceCategories.map((category) => (
            <div key={category.id} id={category.id}>
              <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-primary)] sm:text-2xl">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                    {category.intro}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <h4 className="text-base font-semibold text-[var(--color-primary)]">
                      {item.name}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-[13px] text-slate-700"
                        >
                          <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-dark)]" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waLink(`Hi, I'd like a quote for ${item.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center text-sm font-semibold text-[var(--color-secondary)] hover:underline"
                    >
                      Get a quote &rarr;
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
