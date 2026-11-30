import { book, site, visit, whatsapp } from "@/content/site";
import { Monogram } from "./Brand";
import { CtaPill } from "./CtaPill";
import { Eyebrow } from "./Eyebrow";

/**
 * Closing section on every page, split 50/50: the heading with ways to get in
 * touch on the left, and the invitation card with the booking button on the
 * right.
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
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-umber">{visit.questions}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CtaPill label="WhatsApp" href={whatsapp.href} external variant="solid-dark" />
              <CtaPill label="Instagram" href={site.instagramUrl} external variant="outline-dark" />
            </div>
          </div>
          {location && <p className="text-sm font-medium tracking-[0.04em] text-clay uppercase">{location}</p>}
        </div>

        <div className="flex min-h-[420px] flex-col items-center justify-between gap-10 rounded-[10px] bg-umber p-6 text-center text-cream sm:p-8">
          <Monogram className="w-8" />
          <p className="max-w-md text-3xl leading-[1] font-bold tracking-[-0.035em] uppercase lg:text-4xl">
            {site.invitation}
          </p>
          <CtaPill label={book.cta} href={book.href} external />
        </div>
      </div>
    </section>
  );
}
