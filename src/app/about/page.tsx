import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { InvitationBand } from "@/components/InvitationBand";
import { MoreLink } from "@/components/MoreLink";
import { PageIntro } from "@/components/PageIntro";
import { VisitSection } from "@/components/VisitSection";
import { about, services, site, values } from "@/content/site";
import { slug } from "@/lib/slug";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

const photos = [
  { src: "/images/photos/treatment-room.jpg", alt: "Treatment room with a plant and warm cove lighting" },
  { src: "/images/photos/arch-walk.jpg", alt: "Guest walking past an arched doorway" },
  { src: "/images/photos/candles-oil.jpg", alt: "Candles, a dropper bottle and a folded towel on a wooden tray" },
];

const number = (index: number) => `(${String(index + 1).padStart(2, "0")})`;

export default function AboutPage() {
  return (
    <main id="top" className="flex-1">
      <PageIntro eyebrow={about.eyebrow} heading={about.heading}>
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 md:col-span-5">
            {photos.map((photo, index) => (
              <div
                key={photo.src}
                className={`relative overflow-hidden rounded-[3px] ${index === 0 ? "col-span-2" : ""}`}
                style={{ aspectRatio: index === 0 ? 0.8 : 0.75 }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={index === 0 ? "(min-width: 768px) 40vw, 90vw" : "(min-width: 768px) 20vw, 45vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-umber md:col-span-6 md:col-start-7">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="pt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">{about.closing}</p>
          </div>
        </div>
      </PageIntro>

      <section data-section="Approach" className="bg-linen px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>Approach</Eyebrow>
          <ol className="mt-12">
            {values.map((value, index) => (
              <li key={value.title} className="grid gap-4 border-t border-sand py-10 md:grid-cols-12 md:gap-8">
                <p className="text-sm font-medium text-clay md:col-span-1">{number(index)}</p>
                <h2 className="text-3xl leading-[1] font-bold tracking-[-0.035em] uppercase md:col-span-5 md:text-5xl">
                  {value.title}
                </h2>
                <p className="max-w-md leading-relaxed text-umber md:col-span-5 md:col-start-8">{value.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-section="Offerings" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>What we offer</Eyebrow>
          <p className="mt-10 text-[26px] leading-[1.18] font-semibold tracking-[-0.025em] text-[#131313] md:text-[36px]">
            {services.map((service, index) => (
              <span key={service.name}>
                <Link href={`/menu#${slug(service.name)}`} className="transition-colors hover:text-clay">
                  {service.name}
                  <sup className="ml-0.5 align-super text-[0.38em] font-medium tracking-normal">
                    {number(index)}
                  </sup>
                </Link>
                {index < services.length - 1 && <span className="text-[#c4c4bf]"> / </span>}
              </span>
            ))}
          </p>
          <div className="mt-12">
            <MoreLink href="/menu">View the full menu</MoreLink>
          </div>
        </div>
      </section>

      <InvitationBand />
      <VisitSection />
    </main>
  );
}
