import { Hero } from "@/components/Hero";
import { InvitationBand } from "@/components/InvitationBand";
import { VisitSection } from "@/components/VisitSection";
import { GallerySequence } from "@/components/sequence/GallerySequence";
import { book, gallerySequence, hero, site, values } from "@/content/site";

export default function Home() {
  return (
    <>
      <main id="top" className="flex-1">
        <Hero
          lines={hero.lines}
          tiles={hero.tiles}
          cta={{ label: book.cta, href: book.href }}
          note={`${site.tagline} ${site.location}.`}
        />

        <GallerySequence
          title={gallerySequence.title}
          images={gallerySequence.images}
          focus={gallerySequence.focus}
          marker={gallerySequence.marker}
          values={values}
        />

        <InvitationBand />
        <VisitSection />
      </main>
    </>
  );
}
