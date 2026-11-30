"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

/** True once the page has scrolled a little way from the top. */
function useScrolled() {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true });
      return () => window.removeEventListener("scroll", onChange);
    },
    () => window.scrollY > 24,
    () => false,
  );
}

/**
 * Fixed header that sits above everything. It is drawn in white with
 * `mix-blend-mode: difference`, so it reads black over light sections and
 * white over dark ones without any scroll logic.
 */
export function SiteHeader() {
  const time = useLocalTime();
  const pathname = usePathname();
  const scrolled = useScrolled();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-[13px] font-medium text-white mix-blend-difference">
      <div className="relative flex h-16 items-center justify-between px-5 sm:px-8">
        <Link href="/" className="pointer-events-auto font-bold tracking-[0.02em] uppercase">
          {site.name}
        </Link>
        <nav aria-label="Primary" className="absolute left-[17vw] hidden gap-6 md:flex">
          {nav.map((item) => {
            const current = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`pointer-events-auto transition-opacity hover:opacity-60 ${
                  current ? "underline decoration-1 underline-offset-4" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-8 sm:gap-16">
          <p className="tabular-nums" aria-label={`Local time in ${city.name}`}>
            {time && (
              <>
                {time} <span className="opacity-60">{city.name}</span>
              </>
            )}
          </p>
          {/* Every page ends with the Visit section, so Contact stays on the page. */}
          <a href={contact.href} className="pointer-events-auto transition-opacity hover:opacity-60">
            {contact.label}
          </a>
        </div>
      </div>
      {/* Phones: the page links sit in a second row under the logo, shown at
          the top of the page and tucked away once scrolling starts. */}
      <nav
        aria-label="Pages"
        className={`flex gap-5 px-5 transition-opacity duration-300 sm:px-8 md:hidden ${
          scrolled ? "invisible opacity-0" : "opacity-100"
        }`}
      >
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.href === pathname ? "page" : undefined}
            className={`pointer-events-auto -mt-3 ${item.href === pathname ? "underline underline-offset-4" : "opacity-70"}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
