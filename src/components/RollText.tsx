/**
 * Label that rolls up on hover: the text slides up out of view while an
 * identical copy (drawn with a text-shadow, so there is only one DOM node)
 * rolls in from below. Triggered by hovering or focusing the nearest
 * `.roll-host` (see globals.css).
 */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll-text">
      <span>{children}</span>
    </span>
  );
}
