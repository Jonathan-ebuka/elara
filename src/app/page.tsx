import { HeroIntro } from "@/components/HeroIntro";
import { VisitSection } from "@/components/VisitSection";
import { GallerySequence } from "@/components/sequence/GallerySequence";
import { book, gallerySequence, hero, values, whatsapp } from "@/content/site";

export default function Home() {
  return (
    <>
      <main id="top" className="flex-1">
        <HeroIntro
          title={hero.title}
          words={hero.words}
          images={hero.backgrounds}
          intro={hero.intro}
          cta={{ label: book.cta, href: book.href }}
          tiles={hero.tiles}
          chat={{ label: whatsapp.label, href: whatsapp.href }}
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
