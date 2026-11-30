import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

type Value = { title: string; text: string };

/** Paragraph reveal timing, in timeline units (1 unit = one viewport height of scroll). */
const LINE_STAGGER = 0.06;

/**
 * A row of headings (a stack on phones) above the hairline, with each
 * value's paragraph stacked in the same spot below it.
 */
export function PinnedValues({ values }: { values: readonly Value[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 text-white" style={{ zIndex: 8 }}>
      <div
        data-values-row
        className="absolute bottom-[calc(57%+2.5rem)] left-5 flex flex-col gap-1 will-change-transform sm:left-8 md:bottom-[calc(57%+1.5rem)] md:left-[17vw] md:flex-row md:gap-[6vw]"
      >
        {values.map((value) => (
          <div key={value.title} data-value-mask className="overflow-hidden pb-[0.12em] opacity-0">
            <h3
              data-value-heading
              className="pr-4 text-[28px] leading-[1.05] font-semibold tracking-[-0.03em] will-change-transform md:text-[48px] md:whitespace-nowrap"
            >
              {value.title}
            </h3>
          </div>
        ))}
      </div>

      <div className="absolute top-[calc(43%+2rem)] right-5 left-5 grid sm:right-8 sm:left-8 md:right-auto md:left-[58vw] md:w-[24vw]">
        {values.map((value) => (
          <p
            key={value.title}
            data-value-text
            className="[grid-area:1/1] text-[13px] leading-[1.6] text-white/85"
          >
            {value.text}
          </p>
        ))}
      </div>
    </div>
  );
}

/**
 * Steps through the values, one per `step` of timeline time starting at `at`:
 * the first heading slides up out of its mask and the rest fade in; each later
 * step slides the row so the next heading lands in place and brightens, while
 * the previous paragraph fades and the next one rises in line by line.
 * Returns a cleanup that undoes the line splitting.
 */
export function buildValues(
  tl: gsap.core.Timeline,
  stage: HTMLElement,
  { at, step, horizontal }: { at: number; step: number; horizontal: boolean },
) {
  const row = stage.querySelector<HTMLElement>("[data-values-row]")!;
  const masks = Array.from(stage.querySelectorAll<HTMLElement>("[data-value-mask]"));
  const headings = Array.from(stage.querySelectorAll<HTMLElement>("[data-value-heading]"));
  const texts = Array.from(stage.querySelectorAll<HTMLElement>("[data-value-text]"));
  const splits = texts.map((text) => SplitText.create(text, { type: "lines", mask: "lines" }));

  const revealLines = (index: number, time: number) =>
    tl.fromTo(
      splits[index].lines,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.3, ease: "power3.out", stagger: LINE_STAGGER },
      time,
    );

  // Entrance.
  tl.fromTo(masks[0], { opacity: 0 }, { opacity: 1, duration: 0.01 }, at);
  tl.fromTo(headings[0], { yPercent: 110 }, { yPercent: 0, duration: 0.35, ease: "power3.out" }, at);
  tl.fromTo(
    masks.slice(1),
    { opacity: 0 },
    { opacity: 0.35, duration: 0.25, ease: "power2.out", stagger: 0.05 },
    at + 0.15,
  );
  revealLines(0, at + 0.12);

  // Each following value.
  for (let index = 1; index < masks.length; index++) {
    const time = at + index * step;
    if (horizontal) {
      tl.to(
        row,
        { x: () => masks[0].offsetLeft - masks[index].offsetLeft, duration: 0.45, ease: "none" },
        time,
      );
    }
    tl.to(masks[index], { opacity: 1, duration: 0.3, ease: "none" }, time);
    tl.to(masks[index - 1], { opacity: 0.35, duration: 0.3, ease: "none" }, time);
    tl.fromTo(texts[index - 1], { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, time);
    revealLines(index, time + 0.15);
  }

  return () => splits.forEach((split) => split.revert());
}
