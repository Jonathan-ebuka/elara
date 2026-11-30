/** Single-weight line drawing of a treatment lounge: arched window, recliner, side table and plant. */
export function LineIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {/* Arched window */}
      <path d="M118 232V96a52 52 0 0 1 104 0v136" />
      <path d="M128 232V98a42 42 0 0 1 84 0v134" />
      <path d="M170 56v176M128 150h84" />

      {/* Floor and skirting */}
      <path d="M20 258h280" />
      <path d="M20 232h98M222 232h78" />

      {/* Plant in a ribbed pot */}
      <path d="M50 258l-6-38h44l-6 38z" />
      <path d="M52 230h28M51 240h30M50 250h32" />
      <path d="M66 220c0-30-4-58-18-80" />
      <path d="M66 220c2-32 10-56 26-74" />
      <path d="M66 220c-4-22-14-38-30-48" />
      <path d="M48 140c-8 2-14 8-14 16 8-1 14-7 14-16z" />
      <path d="M92 146c8 0 14 6 15 14-8 0-14-6-15-14z" />
      <path d="M36 172c-8-2-15 2-18 9 8 2 15-2 18-9z" />
      <path d="M57 175c-7 2-11 8-10 15 7-2 11-8 10-15z" />
      <path d="M79 168c7 1 12 6 12 13-7-1-12-6-12-13z" />
      <path d="M60 110c-6 4-8 11-5 17 6-4 8-11 5-17z" />

      {/* Recliner */}
      <path d="M196 258v-14M286 258v-14" />
      <path d="M186 244h110a6 6 0 0 0 6-6v-10a10 10 0 0 0-10-10h-74l-22-44a12 12 0 0 0-11-7h-6a8 8 0 0 0-7 11l24 50" />
      <path d="M186 244a8 8 0 0 1-4-15l14-6" />
      <path d="M232 218v-14a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v14" />

      {/* Side table with a glass */}
      <path d="M244 172h40M264 172v86M252 258h24" />
      <path d="M258 172l2-16h8l2 16" />
    </svg>
  );
}
