"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef } from "react";
import type { GalleryImage } from "@/content/site";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/useMediaQuery";
import { Gallery, buildGallery } from "./Gallery";
import { MenuReveal, buildMenuReveal } from "./MenuReveal";
import { StaticSequence } from "./StaticSequence";
import { ZoomTransition, buildBackdropDrift, buildZoom } from "./ZoomTransition";

/**
 * Scroll budget for each phase, in viewport heights. Everything runs on one
 * pinned, scrubbed timeline, so it all reverses when scrolling back up.
 */
const GALLERY = 1.2;
const ZOOM = 1;
/** Scroll during which the hero slides up off the still gallery, in viewport heights. */
const LEAD = 1;
/** Scroll spent filling in the menu text, in viewport heights. */
const MENU_SPAN = 2.4;

type Props = {
  title: string;
  images: readonly GalleryImage[];
  focus: { src: string; alt: string };
  marker: { index: string; word: string };
  /** Services listed over the zoomed photo, and where the menu button goes. */
  services: readonly { name: string }[];
  menuHref: string;
};

/**
 * Floating gallery → zoom into one photo → the menu filling in over that photo.
 * With reduced motion, a plain static version is shown instead.
 */
export function GallerySequence(props: Props) {
  const reduced = useMediaQuery(REDUCED_MOTION);
  const stageRef = useRef<HTMLDivElement>(null);
  const { services } = props;

  useEffect(() => {
    const stage = stageRef.current;
    if (reduced || !stage) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const valuesAt = GALLERY + ZOOM;
    const total = valuesAt + MENU_SPAN;
    let ctx: gsap.Context | undefined;
    let cancelled = false;

    const build = () => {
      ctx?.revert();
      ctx = gsap.context(() => {
        let tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${stage.clientHeight * (LEAD + total)}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // The sequence runs on its own timeline, placed after the lead-in, so
        // nothing moves while the hero is still sliding away.
        const master = tl;
        tl = gsap.timeline({ defaults: { ease: "none" } });
        master.add(tl, LEAD);

        buildGallery(tl, stage, { duration: GALLERY });
        buildZoom(tl, stage, { at: GALLERY, duration: ZOOM });
        buildBackdropDrift(tl, stage, { at: valuesAt, duration: total - valuesAt });
        buildMenuReveal(tl, stage, { at: valuesAt, duration: MENU_SPAN });
        tl.set({}, {}, total);
      }, stage);
      ScrollTrigger.refresh();
    };

    // Line splitting needs the final font metrics.
    document.fonts.ready.then(() => {
      if (!cancelled) build();
    });

    // Lines and layout change with width, so rebuild then (not on mobile
    // address-bar height changes).
    let width = window.innerWidth;
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (window.innerWidth === width) return;
        width = window.innerWidth;
        build();
      }, 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      ctx?.revert();
    };
  }, [reduced, services.length]);

  if (reduced) return <StaticSequence {...props} />;

  return (
    <section
      id="gallery"
      aria-label={props.title}
      // Starts behind the hero (one screen up), so the hero slides away over it.
      className="relative -mt-[100svh] bg-white"
    >
      <div ref={stageRef} className="relative h-svh overflow-hidden bg-white">
        <Gallery title={props.title} images={props.images} />
        <ZoomTransition src={props.focus.src} alt={props.focus.alt} marker={props.marker} />
        <MenuReveal services={services} href={props.menuHref} />
      </div>
    </section>
  );
}
