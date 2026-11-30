import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { ServiceCard } from "@/components/ServiceCard";
import { VisitSection } from "@/components/VisitSection";
import { menu, services, site, values, visit } from "@/content/site";

export const metadata: Metadata = {
  title: "Menu",
  description: `${menu.intro} ${services.map((service) => service.name).join(", ")}.`,
};

const strip = [
  { src: "/images/photos/reformer-weights.jpg", alt: "Light hand weights on a reformer in the sun" },
  { src: "/images/photos/step-class.jpg", alt: "Step class in silhouette against a warm glow" },
  { src: "/images/photos/ball-pose.jpg", alt: "Sculpt class leg lift with a small ball" },
];

export default function MenuPage() {
  return (
    <main id="top" className="flex-1">
      <PageIntro eyebrow={menu.eyebrow} heading={menu.heading}>
        <p className="mt-8 max-w-xl text-xl font-medium tracking-[-0.01em] text-umber">{menu.intro}</p>
      </PageIntro>

      <section aria-label="Studio" className="bg-cream px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-3">
          {strip.map((photo) => (
            <div key={photo.src} className="relative aspect-[3/4] overflow-hidden rounded-[3px]">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1152px) 380px, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Services" className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index} />
          ))}
          <div className="flex flex-col justify-between gap-10 rounded-[10px] bg-umber p-6 text-cream sm:p-7 lg:col-span-2">
            <p className="text-[12px] font-medium uppercase">Not sure where to start?</p>
            <p className="max-w-xl text-2xl leading-[1.05] font-bold tracking-[-0.03em] uppercase md:text-4xl">
              {values[0].text}
            </p>
            <div>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-cream px-7 py-3.5 text-xs font-medium tracking-[0.06em] text-ink uppercase transition-colors hover:bg-white"
              >
                {visit.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      <VisitSection />
    </main>
  );
}
