"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/pageVisible";

type Stat = { value: number; suffix?: string; label: string };

const format = (value: number, suffix = "") => `${Math.round(value).toLocaleString("en-GB")}${suffix}`;

/**
 * Rows of big numbers and labels. As the block enters, each row in turn draws
 * its hairline, slides its number and label up, and counts the number up.
 */
export function StatsList({ stats }: { stats: Stat[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-stat-row]", root.current);
      const reduced = prefersReducedMotion();
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
      rows.forEach((row, index) => {
        const at = index * 0.1;
        const content = row.querySelectorAll("[data-stat-in]");
        if (reduced) {
          tl.fromTo(row, { opacity: 0 }, { opacity: 1, duration: 0.3 }, at);
          return;
        }
        tl.fromTo(row.querySelector("[data-stat-line]"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut" }, at)
          .fromTo(content, { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: "power3.out" }, at + 0.15);
        const number = row.querySelector<HTMLElement>("[data-stat-number]")!;
        const stat = stats[index];
        const counter = { value: 0 };
        tl.to(
          counter,
          { value: stat.value, duration: 1.2, ease: "power2.out", onUpdate: () => (number.textContent = format(counter.value, stat.suffix)) },
          at + 0.15,
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-4 pb-28 md:px-6 md:pb-40">
      {stats.map((stat) => (
        <div key={stat.label} data-stat-row className="relative grid grid-cols-12 gap-4 py-6 md:py-8">
          <span data-stat-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-white/12" />
          <div className="col-span-12 overflow-hidden md:col-span-5">
            <p data-stat-in className="text-[16vw] leading-[0.9] font-bold tracking-[-0.045em] md:text-[4vw]">
              <span data-stat-number>{format(stat.value, stat.suffix)}</span>
            </p>
          </div>
          <div className="col-span-12 overflow-hidden md:col-span-6 md:col-start-7 md:self-end">
            <p data-stat-in className="text-[14px] leading-tight font-semibold tracking-[0.02em] uppercase">
              {stat.label}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
