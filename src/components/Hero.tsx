"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";

type Props = {
  /** Headline lines, top to bottom. The first is dark, the rest grey. */
  lines: readonly string[];
  /** Image pool. Each character gets `tiles[index % tiles.length]`. */
  tiles: readonly string[];
  cta: { label: string; href: string };
  note: string;
};

/** How far outside a letter's box the cursor still counts as on it, in em. */
const REACH_EM = 0.2;
/** Fraction of the remaining distance covered per 60fps frame (~230ms to settle). */
const EASE = 0.18;
const MAX_SCALE = 1.05;
const SETTLED = 0.004;

const EFFECT_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeToEffectQuery(onChange: () => void) {
  const query = window.matchMedia(EFFECT_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True only for a mouse-like pointer with motion allowed; false on the server. */
function useEffectEnabled() {
  return useSyncExternalStore(
    subscribeToEffectQuery,
    () => window.matchMedia(EFFECT_QUERY).matches,
    () => false,
  );
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

type Char = {
  slot: HTMLElement;
  glyph: HTMLElement;
  tile: HTMLElement;
  shadow: HTMLElement;
  /** Centre of the character in page coordinates. */
  x: number;
  y: number;
  /** Half the character box's width and height. */
  halfWidth: number;
  halfHeight: number;
  /** Eased influence, 0 (plain letter) to 1 (fully a tile). */
  value: number;
};

function paint(char: Char) {
  const v = char.value;
  if (v === 0) {
    // Back to the untouched stylesheet state.
    char.slot.style.zIndex = "";
    char.glyph.style.opacity = "";
    char.tile.style.transform = "";
    char.tile.style.opacity = "";
    char.tile.style.filter = "";
    char.shadow.style.opacity = "";
    return;
  }
  char.slot.style.zIndex = String(Math.round(v * 100));
  char.glyph.style.opacity = String(1 - clamp01(v / 0.5));
  char.tile.style.transform = `translate(-50%, -50%) scale(${(v * MAX_SCALE).toFixed(4)})`;
  char.tile.style.opacity = String(clamp01(v / 0.25));
  char.tile.style.filter = `blur(${(2 * (1 - v)).toFixed(2)}px)`;
  char.shadow.style.opacity = String(v);
}

export function Hero({ lines, tiles, cta, note }: Props) {
  const enabled = useEffectEnabled();
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const heading = headingRef.current;
    if (!enabled || !hero || !heading) return;

    const chars: Char[] = Array.from(
      heading.querySelectorAll<HTMLElement>("[data-char]"),
      (slot) => ({
        slot,
        glyph: slot.querySelector<HTMLElement>("[data-glyph]")!,
        tile: slot.querySelector<HTMLElement>("[data-tile]")!,
        shadow: slot.querySelector<HTMLElement>("[data-shadow]")!,
        x: 0,
        y: 0,
        halfWidth: 0,
        halfHeight: 0,
        value: 0,
      }),
    );

    let reach = 0;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let lastTime = 0;

    const measure = () => {
      reach = parseFloat(getComputedStyle(heading).fontSize) * REACH_EM;
      for (const char of chars) {
        const rect = char.slot.getBoundingClientRect();
        char.halfWidth = rect.width / 2;
        char.halfHeight = rect.height / 2;
        char.x = rect.left + char.halfWidth + window.scrollX;
        char.y = rect.top + char.halfHeight + window.scrollY;
      }
    };

    const tick = (time: number) => {
      // Frame-rate independent easing: the same feel at 60Hz and 120Hz.
      const dt = lastTime ? Math.min(time - lastTime, 64) : 1000 / 60;
      lastTime = time;
      const k = 1 - Math.pow(1 - EASE, dt / (1000 / 60));

      // Exactly one letter is taken at a time: the one whose box is nearest
      // the cursor. The easing below leaves the previous letters shrinking
      // behind it, so they turn one after the other as the cursor travels.
      let active: Char | null = null;
      if (pointer) {
        let nearest = reach;
        for (const char of chars) {
          const dx = Math.max(0, Math.abs(pointer.x - char.x) - char.halfWidth);
          const dy = Math.max(0, Math.abs(pointer.y - char.y) - char.halfHeight);
          const distance = Math.hypot(dx, dy);
          if (distance < nearest) {
            nearest = distance;
            active = char;
          }
        }
      }

      let moving = false;
      for (const char of chars) {
        const target = char === active ? 1 : 0;
        if (char.value === target) continue;
        const next = char.value + (target - char.value) * k;
        if (Math.abs(target - next) < SETTLED) {
          char.value = target;
        } else {
          char.value = next;
          moving = true;
        }
        paint(char);
      }

      if (moving) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        lastTime = 0;
      }
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer = { x: event.pageX, y: event.pageY };
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };
    const onLayout = () => {
      measure();
      wake();
    };

    measure();
    document.fonts.ready.then(onLayout);
    const observer = new ResizeObserver(onLayout);
    observer.observe(heading);
    window.addEventListener("resize", onLayout);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onLayout);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      for (const char of chars) {
        char.value = 0;
        paint(char);
      }
    };
  }, [enabled, lines, tiles]);

  let charIndex = 0;

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-4rem)] flex-col bg-cream px-5 sm:px-8"
    >
      <div className="flex flex-1 items-center py-16">
        <h1
          ref={headingRef}
          aria-label={lines.join(" ")}
          className="font-display text-[9vw] leading-[0.95] font-bold tracking-[-0.035em] uppercase select-none md:text-[8.5vw]"
        >
          {lines.map((line, lineIndex) => (
            <span
              key={line}
              aria-hidden
              className={`block whitespace-pre ${lineIndex === 0 ? "text-[#131313]" : "text-[#9A9A96]"}`}
            >
              {Array.from(line, (character) => {
                const index = charIndex++;
                if (character === " ") {
                  return (
                    <span key={index} className="inline-block">
                      {" "}
                    </span>
                  );
                }
                return (
                  <span key={index} data-char className="relative inline-block">
                    <span data-glyph className="inline-block">
                      {character}
                    </span>
                    {enabled && (
                      <span
                        data-tile
                        className="pointer-events-none absolute top-1/2 left-1/2 block h-[0.95em] w-[max(100%,0.55em)] [transform:translate(-50%,-50%)_scale(0)] opacity-0"
                      >
                        <span
                          data-shadow
                          className="absolute inset-0 rounded-[7px] opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
                        />
                        <Image
                          src={tiles[index % tiles.length]}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 9vw, 11vw"
                          loading="eager"
                          draggable={false}
                          className="rounded-[7px] object-cover"
                        />
                      </span>
                    )}
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
      </div>

      <div className="flex flex-col items-start justify-between gap-6 pb-8 sm:flex-row sm:items-end">
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#131313] px-6 py-3 text-xs tracking-[0.12em] text-cream uppercase transition-colors hover:bg-umber"
        >
          {cta.label}
        </a>
        <p className="max-w-xs text-sm leading-relaxed text-[#73736f] sm:text-right">{note}</p>
      </div>
    </section>
  );
}
