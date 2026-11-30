import { nav, site } from "@/content/site";
import { Wordmark } from "./Wordmark";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-sand/60 bg-cream/85 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" aria-label={site.name} className="text-umber">
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm font-medium tracking-[0.04em] uppercase md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-clay">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-ink px-5 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors hover:bg-ink hover:text-cream"
        >
          Book
        </a>
      </div>
    </header>
  );
}
