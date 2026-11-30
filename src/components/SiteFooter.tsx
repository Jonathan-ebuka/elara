import Link from "next/link";
import { nav, site } from "@/content/site";
import { Logo } from "./Brand";
import { RollText } from "./RollText";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 pt-12 pb-24 text-cream sm:px-8 md:pb-12">
      <div data-reveal="up" className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo className="h-6" />
        </Link>
        <nav aria-label="Footer" className="flex gap-6 text-sm text-sand">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="roll-host transition-colors hover:text-cream">
              <RollText>{item.label}</RollText>
            </Link>
          ))}
        </nav>
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="roll-host text-sm tracking-[0.02em] text-sand transition-colors hover:text-cream"
        >
          <RollText>{`Instagram ${site.handle}`}</RollText>
        </a>
      </div>
    </footer>
  );
}
