"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryImage } from "@/content/site";

type Props = {
  title: string;
  images: readonly GalleryImage[];
  focus: { src: string; alt: string };
  values: readonly { title: string; text: string }[];
  labels: { gallery: string; values: string };
};

/** Reduced-motion version of the gallery sequence: no pinning or parallax, just soft fades. */
export function StaticSequence({ title, images, focus, values, labels }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      for (const el of gsap.utils.toArray<HTMLElement>("[data-fade]")) {
        gsap.from(el, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
        });
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section id="gallery" data-section={labels.gallery} className="bg-white px-5 py-24 sm:px-8">
        <h2
          data-fade
          className="text-center text-[34px] leading-none font-bold tracking-[-0.045em] uppercase md:text-[48px]"
        >
          {title}
          <sup className="ml-1 align-super text-[0.38em] font-medium tracking-normal">
            ({String(images.length).padStart(2, "0")})
          </sup>
        </h2>
        <div className="mt-16 columns-2 gap-4 md:columns-4">
          {images.map((image) => (
            <div
              key={image.src}
              data-fade
              className="relative mb-4 break-inside-avoid"
              // Very tall or very wide crops are trimmed so the grid stays even.
              style={{ aspectRatio: Math.min(Math.max(image.aspect, 0.7), 2) }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="rounded-[3px] object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section data-section={labels.values} className="relative overflow-hidden text-white">
        <Image src={focus.src} alt={focus.alt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-5 py-28 sm:px-8">
          {values.map((value) => (
            <div key={value.title} data-fade className="grid gap-4 md:grid-cols-2">
              <h3 className="text-[28px] leading-[1.05] font-semibold tracking-[-0.03em] md:text-[48px]">
                {value.title}
              </h3>
              <p className="max-w-sm text-[13px] leading-[1.6] text-white/85">{value.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
