"use client";

import { useSyncExternalStore } from "react";
import { city, contact, nav, site } from "@/content/site";

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: city.timeZone,
});

/** Current time in the brand's city, refreshed every few seconds; empty on the server. */
function useLocalTime() {
  return useSyncExternalStore(
    (onChange) => {
      const timer = window.setInterval(onChange, 5000);
      return () => window.clearInterval(timer);
    },
    () => timeFormat.format(Date.now()),
    () => "",
  );
}

/**
 * Fixed header that sits above everything. It is drawn in white with
 * `mix-blend-mode: difference`, so it reads black over light sections and
 * white over dark ones without any scroll logic.
 */
export function SiteHeader() {
  const time = useLocalTime();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-[13px] font-medium text-white mix-blend-difference">
      <div className="relative flex h-16 items-center justify-between px-5 sm:px-8">
        <a href="#top" className="pointer-events-auto font-bold tracking-[0.02em] uppercase">
          {site.name}
        </a>
        <nav aria-label="Primary" className="absolute left-[17vw] hidden gap-6 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="pointer-events-auto transition-opacity hover:opacity-60"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-8 sm:gap-16">
          <p className="tabular-nums" aria-label={`Local time in ${city.name}`}>
            {time && (
              <>
                {time} <span className="opacity-60">{city.name}</span>
              </>
            )}
          </p>
          <a
            href={contact.href}
            className="pointer-events-auto transition-opacity hover:opacity-60"
          >
            {contact.label}
          </a>
        </div>
      </div>
    </header>
  );
}
