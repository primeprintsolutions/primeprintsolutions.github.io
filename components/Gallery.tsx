import { galleryItems, waLink } from "@/lib/site-data";
import { ImagePlaceholderIcon, WhatsAppIcon } from "./Icons";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            Product Gallery
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A look at the formats we produce most often. Want to see real samples
            before you order?
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {galleryItems.map((item) => (
            <div
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[var(--color-bg-light)] transition-shadow hover:shadow-md"
            >
              <div className="flex aspect-square items-center justify-center border-b border-slate-200 bg-white">
                <ImagePlaceholderIcon className="h-9 w-9 text-slate-300" />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-[var(--color-primary)]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl bg-[var(--color-bg-light)] px-6 py-9 text-center">
          <h3 className="text-lg font-semibold text-[var(--color-primary)]">
            Want to see a physical sample first?
          </h3>
          <p className="max-w-md text-sm text-slate-600">
            We&apos;re happy to share sample designs or physical samples before you
            place a bulk order.
          </p>
          <a
            href={waLink("Hi, could I request a sample for ID cards / badges?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:brightness-105"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Request a Sample
          </a>
        </div>
      </div>
    </section>
  );
}
