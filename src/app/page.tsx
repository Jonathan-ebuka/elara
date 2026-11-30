import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Section } from "@/components/Section";
import { about, site, treatments, visit } from "@/content/site";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        <section className="px-5 sm:px-8">
          <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col items-center justify-center py-24 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-clay">Spa · {site.handle}</p>
            <h1 className="mt-6 font-serif text-6xl leading-none tracking-wide sm:text-8xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-xl font-serif text-2xl italic text-umber sm:text-3xl">
              {site.tagline}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4 text-xs uppercase tracking-[0.2em]">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-ink px-8 py-4 text-cream transition-colors hover:bg-umber"
              >
                {visit.ctaLabel}
              </a>
              <a
                href="#treatments"
                className="rounded-full border border-ink px-8 py-4 transition-colors hover:bg-ink hover:text-cream"
              >
                View treatments
              </a>
            </div>
          </div>
        </section>

        <Section id="about" eyebrow={about.eyebrow} heading={about.heading} className="bg-linen">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-5 text-lg leading-relaxed text-umber">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="space-y-6">
              {about.values.map((value) => (
                <div key={value.title} className="border-t border-sand pt-5">
                  <dt className="font-serif text-2xl">{value.title}</dt>
                  <dd className="mt-1 text-umber">{value.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="treatments" eyebrow="Treatments" heading="Care for skin, body and mind">
          <ul className="grid gap-x-12 md:grid-cols-2">
            {treatments.map((treatment) => (
              <li key={treatment.name} className="border-t border-sand py-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-3xl">{treatment.name}</h3>
                  {(treatment.duration || treatment.price) && (
                    <p className="shrink-0 text-sm uppercase tracking-[0.15em] text-clay">
                      {[treatment.duration, treatment.price].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
                <p className="mt-2 text-umber">{treatment.description}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="gallery" eyebrow="Gallery" heading="Inside the Haus" className="bg-linen">
          <Gallery />
        </Section>

        <Section id="visit" eyebrow={visit.eyebrow} heading={visit.heading}>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="max-w-md text-lg leading-relaxed text-umber">{visit.text}</p>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-umber"
              >
                {visit.ctaLabel}
              </a>
            </div>
            {visit.details.length > 0 && (
              <dl className="space-y-5">
                {visit.details.map((detail) => (
                  <div key={detail.label} className="border-t border-sand pt-4">
                    <dt className="text-xs uppercase tracking-[0.25em] text-clay">{detail.label}</dt>
                    <dd className="mt-1 text-lg">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Section>
      </main>

      <footer className="bg-ink px-5 py-12 text-cream sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-serif text-2xl tracking-wide">{site.name}</p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm tracking-[0.15em] text-sand transition-colors hover:text-cream"
          >
            Instagram {site.handle}
          </a>
        </div>
      </footer>
    </>
  );
}
