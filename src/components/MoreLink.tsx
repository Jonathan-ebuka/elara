import Link from "next/link";

/** Small underlined "read more" style link to another page. */
export function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-sm font-medium tracking-[0.02em] uppercase"
    >
      <span className="underline decoration-1 underline-offset-[6px] transition-colors group-hover:text-clay">
        {children}
      </span>
      <span aria-hidden className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
