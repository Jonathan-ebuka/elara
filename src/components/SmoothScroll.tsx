"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { REDUCED_MOTION } from "@/lib/useMediaQuery";
import { jumpToY, setLenis } from "@/lib/scroll";

/**
 * Inertial page scrolling with Lenis, driven by GSAP's ticker so it stays in
 * lockstep with ScrollTrigger. Off when the visitor prefers reduced motion.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const firstRender = useRef(true);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION).matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: false });
    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    setLenis(lenis);

    return () => {
      setLenis(null);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // After moving to another page, start at its top, or at the #section the
  // link named. Pinned sections only reach their final layout once fonts load
  // and ScrollTrigger refreshes, so the jump is repeated after those.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const go = () => {
      const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
      jumpToY(target ? target.getBoundingClientRect().top + window.scrollY : 0);
    };
    go();
    let active = true;
    document.fonts.ready.then(() => requestAnimationFrame(() => active && go()));
    ScrollTrigger.addEventListener("refresh", go);
    const stop = window.setTimeout(() => {
      active = false;
      ScrollTrigger.removeEventListener("refresh", go);
    }, 1500);
    return () => {
      active = false;
      window.clearTimeout(stop);
      ScrollTrigger.removeEventListener("refresh", go);
    };
  }, [pathname]);

  return null;
}
