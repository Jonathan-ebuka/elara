import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { VisitSection } from "@/components/VisitSection";
import { about, menu, services, site, visit } from "@/content/site";
import { slug } from "@/lib/slug";

export const metadata: Metadata = {
  title: "Menu",
  description: `${menu.intro} ${services.map((service) => service.name).join(", ")}.`,
};

const number = (index: number) => `(${String(index + 1).padStart(2, "0")})`;

export default function MenuPage() {
  return (
    <main id="top" className="flex-1">
      <PageIntro eyebrow={menu.eyebrow} heading={menu.heading}>
        <p className="mt-8 max-w-xl text-xl font-medium tracking-[-0.01em] text-umber">{menu.intro}</p>
      </PageIntro>

      <section data-section="Services" aria-label="Services" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <ol className="mx-auto max-w-6xl">
          {services.map((service, index) => (
            <li
              key={service.name}
              id={slug(service.name)}
              className="grid scroll-mt-24 gap-4 border-t border-[#131313]/15 py-10 last:border-b md:grid-cols-12 md:gap-8 md:py-12"
            >
              <p className="text-sm font-medium text-clay md:col-span-1">{number(index)}</p>
              <h2 className="text-3xl leading-[1] font-bold tracking-[-0.035em] text-[#131313] uppercase md:col-span-6 md:text-5xl">
                {service.name}
              </h2>
              <div className="md:col-span-4 md:col-start-9">
                <p className="leading-relaxed text-umber">{service.description}</p>
                {(service.duration || service.price) && (
                  <p className="mt-4 text-sm font-medium tracking-[0.04em] text-clay uppercase">
                    {[service.duration, service.price].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section data-section="Book" className="bg-umber px-5 py-20 text-cream sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
          <p className="text-3xl leading-[1.05] font-bold tracking-[-0.035em] uppercase md:col-span-8 md:text-5xl">
            {about.paragraphs[2]}
          </p>
          <div className="md:col-span-3 md:col-start-10 md:self-end">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-cream px-8 py-4 text-xs font-medium tracking-[0.06em] text-ink uppercase transition-colors hover:bg-white"
            >
              {visit.ctaLabel}
            </a>
          </div>
        </div>
      </section>

      <VisitSection />
    </main>
  );
}
