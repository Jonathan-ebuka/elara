"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/pageVisible";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/useMediaQuery";

type Photo = { src: string; alt: string };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Full-bleed strip of portrait photos running off the right edge.
 *
 * Mouse: drag (or swipe a trackpad sideways) to move it, with eased
 * momentum; the panels lean in the direction of travel in proportion to
 * speed, each photo drifts slightly inside its frame, and a small square
 * cursor with arrows follows the pointer. Touch screens, small screens and
 * reduced motion get a native swipe carousel with snapping instead.
 */
export function DragGallery({ photos }: { photos: Photo[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const fine = useMediaQuery("(pointer: fine) and (min-width: 768px)");
  const reduced = useMediaQuery(REDUCED_MOTION);
  const drag = fine && !reduced;

  // Entry: frames rise in one after another.
  useGSAP(
    () => {
      const inners = gsap.utils.toArray<HTMLElement>("[data-slide-inner]", section.current);
      if (prefersReducedMotion()) {
        gsap.fromTo(inners, { opacity: 0 }, { opacity: 1, duration: 0.3, scrollTrigger: { trigger: section.current, start: "top 80%", once: true } });
        return;
      }
      gsap.fromTo(
        inners,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: section.current, start: "top 80%", once: true } },
      );
    },
    { scope: section },
  );

  useEffect(() => {
    const el = section.current;
    const strip = track.current;
    const pointer = cursor.current;
    if (!drag || !el || !strip || !pointer) return;

    const slides = Array.from(strip.children) as HTMLElement[];
    const images = slides.map((slide) => slide.querySelector<HTMLElement>("[data-parallax]"));
    let target = 0;
    let current = 0;
    let velocity = 0;
    let skew = 0;
    let dragging = false;
    let startX = 0;
    let startTarget = 0;
    let lastMoveX = 0;
    let flick = 0;
    const mouse = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    let inside = false;
    let frame = 0;

    const minX = () => Math.min(0, el.clientWidth - strip.scrollWidth - 24);

    const tick = () => {
      const previous = current;
      current += (target - current) * 0.1;
      velocity = current - previous;
      skew += (clamp(velocity * 0.35, -8, 8) - skew) * 0.12;
      strip.style.transform = `translate3d(${current}px,0,0)`;

      const mid = window.innerWidth / 2;
      slides.forEach((slide, index) => {
        slide.style.transform = `skewX(${(-skew).toFixed(3)}deg)`;
        const rect = slide.getBoundingClientRect();
        const offset = clamp((rect.left + rect.width / 2 - mid) / mid, -1, 1);
        const image = images[index];
        if (image) image.style.transform = `translateX(${(offset * -5).toFixed(3)}%)`;
      });

      cursorPos.x += (mouse.x - cursorPos.x) * 0.15;
      cursorPos.y += (mouse.y - cursorPos.y) * 0.15;
      pointer.style.transform = `translate3d(${cursorPos.x - 14}px, ${cursorPos.y - 14}px, 0) scale(${dragging ? 0.8 : 1})`;
      pointer.style.opacity = inside ? "1" : "0";

      frame = requestAnimationFrame(tick);
    };

    const onDown = (event: PointerEvent) => {
      dragging = true;
      startX = lastMoveX = event.clientX;
      startTarget = target;
      flick = 0;
      el.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!dragging) return;
      flick = event.clientX - lastMoveX;
      lastMoveX = event.clientX;
      target = clamp(startTarget + (event.clientX - startX) * 1.1, minX(), 0);
    };
    const onUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.releasePointerCapture(event.pointerId);
      target = clamp(target + flick * 12, minX(), 0); // momentum
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      target = clamp(target - event.deltaX, minX(), 0);
    };
    const onEnter = (event: PointerEvent) => {
      inside = true;
      mouse.x = cursorPos.x = event.clientX;
      mouse.y = cursorPos.y = event.clientY;
    };
    const onLeave = () => (inside = false);

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("wheel", onWheel, { passive: false });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("wheel", onWheel);
      strip.style.transform = "";
      slides.forEach((slide) => (slide.style.transform = ""));
    };
  }, [drag]);

  return (
    <section
      ref={section}
      aria-label="Photos"
      data-lenis-prevent-touch
      className={`relative overflow-hidden bg-[#0B0B0B] py-4 ${drag ? "cursor-none select-none" : ""}`}
    >
      <div
        ref={track}
        className={
          drag
            ? "flex gap-4 pl-6 will-change-transform"
            : "flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 [scrollbar-width:none] md:px-6"
        }
      >
        {photos.map((photo) => (
          <div
            key={photo.src}
            className={`shrink-0 will-change-transform ${drag ? "h-[92vh] aspect-[2/3]" : "aspect-[2/3] h-[70svh] snap-start md:h-[85vh]"}`}
          >
            <div data-slide-inner className="relative h-full w-full overflow-hidden bg-[#1E1E1E]">
              <div data-parallax className="absolute inset-y-0 -right-[6%] -left-[6%] will-change-transform">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 62vh, 47svh"
                  draggable={false}
                  className="object-cover opacity-0 transition-opacity duration-400"
                  onLoad={(event) => (event.currentTarget.style.opacity = "1")}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {drag && (
        <div
          ref={cursor}
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-50 grid h-7 w-7 place-items-center bg-white text-[10px] leading-none text-black opacity-0 transition-opacity duration-200"
        >
          ◂▸
        </div>
      )}
    </section>
  );
}
