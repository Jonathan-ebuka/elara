import { Hero } from "@/components/Hero";
import { VisitSection } from "@/components/VisitSection";
import { GallerySequence } from "@/components/sequence/GallerySequence";
import { gallerySequence, hero, site, values } from "@/content/site";

export default function Home() {
  return (
    <>
      <main id="top" className="flex-1">
        <Hero
          lines={hero.lines}
          tiles={hero.tiles}
          background={hero.background}
          note={`Aesthetics, beauty, movement and wellness. ${site.location}.`}
        />

        <GallerySequence
          title={gallerySequence.title}
          images={gallerySequence.images}
          focus={gallerySequence.focus}
          marker={gallerySequence.marker}
          values={values}
        />

        <VisitSection />
      </main>
    </>
  );
}
