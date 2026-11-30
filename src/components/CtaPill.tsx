type Props = {
  label: string;
  href: string;
  /** Opens in a new tab (for external links such as booking). */
  external?: boolean;
  /** Solid or outlined; the `-dark` variants are for light backgrounds. */
  variant?: "solid" | "outline" | "solid-dark" | "outline-dark";
  className?: string;
};

const STYLES = {
  solid: "bg-cream text-ink hover:bg-white",
  outline: "border border-cream/60 text-cream hover:bg-cream hover:text-ink",
  "solid-dark": "bg-ink text-cream hover:bg-umber",
  "outline-dark": "border border-ink text-ink hover:bg-ink hover:text-cream",
};

/** Rounded pill button. */
export function CtaPill({ label, href, external = false, variant = "solid", className = "" }: Props) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-block rounded-full px-7 py-3.5 text-xs font-medium tracking-[0.06em] whitespace-nowrap uppercase transition-colors ${STYLES[variant]} ${className}`}
    >
      {label}
    </a>
  );
}
