import { book, site, visit } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { Monogram } from "./Monogram";

/**
 * Closing section on every page, split 50/50: the heading and location on the
 * left, and the invitation card with the booking buttons on the right.
 */
export function VisitSection() {
  const location = visit.details.find((detail) => detail.label === "Location")?.value;

  return (
    <section id="visit" className="scroll-mt-16 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-6">
        <div className="flex flex-col justify-between gap-10 md:py-2">
          <div>
            <Eyebrow>{visit.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-5xl leading-[0.95] font-bold tracking-[-0.035em] uppercase lg:text-6xl">
              {visit.heading}
            </h2>
          </div>
          {location && <p className="text-sm font-medium tracking-[0.04em] text-clay uppercase">{location}</p>}
        </div>

        <div className="flex min-h-[420px] flex-col justify-between gap-10 rounded-[10px] bg-umber p-6 text-cream sm:p-8">
          <Monogram size={32} className="brightness-0 invert" />
          <p className="text-3xl leading-[1] font-bold tracking-[-0.035em] uppercase lg:text-4xl">
            {site.invitation}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-cream px-7 py-3.5 text-xs font-medium tracking-[0.06em] text-ink uppercase transition-colors hover:bg-white"
            >
              {book.cta}
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cream/60 px-7 py-3.5 text-xs font-medium tracking-[0.06em] uppercase transition-colors hover:bg-cream hover:text-ink"
            >
              {visit.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
