"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { RollText } from "./RollText";

type Photo = { src: string; alt: string; wide?: boolean };

/**
 * Editorial photo grid: portraits in single columns, `wide` photos across
 * two. Clicking a photo opens it full-screen; arrow keys step through and
 * Escape closes.
 */
export function PhotoGrid({ photos }: { photos: readonly Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (by: number) => setOpen((index) => (index === null ? null : (index + by + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className="grid grid-flow-dense grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {photos.map((photo, index) => (
          <li
            key={photo.src}
            data-reveal="image"
            data-reveal-delay={String((index % 3) * 0.08)}
            className={photo.wide ? "col-span-2" : ""}
          >
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open photo: ${photo.alt}`}
              className={`group relative block w-full overflow-hidden rounded-[3px] bg-linen ${
                photo.wide ? "aspect-[3/2]" : "aspect-[3/4]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={photo.wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white/0 transition-colors duration-300 group-hover:text-white/90">
                ({String(index + 1).padStart(2, "0")})
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="animate-fade-in fixed inset-0 z-[90] flex flex-col bg-[#0E0E0E]/95 text-[#EDE9E3]"
          onClick={close}
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-5 text-[13px] sm:px-8">
            <span>
              {String(open + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={close} className="roll-host">
              <RollText>Close</RollText>
            </button>
          </div>
          <div className="relative flex-1" onClick={(event) => event.stopPropagation()}>
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="animate-fade-in object-contain" />
          </div>
          <div className="flex h-16 shrink-0 items-center justify-between px-5 text-[13px] sm:px-8" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} className="roll-host">
              <RollText>← Previous</RollText>
            </button>
            <p className="hidden max-w-md truncate text-white/60 md:block">{current.alt}</p>
            <button type="button" onClick={() => step(1)} className="roll-host">
              <RollText>Next →</RollText>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
