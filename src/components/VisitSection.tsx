import { book, site, visit } from "@/content/site";
import { Section } from "./Section";

/** Closing section on every page: where to find the Haus and how to get in touch. */
export function VisitSection() {
  return (
    <Section id="visit" eyebrow={visit.eyebrow} heading={visit.heading}>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-umber">{visit.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-ink px-8 py-4 text-xs font-medium tracking-[0.06em] text-cream uppercase transition-colors hover:bg-umber"
            >
              {book.cta}
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border border-ink px-8 py-4 text-xs font-medium tracking-[0.06em] uppercase transition-colors hover:bg-ink hover:text-cream"
            >
              {visit.ctaLabel}
            </a>
          </div>
        </div>
        {visit.details.length > 0 && (
          <dl className="space-y-5">
            {visit.details.map((detail) => (
              <div key={detail.label} className="border-t border-sand pt-4">
                <dt className="text-xs font-medium tracking-[0.06em] text-clay uppercase">{detail.label}</dt>
                <dd className="mt-1 text-lg">{detail.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Section>
  );
}
