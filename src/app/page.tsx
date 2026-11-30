import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Header } from "@/components/Header";
import { Monogram } from "@/components/Monogram";
import { Section } from "@/components/Section";
import { Wordmark } from "@/components/Wordmark";
import { about, hero, menu, services, site, visit } from "@/content/site";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        <Hero
          lines={hero.lines}
          tiles={hero.tiles}
          cta={{ label: visit.ctaLabel, href: site.instagramUrl }}
          note={`${site.tagline} ${site.location}.`}
        />

        <Section id="about" eyebrow={about.eyebrow} heading={about.heading} className="bg-linen">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-5 text-lg leading-relaxed text-umber">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="pt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">{about.closing}</p>
            </div>
            <dl className="space-y-6">
              {about.values.map((value) => (
                <div key={value.title} className="border-t border-sand pt-5">
                  <dt className="text-xl font-bold tracking-[-0.01em] uppercase">{value.title}</dt>
                  <dd className="mt-1 text-umber">{value.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="menu" eyebrow={menu.eyebrow} heading={menu.heading}>
          <p className="-mt-4 mb-12 text-xl font-medium tracking-[-0.01em] text-umber">{menu.intro}</p>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {services.map((service) => (
              <li key={service.name} className="border-t border-sand py-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-bold tracking-[-0.02em] uppercase">{service.name}</h3>
                  {(service.duration || service.price) && (
                    <p className="shrink-0 text-sm font-medium tracking-[0.04em] text-clay uppercase">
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
          <div className="mx-auto flex max-w-5xl flex-col items-center">
            <Monogram size={36} className="brightness-0 invert" />
            <p className="mt-8 text-4xl leading-[0.95] font-bold tracking-[-0.035em] uppercase sm:text-6xl">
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
                className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-xs font-medium tracking-[0.06em] text-cream uppercase transition-colors hover:bg-umber"
              >
                {visit.ctaLabel}
              </a>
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
      </main>

      <footer className="bg-ink px-5 py-12 text-cream sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <Wordmark />
          <p className="text-sm tracking-[0.02em] text-sand">{site.location}</p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm tracking-[0.02em] text-sand transition-colors hover:text-cream"
          >
            Instagram {site.handle}
          </a>
        </div>
      </footer>
    </>
  );
}
