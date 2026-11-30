"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/pageVisible";

gsap.registerPlugin(SplitText);

/**
 * Big statement headline revealed word by word: each word slides up out of
 * its own mask, a beat after the one before, so the lines land ragged.
 */
export function Statement({ text }: { text: string }) {
  const root = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      if (prefersReducedMotion()) {
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, scrollTrigger: { trigger: el, start: "top 80%", once: true } });
        return;
      }
      document.fonts.ready.then(() => {
        gsap.set(el, { opacity: 1 });
        const split = SplitText.create(el, { type: "words", mask: "words" });
        gsap.from(split.words, {
          yPercent: 100,
          duration: 0.8,
          stagger: 0.03,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );
  return (
    <section className="px-4 pt-24 pb-28 md:px-6 md:pt-32 md:pb-40">
      <h2
        ref={root}
        className="max-w-[1100px] text-[9vw] leading-[0.95] font-bold tracking-[-0.045em] uppercase opacity-0 md:max-w-[75%] md:text-[5vw]"
      >
        {text}
      </h2>
    </section>
  );
}
