import { HeroIntro } from "@/components/HeroIntro";
import { ScrollCue } from "@/components/ScrollCue";
import { VisitSection } from "@/components/VisitSection";
import { GallerySequence } from "@/components/sequence/GallerySequence";
import { book, gallerySequence, hero, links, services } from "@/content/site";

export default function Home() {
  return (
    <>
      <main id="top" className="flex-1">
        <HeroIntro
          title={hero.title}
          words={hero.words}
          images={hero.backgrounds}
          mobileImages={hero.mobileBackgrounds}
          intro={hero.intro}
          tiles={hero.tiles}
          book={{ label: book.cta, href: book.href }}
          menu={{ label: links.menu.label, href: links.menu.href }}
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
      <ScrollCue />
    </>
  );
}
