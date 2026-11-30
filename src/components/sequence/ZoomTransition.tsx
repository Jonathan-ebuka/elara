import { gsap } from "gsap";
import Image from "next/image";
import { LAYER_TRAVEL } from "./Gallery";
import type { GalleryLayer } from "@/content/site";

/** The focus image's media is taller than the stage so it can drift up later. */
const MEDIA_HEIGHT = 1.15;
/** How far the other images are flung past their own position as the camera flies in. */
const PUSH = 1.6;

type Props = {
  src: string;
  alt: string;
  marker: { index: string; word: string };
};

/**
 * One portrait photo in the gallery that opens up to fill the screen, with
 * the dark shade and hairlines that are drawn over it once it does.
 */
export function ZoomTransition({ src, alt, marker }: Props) {
  return (
    <>
      <div
        data-focus
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ zIndex: 2, clipPath: "inset(50% 50% 50% 50%)" }}
      >
        <div
          data-focus-media
          className="absolute inset-x-0 top-0 will-change-transform"
          style={{
            height: `${MEDIA_HEIGHT * 100}%`,
            transformOrigin: `50% ${(50 / MEDIA_HEIGHT).toFixed(3)}%`,
          }}
        >
          <Image src={src} alt={alt} fill sizes="100vw" loading="eager" className="object-cover" />
        </div>
        <div data-focus-shade className="absolute inset-0 bg-black opacity-0" />
      </div>

      <div
        data-focus-lines
        aria-hidden
        className="pointer-events-none absolute inset-0 text-[12px] font-medium text-white/70 uppercase opacity-0"
        style={{ zIndex: 7 }}
      >
        <div className="absolute inset-x-0 top-[15%] h-px bg-white/15" />
        <span className="absolute top-[15%] left-5 -translate-y-[calc(100%+0.6rem)] sm:left-8">
          {marker.index}
        </span>
        <span className="absolute top-[15%] right-5 -translate-y-[calc(100%+0.6rem)] sm:right-8">
          {marker.word}
        </span>
        <div className="absolute inset-y-0 right-[9vw] w-px bg-white/15" />
      </div>
    </>
  );
}

/** Size of the focus photo while it is still one card in the gallery. */
function cardSize(stage: HTMLElement) {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const cardWidth = width >= 768 ? width * 0.2 : width * 0.52;
  const cardHeight = Math.min(cardWidth * 1.3, height * 0.7);
  return { width, height, cardWidth, cardHeight };
}

function cardClip(stage: HTMLElement) {
  const { width, height, cardWidth, cardHeight } = cardSize(stage);
  const x = (width - cardWidth) / 2;
  const y = (height - cardHeight) / 2;
  return `inset(${y}px ${x}px ${y}px ${x}px round 4px)`;
}

/**
 * Phase 1: the focus card rises with the mid layer and lands in the centre.
 * Phase 2 (from `at`): its clip opens to the full viewport while its photo
 * grows to fill it (scaling down → 1, never up), every other image swells and
 * flies outward past the edges, and the shade and hairlines fade in.
 */
export function buildZoom(
  tl: gsap.core.Timeline,
  stage: HTMLElement,
  { at, duration }: { at: number; duration: number },
) {
  const focus = stage.querySelector<HTMLElement>("[data-focus]")!;
  const media = stage.querySelector<HTMLElement>("[data-focus-media]")!;

  tl.fromTo(
    focus,
    { y: () => (stage.clientHeight * -LAYER_TRAVEL.mid) / 100 },
    { y: 0, duration: at, ease: "none" },
    0,
  );

  tl.set(focus, { zIndex: 6 }, at);
  tl.fromTo(
    focus,
    { clipPath: () => cardClip(stage) },
    { clipPath: "inset(0px 0px 0px 0px round 0px)", duration, ease: "none" },
    at,
  );
  tl.fromTo(
    media,
    {
      scale: () => {
        const { height, cardHeight, width, cardWidth } = cardSize(stage);
        return Math.min(1, Math.max(cardHeight / height, cardWidth / width) * 1.04);
      },
    },
    { scale: 1, duration, ease: "none" },
    at,
  );

  for (const item of stage.querySelectorAll<HTMLElement>("[data-gallery-item]")) {
    const inner = item.querySelector("[data-gallery-inner]");
    const travel = LAYER_TRAVEL[item.dataset.galleryItem as GalleryLayer];
    const offset = () => {
      const { width, height } = cardSize(stage);
      return {
        x: item.offsetLeft + item.offsetWidth / 2 - width / 2,
        y: item.offsetTop + item.offsetHeight / 2 + (height * travel) / 100 - height / 2,
      };
    };
    tl.fromTo(
      inner,
      { x: 0, y: 0, scale: 1, opacity: 1 },
      {
        x: () => offset().x * PUSH,
        y: () => offset().y * PUSH,
        scale: 2.4,
        opacity: 0,
        duration,
        ease: "none",
      },
      at,
    );
  }

  tl.fromTo(
    "[data-focus-shade]",
    { opacity: 0 },
    { opacity: 0.4, duration: duration * 0.6, ease: "none" },
    at + duration * 0.4,
  );
  tl.fromTo(
    "[data-focus-lines]",
    { opacity: 0 },
    { opacity: 1, duration: duration * 0.4, ease: "none" },
    at + duration * 0.6,
  );
}

/** Slow upward drift of the full-screen photo while the values play over it. */
export function buildBackdropDrift(
  tl: gsap.core.Timeline,
  stage: HTMLElement,
  { at, duration }: { at: number; duration: number },
) {
  tl.fromTo(
    stage.querySelector("[data-focus-media]"),
    { yPercent: 0 },
    { yPercent: -12, duration, ease: "none" },
    at,
  );
}
