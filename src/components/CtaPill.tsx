"use client";

import { type CSSProperties, type ReactNode, useRef } from "react";

type Props = {
  label: string;
  href: string;
  /** Shown in the dark circle; defaults to an arrow. */
  icon?: ReactNode;
  /** Opens in a new tab (for external links such as booking). */
  external?: boolean;
  /** Override the colours: cream pill, dark circle, label text. */
  colors?: { cream?: string; dark?: string; text?: string };
  className?: string;
};

const DURATION = 450;
const EASING = "cubic-bezier(0.65, 0, 0.35, 1)";

/**
 * Two shapes that merge on hover: a cream label pill and a dark icon circle.
 * On hover (or keyboard focus) a cream track grows to wrap the dark shape,
 * which stretches into a capsule, the label nudges right and the icon slides
 * through: out to the right and a fresh one in from the left, the same
 * direction both ways so it always moves forward. Shape changes are CSS
 * (see .cta in globals.css); the icon slide uses the Web Animations API.
 */
export function CtaPill({ label, href, icon = "→", external = false, colors, className = "" }: Props) {
  const iconA = useRef<HTMLSpanElement>(null);
  const iconB = useRef<HTMLSpanElement>(null);
  const visible = useRef(0);

  const slideIcon = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [out, next] = visible.current === 0 ? [iconA.current, iconB.current] : [iconB.current, iconA.current];
    if (!out || !next) return;
    const options = { duration: DURATION, easing: EASING, fill: "forwards" as const };
    out.animate([{ transform: "translateX(0)" }, { transform: "translateX(150%)" }], options);
    next.animate([{ transform: "translateX(-150%)" }, { transform: "translateX(0)" }], { ...options, delay: 80 });
    visible.current = 1 - visible.current;
  };

  // Mouse only: touch taps go straight to the link with no animation.
  const onPointer = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches) slideIcon();
  };
  const onFocusChange = (event: React.FocusEvent<HTMLAnchorElement>) => {
    if (event.type === "blur" || event.currentTarget.matches(":focus-visible")) slideIcon();
  };

  const style = {
    "--cta-cream": colors?.cream ?? "#E8C9B5",
    "--cta-dark": colors?.dark ?? "#4A2C24",
    "--cta-text": colors?.text ?? "#3B2620",
  } as CSSProperties;

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onPointerEnter={onPointer}
      onPointerLeave={onPointer}
      onFocus={onFocusChange}
      onBlur={onFocusChange}
      style={style}
      className={`cta relative isolate inline-flex h-12 items-stretch rounded-full whitespace-nowrap ${className}`}
    >
      <span aria-hidden className="cta-track absolute inset-y-0 left-0 -z-10 rounded-full bg-[var(--cta-cream)]" />
      <span className="cta-label flex items-center px-7 text-[15px] font-medium text-[var(--cta-text)]">{label}</span>
      <span aria-hidden className="w-12 shrink-0" />
      <span
        aria-hidden
        className="cta-icon absolute overflow-hidden rounded-full bg-[var(--cta-dark)] text-[18px] text-white"
      >
        <span ref={iconA} className="absolute inset-0 grid place-items-center">
          {icon}
        </span>
        <span
          ref={iconB}
          className="absolute inset-0 grid place-items-center"
          style={{ transform: "translateX(-150%)" }}
        >
          {icon}
        </span>
      </span>
    </a>
  );
}

/** WhatsApp glyph sized for the CTA circle. */
export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.81.83-3.03-.2-.31a8.22 8.22 0 1 1 6.95 3.85Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}
