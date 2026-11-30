import Link from "next/link";
import { RollText } from "./RollText";

/** Small underlined "read more" style link to another page. */
export function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="roll-host group inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-medium tracking-[0.02em] uppercase transition-colors hover:text-clay"
    >
      <RollText>{children}</RollText>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
