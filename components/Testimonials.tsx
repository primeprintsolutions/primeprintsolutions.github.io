import { testimonials } from "@/lib/site-data";

export default function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            What Our Clients Say
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Feedback from schools and offices we&apos;ve worked with.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name + t.role}
              className="flex flex-col rounded-xl border border-slate-200 bg-[var(--color-bg-light)] p-7"
            >
              <span className="text-3xl font-bold leading-none text-[var(--color-accent)]">
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-sm font-semibold text-[var(--color-primary)]">
                  {t.name}
                </p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
