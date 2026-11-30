import { HeroIntro } from "@/components/HeroIntro";
import { VisitSection } from "@/components/VisitSection";
import { GallerySequence } from "@/components/sequence/GallerySequence";
import { gallerySequence, hero, links, services } from "@/content/site";

export default function Home() {
  return (
    <>
      <main id="top" className="flex-1">
        <HeroIntro
          title={hero.title}
          words={hero.words}
          images={hero.backgrounds}
          intro={hero.intro}
          tiles={hero.tiles}
        />

        <GallerySequence
          title={gallerySequence.title}
          images={gallerySequence.images}
          focus={gallerySequence.focus}
          marker={gallerySequence.marker}
          services={services}
          menuHref={links.menu.href}
        />

        <VisitSection />
      </main>
    </>
  );
}
