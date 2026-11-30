/** Small label in square brackets, e.g. "[ ABOUT US ]". */
export function Eyebrow({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`text-sm font-medium tracking-[0.02em] text-ink/80 uppercase ${className}`}>
      <span className="text-clay">[</span>
      <span className="px-2">{children}</span>
      <span className="text-clay">]</span>
    </p>
  );
}
