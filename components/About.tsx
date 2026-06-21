import { CheckIcon, ImagePlaceholderIcon } from "./Icons";

const aboutPoints = [
  "A local Delhi NCR business, easy to reach and quick to respond",
  "Direct communication — you deal with our team, not a call queue",
  "Customer-first approach to every order, big or small",
  "Steady focus on quality materials and accurate printing",
];

export default function About() {
  return (
    <section id="about" className="bg-[var(--color-bg-light)] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        <div className="lg:col-span-5">
          <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col items-center gap-2 text-center">
              <ImagePlaceholderIcon className="h-10 w-10 text-slate-300" />
              <p className="text-sm font-medium text-slate-400">
                Team / workspace image placeholder
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            About Prime Print Solutions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Prime Print Solutions is a growing Delhi NCR business built around a
            simple idea: schools and companies deserve a printing partner who
            actually responds. We work with school administrators and corporate
            teams to design and supply ID cards, badges, and printed materials
            that are reliable and easy to reorder.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            We&apos;re not a large enterprise, and we don&apos;t try to act like one.
            What we offer instead is direct communication, attention to detail on
            every order, and a genuine commitment to getting your identity
            materials right the first time.
          </p>

          <ul className="mt-7 space-y-3">
            {aboutPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent-dark)]">
                  <CheckIcon className="h-3 w-3" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
