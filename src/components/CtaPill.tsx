type Props = {
  label: string;
  href: string;
  /** Opens in a new tab (for external links such as booking). */
  external?: boolean;
  /** Solid cream pill, or an outlined one for a secondary action. */
  variant?: "solid" | "outline";
  className?: string;
};

const STYLES = {
  solid: "bg-cream text-ink hover:bg-white",
  outline: "border border-cream/60 text-cream hover:bg-cream hover:text-ink",
};

/** Rounded pill button, used on dark backgrounds. */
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
