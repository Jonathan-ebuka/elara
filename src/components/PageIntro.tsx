import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

/** Opening block of an inner page: bracketed label, large heading and optional content below. */
export function PageIntro({
  eyebrow,
  heading,
  children,
  className = "bg-cream",
}: {
  eyebrow: string;
  heading: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`px-5 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div data-reveal="up">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 data-reveal="lines" data-reveal-delay="0.1" className="mt-6 max-w-5xl text-[12vw] leading-[0.92] font-bold tracking-[-0.04em] uppercase md:text-[7vw] xl:text-[100px]">
          {heading}
        </h1>
        {children}
      </div>
    </section>
  );
}
