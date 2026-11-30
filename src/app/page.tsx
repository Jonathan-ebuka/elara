import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Monogram } from "@/components/Monogram";
import { Section } from "@/components/Section";
import { Wordmark } from "@/components/Wordmark";
import { about, menu, services, site, visit } from "@/content/site";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        <section className="px-5 sm:px-8">
          <div className="mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center py-24 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-clay">{site.location}</p>
            <h1 className="mt-8 text-umber">
              <span className="sr-only">{site.name}</span>
              <span aria-hidden>
                <Wordmark large />
              </span>
            </h1>
            <p className="mt-10 max-w-xl font-serif text-2xl italic text-umber sm:text-3xl">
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
                href="#menu"
                className="rounded-full border border-ink px-8 py-4 transition-colors hover:bg-ink hover:text-cream"
              >
                View the menu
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
              <p className="pt-2 font-serif text-2xl italic text-ink">{about.closing}</p>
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

        <Section id="menu" eyebrow={menu.eyebrow} heading={menu.heading}>
          <p className="-mt-6 mb-12 font-serif text-2xl italic text-umber">{menu.intro}</p>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {services.map((service) => (
              <li key={service.name} className="border-t border-sand py-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-3xl">{service.name}</h3>
                  {(service.duration || service.price) && (
                    <p className="shrink-0 text-sm uppercase tracking-[0.15em] text-clay">
                      {[service.duration, service.price].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
                <p className="mt-2 leading-relaxed text-umber">{service.description}</p>
              </li>
            ))}
          </ul>
        </Section>

        <section className="bg-umber px-5 py-20 text-center text-cream sm:px-8 sm:py-24">
          <div className="mx-auto flex max-w-3xl flex-col items-center">
            <Monogram size={36} className="brightness-0 invert" />
            <p className="mt-8 font-serif text-3xl italic leading-snug sm:text-4xl">
              {site.invitation}
            </p>
          </div>
        </section>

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
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <Wordmark />
          <p className="text-sm tracking-[0.15em] text-sand">{site.location}</p>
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
