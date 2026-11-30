"use client";

import { useState } from "react";
import type { Service } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { LineIllustration } from "./LineIllustration";
import { MoreLink } from "./MoreLink";

type Props = {
  eyebrow: string;
  heading: string;
  services: readonly Service[];
  /** Link to the full menu page, shown under the list. */
  moreHref?: string;
};

const number = (index: number) => `(${String(index + 1).padStart(2, "0")})`;

/**
 * The services as one large run of inline text. The selected service is
 * black and the rest grey; pointing at or tabbing to one selects it and shows
 * its description on the card beside the list.
 */
export function MenuIndex({ eyebrow, heading, services, moreHref }: Props) {
  const [active, setActive] = useState(0);
  const service = services[active];

  return (
    <section
      id="menu"
      data-section="Menu"
      className="relative scroll-mt-16 bg-white px-5 pt-28 pb-24 sm:px-8 sm:pt-36 sm:pb-32"
    >
      {/* Crop marks along the top edge */}
      <span aria-hidden className="absolute top-6 left-5 h-3 w-3 border-t border-l border-[#131313]/50 sm:left-8" />
      <span aria-hidden className="absolute top-6 right-5 h-3 w-3 border-t border-r border-[#131313]/50 sm:right-8" />
      <span aria-hidden className="absolute top-6 left-1/2 h-3 w-px -translate-x-1/2 bg-[#131313]/50" />

      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="sr-only">{heading}</h2>

      <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          <p className="text-[26px] leading-[1.18] font-semibold tracking-[-0.025em] md:text-[36px]">
            {services.map((item, index) => (
              <span key={item.name}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  aria-pressed={index === active}
                  className={`text-left transition-colors duration-300 focus-visible:underline focus-visible:outline-none ${
                    index === active ? "text-[#131313]" : "text-[#c4c4bf] hover:text-[#131313]"
                  }`}
                >
                  {item.name}
                  <sup className="ml-0.5 align-super text-[0.38em] font-medium tracking-normal">
                    {number(index)}
                  </sup>
                </button>
                {index < services.length - 1 && <span className="text-[#c4c4bf]"> / </span>}
              </span>
            ))}
          </p>
          {moreHref && (
            <div className="mt-12">
              <MoreLink href={moreHref}>View the full menu</MoreLink>
            </div>
          )}
        </div>

        <aside
          aria-live="polite"
          className="flex aspect-[4/5] flex-col justify-between rounded-[10px] bg-[#dfe4dc] p-6 text-[#2f352e] md:col-span-4"
        >
          <p className="flex justify-between text-[12px] font-medium uppercase">
            <span>{number(active)}</span>
            <span>Menu</span>
          </p>
          <LineIllustration className="mx-auto w-4/5 text-[#3d463c]" />
          <div key={service.name} className="animate-fade-in">
            <p className="text-[15px] font-semibold tracking-[-0.01em]">{service.name}</p>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#2f352e]/80">{service.description}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
