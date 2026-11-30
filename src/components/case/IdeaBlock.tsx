"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";
import { Fragment, useRef } from "react";
import { prefersReducedMotion } from "@/lib/pageVisible";

gsap.registerPlugin(SplitText);

type Props = {
  label: string;
  image: { src: string; alt: string };
  paragraphs: string[];
  link: { label: string; href: string };
};

/** Small photo on the left; a label and two paragraphs on the right, revealed line by line. */
export function IdeaBlock({ label, image, paragraphs, link }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const frame = q("[data-idea-image]")[0];
      const text = q("[data-idea-text]");
      const trigger = { trigger: root.current, start: "top 80%", once: true };

      if (prefersReducedMotion()) {
        gsap.fromTo([frame, q("[data-idea-label]")[0], ...text], { opacity: 0 }, { opacity: 1, duration: 0.3, scrollTrigger: trigger });
        return;
      }
      gsap.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out", scrollTrigger: trigger });
      gsap.fromTo(frame.querySelector("img"), { scale: 1.2 }, { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: trigger });
      gsap.fromTo(q("[data-idea-label]")[0], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: trigger });
      document.fonts.ready.then(() => {
        gsap.set(text, { opacity: 1 });
        const lines = text.flatMap((p) => SplitText.create(p, { type: "lines", mask: "lines" }).lines);
        gsap.from(lines, { yPercent: 100, duration: 0.9, stagger: 0.05, ease: "power3.out", delay: 0.15, scrollTrigger: trigger });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grid grid-cols-12 gap-4 px-4 pb-28 md:px-6 md:pb-40">
      <div
        data-idea-image
        className="relative col-span-12 aspect-[4/3] overflow-hidden sm:col-span-6 md:col-span-3"
        style={{ clipPath: "inset(100% 0% 0% 0%)" }}
      >
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
      </div>
      <div className="col-span-12 mt-8 md:col-span-5 md:col-start-7 md:mt-0">
        <h2 data-idea-label className="text-[20px] leading-none font-bold tracking-[-0.02em] uppercase opacity-0">
          {label}
        </h2>
        <div className="mt-6 max-w-[520px] space-y-5 text-[15px] leading-[1.6] text-[#F2F2F2]/85">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} data-idea-text className="opacity-0">
              {paragraph.split("{link}").map((part, index, parts) => (
                <Fragment key={index}>
                  {part}
                  {index < parts.length - 1 && (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-1 underline-offset-4 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  )}
                </Fragment>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
