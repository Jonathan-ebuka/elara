"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A quiet, fixed hint that the page continues, shown for the whole home
 * page: a tiny "Scroll" label over a thin line. A soft light slides down the
 * line on a loop, and the line fills as the visitor moves down the page.
 * Drawn with `mix-blend-mode: difference` so it reads on light and dark
 * sections alike, and fades out at the end of the page. It sits on the right
 * edge: vertically centred on desktop, just above the nav pill on phones.
 * Fades in with the rest of the page chrome after the intro.
 */
export function ScrollCue() {
  const fill = useRef<HTMLSpanElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 1;
      if (fill.current) fill.current.style.transform = `scaleY(${progress})`;
      setAtEnd(max - window.scrollY < 160);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      data-site-chrome
      aria-hidden
      className="pointer-events-none fixed right-5 bottom-28 z-40 text-white mix-blend-difference sm:right-8 md:top-1/2 md:bottom-auto md:-translate-y-1/2"
    >
      <div
        className={`flex flex-col items-center gap-2.5 transition-opacity duration-700 ${atEnd ? "opacity-0" : "opacity-100"}`}
      >
        <span className="text-[10px] font-medium tracking-[0.18em] uppercase">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/25 md:h-16">
          <span ref={fill} className="absolute inset-0 origin-top bg-white/60" style={{ transform: "scaleY(0)" }} />
          <span className="scroll-cue-light absolute inset-x-0 top-0 block h-1/2 bg-gradient-to-b from-transparent via-white to-transparent" />
        </span>
      </div>
    </div>
  );
}
