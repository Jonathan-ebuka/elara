import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow: string;
  heading: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, heading, children, className = "" }: Props) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.3em] text-clay">{eyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">{heading}</h2>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
