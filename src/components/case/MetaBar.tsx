"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/pageVisible";
import { fadeInOnEnter } from "./Reveal";

/** Thin row of muted labels at the top of the dark section. */
export function MetaBar({ category, detail }: { category: string; detail: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => fadeInOnEnter(root.current!, prefersReducedMotion()), { scope: root });
  return (
    <div
      ref={root}
      className="flex justify-between gap-6 border-b border-white/12 px-4 py-4 font-display text-[11px] tracking-[0.04em] text-[#8A8A8A] uppercase opacity-0 md:px-6"
    >
      <span>{category}</span>
      <span className="text-right">{detail}</span>
    </div>
  );
}
