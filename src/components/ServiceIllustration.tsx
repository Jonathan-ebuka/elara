import type { ReactNode } from "react";
import type { ServiceIllustration as Kind } from "@/content/site";

/** The floor line every drawing stands on. */
const FLOOR = <path d="M20 258h280" />;

/** A small four-point sparkle centred on (x, y). */
const sparkle = (x: number, y: number, r: number) => (
  <path d={`M${x} ${y - r}v${r * 2}M${x - r} ${y}h${r * 2}`} />
);

const DRAWINGS: Record<Kind, ReactNode> = {
  // Reformer with straps, a footbar and a small ball beside it.
  sculpt: (
    <>
      {FLOOR}
      <path d="M44 226h228M44 238h228" />
      <path d="M56 238v20M260 238v20" />
      <path d="M272 238V132M262 132h20" />
      <path d="M268 144l-62 62M272 150l-48 56" />
      <path d="M74 226v-46h-20M74 180h10" />
      <path d="M118 226v-10a6 6 0 0 1 6-6h78a6 6 0 0 1 6 6v10" />
      <path d="M190 210v-16a5 5 0 0 1 10 0v16M176 210v-16a5 5 0 0 1 10 0v16" />
      <path d="M124 210v-8h24v8" />
      <circle cx="292" cy="246" r="12" />
      <path d="M284 240c4-3 12-3 16 1" />
    </>
  ),

  // Drip stand with a bag, its line running to a recliner.
  iv: (
    <>
      {FLOOR}
      <path d="M92 258l14-8h28l14 8M120 250V64M104 64h32" />
      <path d="M108 70h24v42a6 6 0 0 1-6 6h-12a6 6 0 0 1-6-6z" />
      <path d="M108 92h24M114 82h12" />
      <path d="M120 118v8M116 126h8v12h-8z" />
      <path d="M120 138c0 34 18 40 46 40s32 18 38 32" />
      <path d="M196 258v-14M286 258v-14" />
      <path d="M186 244h110a6 6 0 0 0 6-6v-10a10 10 0 0 0-10-10h-74l-22-44a12 12 0 0 0-11-7h-6a8 8 0 0 0-7 11l24 50" />
      <path d="M186 244a8 8 0 0 1-4-15l14-6" />
      <path d="M232 218v-14a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v14" />
    </>
  ),

  // Two vials and a coiled measuring tape.
  weight: (
    <>
      {FLOOR}
      <path d="M62 258v-62a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v62" />
      <path d="M68 188v-14h28v14M66 174h32" />
      <path d="M62 222h40M72 236h20" />
      <path d="M118 258v-44a7 7 0 0 1 7-7h18a7 7 0 0 1 7 7v44" />
      <path d="M123 207v-11h22v11M121 196h26" />
      <path d="M118 232h32" />
      <circle cx="226" cy="212" r="38" />
      <circle cx="226" cy="212" r="14" />
      <path d="M226 250h70" />
      <path d="M238 250v-6M250 250v-10M262 250v-6M274 250v-10M286 250v-6" />
    </>
  ),

  // Serum dropper, a jar with a sprig, and a facial roller.
  skin: (
    <>
      {FLOOR}
      <path d="M64 258v-62a10 10 0 0 1 10-10h24a10 10 0 0 1 10 10v62" />
      <path d="M76 186v-10h20v10M78 176v-26a8 8 0 0 1 16 0v26" />
      <path d="M64 222h44" />
      <path d="M134 258v-38h76v38" />
      <path d="M128 220v-14h88v14" />
      <path d="M172 206c-4-26 4-44 20-56" />
      <path d="M180 168c-12-2-20 4-22 14 12 2 20-4 22-14z" />
      <path d="M188 156c8-8 18-8 24-2-8 8-18 8-24 2z" />
      <path d="M226 252h50l14-20" />
      <rect x="282" y="204" width="16" height="34" rx="8" />
    </>
  ),

  // Syringe with a drop at the needle, and a vial.
  injectables: (
    <>
      {FLOOR}
      <rect x="78" y="146" width="132" height="30" rx="4" />
      <path d="M98 146v10M118 146v14M138 146v10M158 146v14M178 146v10" />
      <path d="M210 161h40M250 144v34M210 150v22" />
      <path d="M78 154H62v14h16M62 161H24" />
      <path d="M24 186c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z" />
      <path d="M222 258v-46a8 8 0 0 1 8-8h22a8 8 0 0 1 8 8v46" />
      <path d="M227 204v-12h28v12M224 192h34" />
      <path d="M222 232h38" />
      {sparkle(110, 222, 8)}
    </>
  ),

  // Laser handpiece with its cable and beam, and a wax pot with a spatula.
  laser: (
    <>
      {FLOOR}
      <path d="M40 150h92a14 14 0 0 1 14 14v6a14 14 0 0 1-14 14H40a8 8 0 0 1-8-8v-18a8 8 0 0 1 8-8z" />
      <path d="M146 158h18v18h-18" />
      <path d="M176 156l18-10M178 167h22M176 178l18 10" />
      <path d="M70 184l-8 46h24l8-46" />
      <path d="M74 230c0 22 34 28 70 28" />
      <path d="M200 258v-44h72v44" />
      <path d="M192 214h88" />
      <path d="M216 214v14a5 5 0 0 0 10 0v-14" />
      <path d="M248 214l22-62" />
      <path d="M266 146l12 4-6 18-12-4z" />
    </>
  ),

  // A tooth with a highlight and sparkles.
  teeth: (
    <>
      <path d="M136 92c-22 0-38 18-38 44 0 28 12 44 16 66 3 20 7 36 18 36 12 0 11-36 28-36s16 36 28 36c11 0 15-16 18-36 4-22 16-38 16-66 0-26-16-44-38-44-10 0-16 6-24 6s-14-6-24-6z" />
      <path d="M118 132c0-14 8-22 20-24" />
      {sparkle(248, 92, 14)}
      {sparkle(76, 84, 9)}
      {sparkle(256, 176, 8)}
      <path d="M90 270h140" />
    </>
  ),
};

/** Single-weight line drawing for a service, in the style of the menu cards. */
export function ServiceIllustration({ kind, className = "" }: { kind: Kind; className?: string }) {
  return (
    <svg
      viewBox="0 0 320 290"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {DRAWINGS[kind]}
    </svg>
  );
}
