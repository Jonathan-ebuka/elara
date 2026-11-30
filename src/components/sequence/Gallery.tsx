import { gsap } from "gsap";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { GalleryImage, GalleryLayer } from "@/content/site";

/** How far each depth layer travels up during the gallery phase, in % of the viewport height. */
export const LAYER_TRAVEL: Record<GalleryLayer, number> = { far: -45, mid: -100, near: -170 };

/**
 * Stacking, back to front: far images, mid images, the title, mid images
 * flagged `overTitle`, then near images. Each group is one moving layer.
 */
const GROUPS = [
  { key: "far", layer: "far", z: 1 },
  { key: "mid", layer: "mid", z: 2 },
  { key: "mid-over", layer: "mid", z: 4 },
  { key: "near", layer: "near", z: 5 },
] as const;

const TITLE_Z = 3;

const SIZES: Record<GalleryLayer, string> = {
  far: "(min-width: 768px) 10vw, 22vw",
  mid: "(min-width: 768px) 16vw, 32vw",
  near: "(min-width: 768px) 22vw, 50vw",
};

type Props = { title: string; images: readonly GalleryImage[] };

/** Scattered images in three depth layers around a centred title. */
export function Gallery({ title, images }: Props) {
  return (
    <>
      {GROUPS.map((group) => (
        <div
          key={group.key}
          data-gallery-layer={group.layer}
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ zIndex: group.z }}
        >
          {images
            .filter(
              (image) =>
                image.layer === group.layer &&
                (group.key === "mid-over") === Boolean(image.overTitle),
            )
            .map((image) => (
              <div
                key={image.src}
                data-gallery-item={image.layer}
                className={`absolute w-[var(--wm)] md:w-[var(--w)] ${image.desktopOnly ? "hidden md:block" : ""}`}
                style={
                  {
                    left: `${image.x}vw`,
                    top: `${image.y}%`,
                    aspectRatio: image.aspect,
                    "--w": `${image.width}vw`,
                    "--wm": `${image.mobileWidth}vw`,
                  } as CSSProperties
                }
              >
                <div data-gallery-inner className="relative h-full w-full will-change-transform">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={SIZES[image.layer]}
                    loading="eager"
                    className={`rounded-[3px] object-cover ${
                      image.layer === "far" ? "opacity-35 saturate-50" : ""
                    }`}
                  />
                </div>
              </div>
            ))}
        </div>
      ))}

      <div
        className="pointer-events-none absolute inset-0 grid place-items-center px-5"
        style={{ zIndex: TITLE_Z }}
      >
        <h2
          data-gallery-title
          className="text-[34px] leading-none font-bold tracking-[-0.045em] text-[#131313] uppercase will-change-[opacity] md:text-[48px]"
        >
          {title}
          <sup className="ml-1 align-super text-[0.38em] font-medium tracking-normal">
            ({String(images.length).padStart(2, "0")})
          </sup>
        </h2>
      </div>
    </>
  );
}

/** Parallax: each layer moves up at its own speed while the title fades black → grey → gone. */
export function buildGallery(
  tl: gsap.core.Timeline,
  stage: HTMLElement,
  { duration }: { duration: number },
) {
  for (const layer of stage.querySelectorAll<HTMLElement>("[data-gallery-layer]")) {
    const travel = LAYER_TRAVEL[layer.dataset.galleryLayer as GalleryLayer];
    tl.fromTo(
      layer,
      { y: 0 },
      { y: () => (stage.clientHeight * travel) / 100, duration, ease: "none" },
      0,
    );
  }

  const title = stage.querySelector("[data-gallery-title]");
  tl.fromTo(title, { opacity: 1 }, { opacity: 0.35, duration: duration * 0.45, ease: "none" }, duration * 0.3)
    .to(title, { opacity: 0, duration: duration * 0.25, ease: "none" }, duration * 0.75);
}
