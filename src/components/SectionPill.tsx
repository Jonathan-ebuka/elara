"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { scrollToY } from "@/lib/scroll";

/**
 * Bottom-centre pill naming the section in view, with a "Discover +" link to
 * the next one.
 *
 * Sections opt in with `data-section="Name"`. A section can change its own
 * label while it is in view (the pinned gallery does, as it moves on to its
 * values) by setting `data-section-current`.
 */
export function SectionPill() {
  const [name, setName] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      for (const el of document.querySelectorAll<HTMLElement>("[data-section]")) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= middle && rect.bottom > middle) {
          setName(el.dataset.sectionCurrent || el.dataset.section || "");
          return;
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // Re-read the sections after moving to another page.
  }, [pathname]);

  const discover = () => {
    const current = window.scrollY;
    for (const el of document.querySelectorAll<HTMLElement>("[data-section]")) {
      const top = el.getBoundingClientRect().top + current;
      if (top > current + 2) {
        scrollToY(top);
        return;
      }
    }
  };

  if (!name) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <button
        type="button"
        onClick={discover}
        className="flex items-center gap-5 rounded-full bg-[#131313] py-2.5 pr-3 pl-5 text-[12px] font-medium whitespace-nowrap text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)]"
      >
        <span key={name} className="animate-fade-in">
          <span className="text-white/40">[</span> {name} <span className="text-white/40">]</span>
        </span>
        <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
          Discover <span aria-hidden>+</span>
        </span>
      </button>
    </div>
  );
}
