import { Hero } from "@/components/Hero";
import { InvitationBand } from "@/components/InvitationBand";
import { MenuIndex } from "@/components/MenuIndex";
import { MoreLink } from "@/components/MoreLink";
import { Section } from "@/components/Section";
import { VisitSection } from "@/components/VisitSection";
import { GallerySequence } from "@/components/sequence/GallerySequence";
import { about, gallerySequence, hero, menu, services, site, values, visit } from "@/content/site";

export default function Home() {
  return (
    <>
      <main id="top" className="flex-1">
        <Hero
          lines={hero.lines}
          tiles={hero.tiles}
          cta={{ label: visit.ctaLabel, href: site.instagramUrl }}
          note={`${site.tagline} ${site.location}.`}
        />

        <Section id="about" eyebrow={about.eyebrow} heading={about.heading} className="bg-linen">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-umber md:ml-[33%]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="pt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">{about.closing}</p>
            <div className="pt-6">
              <MoreLink href="/about">More about us</MoreLink>
            </div>
          </div>
        </Section>

        <GallerySequence
          title={gallerySequence.title}
          images={gallerySequence.images}
          focus={gallerySequence.focus}
          marker={gallerySequence.marker}
          values={values}
          labels={{ gallery: "Gallery", values: "Approach" }}
        />

        <MenuIndex eyebrow={menu.eyebrow} heading={menu.heading} services={services} moreHref="/menu" />

        <InvitationBand />
        <VisitSection />
      </main>

    </>
  );
}
