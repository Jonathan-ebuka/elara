/**
 * All brand copy for the Elara Haus site lives in this file.
 *
 * NOTE: Everything marked PLACEHOLDER is stand-in copy. It was not taken from
 * the Instagram profile (it could not be read automatically) and should be
 * replaced with the brand's real wording, services, hours and location.
 */

export const site = {
  name: "Elara Haus",
  handle: "@_elarahaus_",
  instagramUrl: "https://www.instagram.com/_elarahaus_/",
  // PLACEHOLDER
  tagline: "A quiet house for rest and ritual.",
  // PLACEHOLDER
  description:
    "Elara Haus is a spa devoted to slow, considered care for skin, body and mind.",
} as const;

export const nav = [
  { label: "The Haus", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
] as const;

// PLACEHOLDER
export const about = {
  eyebrow: "The Haus",
  heading: "Come in. Slow down. Leave lighter.",
  paragraphs: [
    "Elara Haus was made for the hours you keep for yourself. Every visit is unhurried, every treatment shaped around how you arrive on the day.",
    "Warm light, soft linen and practiced hands — a calm, private space where the only thing asked of you is to rest.",
  ],
  values: [
    { title: "Unhurried", text: "Appointments with room to breathe, never back to back." },
    { title: "Personal", text: "Care tailored to you, not a fixed script." },
    { title: "Considered", text: "Thoughtful products, quiet rooms, attention to detail." },
  ],
} as const;

export type Treatment = {
  name: string;
  description: string;
  /** e.g. "60 min" — leave undefined until confirmed */
  duration?: string;
  /** e.g. "₦25,000" — leave undefined until confirmed */
  price?: string;
};

// PLACEHOLDER — replace with the real treatment menu (durations and prices optional)
export const treatments: Treatment[] = [
  {
    name: "Massage",
    description: "Full-body massage to release tension and restore ease.",
  },
  {
    name: "Facials",
    description: "Skin treatments chosen for your skin on the day.",
  },
  {
    name: "Body Rituals",
    description: "Scrubs, wraps and polish for soft, renewed skin.",
  },
  {
    name: "Hands & Feet",
    description: "Manicures and pedicures finished with care.",
  },
];

export type GalleryImage = {
  /** Path under /public, e.g. "/images/treatment-room.jpg" */
  src: string;
  alt: string;
};

/**
 * Add photos here once they are in /public/images.
 * While this list is empty the gallery shows soft placeholder tiles.
 */
export const gallery: GalleryImage[] = [];

// PLACEHOLDER — add address, opening hours and phone once confirmed
export const visit = {
  eyebrow: "Visit",
  heading: "Reserve your time at the Haus",
  text: "Bookings are taken through Instagram. Send a message and we will find a time that suits you.",
  ctaLabel: "Book on Instagram",
  details: [] as { label: string; value: string }[],
};
