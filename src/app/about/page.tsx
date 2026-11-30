import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow } from "@/components/Eyebrow";
import { MoreLink } from "@/components/MoreLink";
import { PageIntro } from "@/components/PageIntro";
import { VisitSection } from "@/components/VisitSection";
import { about, site, values } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

type Photo = { src: string; alt: string; className: string; sizes: string };

/** Photo mosaic under the intro: one wide image and three portraits. */
const mosaic: Photo[] = [
  {
    src: "/images/photos/pilates-class.jpg",
    alt: "Mat pilates class in warm afternoon light",
    className: "col-span-2 aspect-[3/2] md:col-span-2 md:row-span-2 md:aspect-auto",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
  { src: "/images/photos/arch-walk.jpg", alt: "Guest walking past an arched doorway", className: "aspect-[4/5]", sizes: "(min-width: 768px) 25vw, 50vw" },
  { src: "/images/photos/oil-pour.jpg", alt: "Warm oil poured onto the back during a massage", className: "aspect-[4/5]", sizes: "(min-width: 768px) 25vw, 50vw" },
  { src: "/images/photos/candles-oil.jpg", alt: "Candles, a dropper bottle and a folded towel on a wooden tray", className: "aspect-[4/5]", sizes: "(min-width: 768px) 25vw, 50vw" },
  { src: "/images/photos/mats.jpg", alt: "Rolled exercise mats", className: "aspect-[4/5]", sizes: "(min-width: 768px) 25vw, 50vw" },
];

const number = (index: number) => `(${String(index + 1).padStart(2, "0")})`;

export default function AboutPage() {
  return (
    <main id="top" className="flex-1">
      <PageIntro eyebrow={about.eyebrow} heading={about.heading}>
        <div className="mt-14 grid gap-8 md:grid-cols-12 md:items-end">
          <div data-reveal="image" data-reveal-delay="0.2" className="relative aspect-[4/5] overflow-hidden rounded-[3px] md:col-span-7">
            <Image
              src="/images/photos/treatment-room.jpg"
              alt="Treatment room with a plant and warm cove lighting"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div data-reveal="up" data-reveal-delay="0.4" className="md:col-span-4 md:col-start-9">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-umber">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </PageIntro>

      <section aria-label="Inside Elara Haus" className="bg-cream px-5 pb-20 sm:px-8 sm:pb-28">
        <div data-reveal="stagger" className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4">
          {mosaic.map((photo) => (
            <div key={photo.src} className={`relative overflow-hidden rounded-[3px] ${photo.className}`}>
              <Image src={photo.src} alt={photo.alt} fill sizes={photo.sizes} className="object-cover transition-transform duration-1000 ease-out hover:scale-[1.04]" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-linen px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div data-reveal="up">
            <Eyebrow>Approach</Eyebrow>
          </div>
          <ol data-reveal="stagger" className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {values.map((value, index) => (
              <li key={value.title} className="border-t border-sand pt-6">
                <p className="text-sm font-medium text-clay">{number(index)}</p>
                <h2 className="mt-4 text-3xl leading-[1] font-bold tracking-[-0.035em] uppercase">
                  {value.title}
                </h2>
                <p className="mt-4 text-umber">{value.text}</p>
              </li>
            ))}
          </ol>
          <div data-reveal="up" className="mt-14">
            <MoreLink href="/menu">View the menu</MoreLink>
          </div>
        </div>
      </section>

      <VisitSection hideTextOnMobile />
    </main>
  );
}
