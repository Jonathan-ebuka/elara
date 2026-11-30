"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef } from "react";
import type { GalleryImage } from "@/content/site";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/useMediaQuery";
import { Gallery, buildGallery } from "./Gallery";
import { PinnedValues, buildValues } from "./PinnedValues";
import { StaticSequence } from "./StaticSequence";
import { ZoomTransition, buildBackdropDrift, buildZoom } from "./ZoomTransition";

/**
 * Scroll budget for each phase, in viewport heights. Everything runs on one
 * pinned, scrubbed timeline, so it all reverses when scrolling back up.
 */
const GALLERY = 1.2;
const ZOOM = 1;
const VALUE_STEP = 1;

type Props = {
  title: string;
  images: readonly GalleryImage[];
  focus: { src: string; alt: string };
  marker: { index: string; word: string };
  values: readonly { title: string; text: string }[];
  /** Pill labels for the gallery and values phases. */
  labels: { gallery: string; values: string };
};

/**
 * Floating gallery → zoom into one photo → pinned values over that photo.
 * With reduced motion, a plain static version is shown instead.
 */
export function GallerySequence(props: Props) {
  const reduced = useMediaQuery(REDUCED_MOTION);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { values, labels } = props;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (reduced || !section || !stage) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const valuesAt = GALLERY + ZOOM;
    const total = valuesAt + values.length * VALUE_STEP;
    let ctx: gsap.Context | undefined;
    let cancelled = false;

    const build = () => {
      ctx?.revert();
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${stage.clientHeight * total}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              section.dataset.sectionCurrent =
                self.progress * total >= valuesAt - 0.1 ? labels.values : labels.gallery;
            },
          },
        });

        buildGallery(tl, stage, { duration: GALLERY });
        buildZoom(tl, stage, { at: GALLERY, duration: ZOOM });
        buildBackdropDrift(tl, stage, { at: valuesAt, duration: total - valuesAt });
        const undoSplit = buildValues(tl, stage, {
          at: valuesAt,
          step: VALUE_STEP,
          horizontal: window.matchMedia("(min-width: 768px)").matches,
        });
        // Hold the last value on screen until the pin ends.
        tl.set({}, {}, total);

        return undoSplit;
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
  }, [reduced, values.length, labels.gallery, labels.values]);

  if (reduced) return <StaticSequence {...props} />;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      data-section={labels.gallery}
      aria-label={props.title}
      className="relative bg-white"
    >
      <div ref={stageRef} className="relative h-svh overflow-hidden bg-white">
        <Gallery title={props.title} images={props.images} />
        <ZoomTransition src={props.focus.src} alt={props.focus.alt} marker={props.marker} />
        <PinnedValues values={values} />
      </div>
    </section>
  );
}
