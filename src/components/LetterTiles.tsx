"use client";

// Letters that turn into image tiles under the cursor: the markup
// (<TileLetters>) and the pointer-driven animation (useLetterTiles).

import Image from "next/image";
import {
  Fragment,
  type ReactNode,
  type RefObject,
  useEffect,
  useSyncExternalStore,
} from "react";

/** How many letters turn into tiles at once. */
const GROUP_SIZE = 3;
/** Every tile is the same size, in em of the headline font. */
export const TILE_WIDTH_EM = 0.66;
export const TILE_HEIGHT_EM = 0.9;
/** Space between neighbouring tiles in the row, in em. */
const TILE_GAP_EM = 0.06;
/**
 * Spring stiffness (rad/s) of a critically damped spring: smooth, no overshoot,
 * and it keeps its velocity when the target changes mid-flight. Settles in ~0.3s.
 */
const SPRING = 15;
/**
 * The cursor must cross this far (fraction of a letter's width) past the current
 * letter before the group moves on, so it doesn't flicker on letter boundaries.
 */
const HYSTERESIS = 0.15;

const EFFECT_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeToEffectQuery(onChange: () => void) {
  const query = window.matchMedia(EFFECT_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True only for a mouse-like pointer with motion allowed; false on the server. */
export function useTileEffectEnabled() {
  return useSyncExternalStore(
    subscribeToEffectQuery,
    () => window.matchMedia(EFFECT_QUERY).matches,
    () => false,
  );
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
/** Smooth ease-out for mapping 0–1 progress onto visual properties. */
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** A value animated by a critically damped spring. */
type Spring = { value: number; velocity: number; target: number };

/** Advance a critically damped spring by `dt` seconds (exact, so it never goes unstable). */
function step(spring: Spring, dt: number) {
  const offset = spring.value - spring.target;
  const decay = Math.exp(-SPRING * dt);
  const a = spring.velocity + SPRING * offset;
  spring.value = spring.target + (offset + a * dt) * decay;
  spring.velocity = (spring.velocity - SPRING * a * dt) * decay;
}

function isSettled(spring: Spring, epsilon: number) {
  return (
    Math.abs(spring.value - spring.target) < epsilon &&
    Math.abs(spring.velocity) < epsilon * 10
  );
}

function snap(spring: Spring) {
  spring.value = spring.target;
  spring.velocity = 0;
}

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
  /** Which headline line it sits on, and its position among that line's letters. */
  line: number;
  order: number;
  /** 0 = plain letter, 1 = fully a tile. */
  presence: Spring;
  /** Horizontal offset of the tile from the letter's centre, in px. */
  shift: Spring;
  /** -1, 0 or 1: the tile's place in the row, used to tilt it as it enters. */
  side: number;
};

function paint(char: Char, fontSize: number) {
  const p = clamp01(char.presence.value);
  if (p === 0 && char.presence.target === 0) {
    // Back to the untouched stylesheet state.
    char.slot.style.zIndex = "";
    char.glyph.style.transform = "";
    char.glyph.style.opacity = "";
    char.glyph.style.filter = "";
    char.tile.style.transform = "";
    char.tile.style.opacity = "";
    char.tile.style.filter = "";
    char.shadow.style.opacity = "";
    return;
  }
  const e = easeOut(p);
  const rest = 1 - e;
  char.slot.style.zIndex = String(1 + Math.round(p * 100));

  // The letter lifts away, blurs and fades as its tile arrives.
  char.glyph.style.opacity = String(1 - clamp01(p / 0.6));
  char.glyph.style.transform = `translateY(${(-0.12 * fontSize * e).toFixed(2)}px)`;
  char.glyph.style.filter = `blur(${(6 * e).toFixed(2)}px)`;

  // The tile rises into place from slightly below, sharpening and growing.
  const scale = 0.55 + 0.45 * e;
  const rise = 0.22 * fontSize * rest;
  const tilt = 7 * rest * char.side;
  char.tile.style.transform =
    `translate(-50%, -50%) translate(${char.shift.value.toFixed(2)}px, ${rise.toFixed(2)}px) ` +
    `rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
  char.tile.style.opacity = String(clamp01(p / 0.5));
  char.tile.style.filter = `blur(${(8 * rest).toFixed(2)}px)`;
  char.shadow.style.opacity = String(e);
}

/**
 * Drives the tile effect for the letters inside `headingRef`, listening for
 * the pointer anywhere inside `hoverRef`. Runs only when `active` is true and
 * the device has a fine pointer with motion allowed.
 */
export function useLetterTiles(
  hoverRef: RefObject<HTMLElement | null>,
  headingRef: RefObject<HTMLElement | null>,
  active: boolean,
) {
  const enabled = useTileEffectEnabled() && active;

  useEffect(() => {
    const hero = hoverRef.current;
    const heading = headingRef.current;
    if (!enabled || !hero || !heading) return;

    const lineEls = Array.from(
      heading.querySelectorAll<HTMLElement>("[data-line]"),
    );
    const chars: Char[] = lineEls.flatMap((lineEl, line) =>
      Array.from(
        lineEl.querySelectorAll<HTMLElement>("[data-char]"),
        (slot, order) => ({
          slot,
          glyph: slot.querySelector<HTMLElement>("[data-glyph]")!,
          tile: slot.querySelector<HTMLElement>("[data-tile]")!,
          shadow: slot.querySelector<HTMLElement>("[data-shadow]")!,
          x: 0,
          y: 0,
          halfWidth: 0,
          halfHeight: 0,
          line,
          order,
          presence: { value: 0, velocity: 0, target: 0 },
          shift: { value: 0, velocity: 0, target: 0 },
          side: 0,
        }),
      ),
    );
    const byLine = lineEls.map((_, line) =>
      chars.filter((char) => char.line === line),
    );
    /** Each line's text box in page coordinates: first letter to last, glyph top to bottom. */
    const lineBoxes = byLine.map(() => ({
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
    }));

    let fontSize = 16;
    let pointer: { x: number; y: number } | null = null;
    /** The letter the cursor is on, kept with hysteresis. */
    let current: Char | null = null;
    let frame = 0;
    let lastTime = 0;

    const measure = () => {
      fontSize = parseFloat(getComputedStyle(heading).fontSize);
      for (const char of chars) {
        const rect = char.slot.getBoundingClientRect();
        char.halfWidth = rect.width / 2;
        char.halfHeight = rect.height / 2;
        char.x = rect.left + char.halfWidth + window.scrollX;
        char.y = rect.top + char.halfHeight + window.scrollY;
      }
      byLine.forEach((lineChars, line) => {
        const first = lineChars[0];
        const last = lineChars[lineChars.length - 1];
        lineBoxes[line] = {
          left: first.x - first.halfWidth,
          right: last.x + last.halfWidth,
          top: first.y - first.halfHeight,
          bottom: first.y + first.halfHeight,
        };
      });
    };

    /** The letter under the cursor, or null when the cursor is not on a line of text. */
    const findCurrent = (): Char | null => {
      if (!pointer) return null;
      const { x, y } = pointer;
      const line = lineBoxes.findIndex(
        (box) =>
          x >= box.left && x <= box.right && y >= box.top && y <= box.bottom,
      );
      if (line === -1) return null;

      // Stay on the current letter until the cursor is clearly past it.
      if (current && current.line === line) {
        const margin = current.halfWidth * (1 + 2 * HYSTERESIS);
        if (Math.abs(x - current.x) <= margin) return current;
      }
      let nearest = byLine[line][0];
      for (const char of byLine[line]) {
        if (Math.abs(x - char.x) < Math.abs(x - nearest.x)) nearest = char;
      }
      return nearest;
    };

    /** Point every letter's springs at where it should be for the current group. */
    const retarget = () => {
      for (const char of chars) char.presence.target = 0;
      if (!current) return;

      const lineChars = byLine[current.line];
      const size = Math.min(GROUP_SIZE, lineChars.length);
      const start = Math.min(
        Math.max(current.order - Math.floor(size / 2), 0),
        lineChars.length - size,
      );
      const group = lineChars.slice(start, start + size);

      // Lay the equal tiles out as a tidy row centred over the group of letters.
      const first = group[0];
      const last = group[group.length - 1];
      const centre = (first.x - first.halfWidth + last.x + last.halfWidth) / 2;
      const pitch = (TILE_WIDTH_EM + TILE_GAP_EM) * fontSize;

      group.forEach((char, k) => {
        const slotOffset = k - (size - 1) / 2;
        char.presence.target = 1;
        char.shift.target = centre + slotOffset * pitch - char.x;
        char.side = Math.sign(slotOffset);
        // A tile that is (nearly) hidden appears straight in its slot instead
        // of sliding in from wherever it was last time.
        if (char.presence.value < 0.05) snap(char.shift);
      });
    };

    const tick = (time: number) => {
      const dt = lastTime ? Math.min(time - lastTime, 50) / 1000 : 1 / 60;
      lastTime = time;

      const next = findCurrent();
      if (next !== current) {
        current = next;
        retarget();
      }

      let moving = false;
      for (const char of chars) {
        if (isSettled(char.presence, 0.002) && isSettled(char.shift, 0.2)) {
          if (
            char.presence.value !== char.presence.target ||
            char.shift.value !== char.shift.target
          ) {
            snap(char.presence);
            snap(char.shift);
            paint(char, fontSize);
          }
          continue;
        }
        step(char.presence, dt);
        step(char.shift, dt);
        moving = true;
        paint(char, fontSize);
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
      current = null;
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
        snap(Object.assign(char.presence, { target: 0 }));
        paint(char, fontSize);
      }
    };
  }, [enabled, hoverRef, headingRef]);
}

/**
 * One span per character, each holding its glyph and (when `withTiles`) a
 * hidden image tile. Lines are separated by `separator`.
 */
export function TileLetters({
  lines,
  tiles,
  withTiles,
  lineClassName,
  separator = null,
}: {
  lines: readonly string[];
  tiles: readonly string[];
  withTiles: boolean;
  lineClassName: (lineIndex: number) => string;
  separator?: ReactNode;
}) {
  let charIndex = 0;
  const enabled = withTiles;
  return (
    <>
      {lines.map((line, lineIndex) => (
        <Fragment key={line}>
          {lineIndex > 0 && separator}
          <span
            data-line
            aria-hidden
            className={`md:whitespace-pre ${lineClassName(lineIndex)}`}
          >
            {line.split(" ").map((word, wordIndex, words) => {
              // Each word's letters stay together so lines only break between words.
              const letters = Array.from(word, (character) => {
                const index = charIndex++;
                return (
                  <span key={index} data-char className="relative inline-block">
                    <span
                      data-glyph
                      className="inline-block will-change-[transform,opacity,filter]"
                    >
                      {character}
                    </span>
                    {enabled && (
                      <span
                        data-tile
                        className="pointer-events-none absolute top-1/2 left-1/2 block h-[var(--tile-h)] w-[var(--tile-w)] [transform:translate(-50%,-50%)_scale(0)] opacity-0 will-change-[transform,opacity,filter]"
                      >
                        <span
                          data-shadow
                          className="absolute inset-0 rounded-[7px] opacity-0 shadow-[0_10px_28px_rgba(0,0,0,0.16)]"
                        />
                        <Image
                          src={tiles[index % tiles.length]}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 8vw, 10vw"
                          loading="eager"
                          draggable={false}
                          className="rounded-[7px] object-cover"
                        />
                      </span>
                    )}
                  </span>
                );
              });
              if (wordIndex < words.length - 1) charIndex++; // the space keeps its tile index
              return (
                <Fragment key={wordIndex}>
                  <span className="inline-block whitespace-nowrap">
                    {letters}
                  </span>
                  {wordIndex < words.length - 1 && " "}
                </Fragment>
              );
            })}
          </span>
        </Fragment>
      ))}
    </>
  );
}

/** Touch screens (no hover) with motion allowed: the headline animates itself. */
const AUTO_QUERY = "(hover: none), (pointer: coarse)";

export function useAutoTileEnabled() {
  return useSyncExternalStore(
    (onChange) => {
      const queries = [
        window.matchMedia(AUTO_QUERY),
        window.matchMedia("(prefers-reduced-motion: reduce)"),
      ];
      queries.forEach((query) => query.addEventListener("change", onChange));
      return () =>
        queries.forEach((query) =>
          query.removeEventListener("change", onChange),
        );
    },
    () =>
      window.matchMedia(AUTO_QUERY).matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Letters per second the current travels at, and the pause between passes. */
const FLOW_SPEED = 3.2;
const FLOW_PAUSE = 1.4;
/** How far either side of the current a letter starts to show its tile, in letters. */
const FLOW_REACH = 1.1;

/**
 * Touch-screen version of the tile effect: with no cursor to follow, a
 * "current" runs through the headline on its own, letter by letter in
 * reading order. The letter it is passing turns fully into its photo while
 * the neighbours swell and fade on either side, so the photo seems to flow
 * from one letter into the next rather than jump. Loops with a short rest,
 * and sleeps while the headline is off screen.
 */
export function useAutoLetterTiles(
  headingRef: RefObject<HTMLElement | null>,
  active: boolean,
) {
  const enabled = useAutoTileEnabled() && active;

  useEffect(() => {
    const heading = headingRef.current;
    if (!enabled || !heading) return;

    const chars: Char[] = Array.from(
      heading.querySelectorAll<HTMLElement>("[data-char]"),
      (slot, order) => ({
        slot,
        glyph: slot.querySelector<HTMLElement>("[data-glyph]")!,
        tile: slot.querySelector<HTMLElement>("[data-tile]")!,
        shadow: slot.querySelector<HTMLElement>("[data-shadow]")!,
        x: 0,
        y: 0,
        halfWidth: 0,
        halfHeight: 0,
        line: 0,
        order,
        presence: { value: 0, velocity: 0, target: 0 },
        shift: { value: 0, velocity: 0, target: 0 },
        side: 0,
      }),
    ).filter((char) => char.tile);
    if (!chars.length) return;

    const cycle = (chars.length + FLOW_REACH * 2) / FLOW_SPEED + FLOW_PAUSE;
    let fontSize = parseFloat(getComputedStyle(heading).fontSize);
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let visible = true;

    const tick = (time: number) => {
      const dt = last ? Math.min(time - last, 50) / 1000 : 1 / 60;
      last = time;
      elapsed = (elapsed + dt) % cycle;
      // Position of the current, in letters; it starts just before the first.
      const position = elapsed * FLOW_SPEED - FLOW_REACH;
      for (const char of chars) {
        const distance = Math.abs(char.order - position);
        const t = clamp01(1 - distance / FLOW_REACH);
        char.presence.target = t * t * (3 - 2 * t);
        step(char.presence, dt);
        paint(char, fontSize);
      }
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(heading);
    const onResize = () => {
      fontSize = parseFloat(getComputedStyle(heading).fontSize);
    };
    window.addEventListener("resize", onResize);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      for (const char of chars) {
        snap(Object.assign(char.presence, { target: 0 }));
        paint(char, fontSize);
      }
    };
  }, [enabled, headingRef]);
}
