import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

type Props = {
  id: string;
  eyebrow: string;
  heading: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, heading, children, className = "" }: Props) {
  return (
    <section
      id={id}
      data-section={eyebrow}
      className={`scroll-mt-16 px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-6 max-w-4xl text-5xl leading-[0.95] font-bold tracking-[-0.035em] uppercase sm:text-7xl">
          {heading}
        </h2>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
