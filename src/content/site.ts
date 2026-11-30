/**
 * All brand copy for the Elara Haus site lives in this file.
 * Wording is taken from the brand's Instagram posts (@_elarahaus_).
 */

export const site = {
  name: "Elara Haus",
  handle: "@_elarahaus_",
  instagramUrl: "https://www.instagram.com/_elarahaus_/",
  location: "Lekki, Lagos",
  tagline: "Your new destination for aesthetics, beauty, movement and wellness.",
  invitation: "Consider this your invitation to make a little more room for yourself.",
  description:
    "Elara Haus brings together advanced aesthetics and skin treatments, IV therapy, medical weight management and sculpt classes, all in one welcoming space in the heart of Lekki, Lagos.",
} as const;

/**
 * Hero headline and the image tiles its letters turn into on hover.
 * Each letter is paired with a tile by position, so swapping a file here
 * changes which picture that letter reveals. Any 7–8 square-ish photos work.
 */
export const hero = {
  lines: ["A little more room", "for yourself"],
  tiles: [
    "/images/hero/lounge.jpg",
    "/images/hero/drip.jpg",
    "/images/hero/studio.jpg",
    "/images/hero/recliner.jpg",
    "/images/hero/tray.jpg",
    "/images/hero/arch.jpg",
    "/images/hero/stone.jpg",
    "/images/hero/towel.jpg",
  ],
} as const;

/** Header links. "Contact" sits separately at the far right. */
export const nav = [
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Menu", href: "/menu" },
] as const;

export const contact = { label: "Contact", href: "#visit" } as const;

/** Shown next to the local time in the header. */
export const city = { name: "Lagos", timeZone: "Africa/Lagos" } as const;

export const about = {
  eyebrow: "About us",
  heading: "What started as a small idea",
  paragraphs: [
    "Elara Haus began with home visits, offering IV therapy and weight management support. What started as a small idea has grown into a thoughtfully designed space in the heart of Lekki, Lagos.",
    "Today, Elara Haus brings together advanced aesthetics and skin treatments, IV therapy, medical weight management and sculpt classes, all in one welcoming space.",
    "We want you to feel comfortable asking questions, talking through what you want and choosing treatments that make sense for you.",
  ],
  closing: "We’re happy to welcome you to Elara Haus!",
} as const;

export const menu = {
  eyebrow: "Menu",
  heading: "Your guide to our services",
  intro: "Aesthetic, wellness and fitness offerings.",
} as const;

export type Service = {
  name: string;
  description: string;
  /** e.g. "60 min" — optional, shown when set */
  duration?: string;
  /** e.g. "₦25,000" — optional, shown when set */
  price?: string;
};

export const services: Service[] = [
  {
    name: "Sculpt Fitness Classes",
    description:
      "Discover Infrared Sculpt, Red Light Sculpt and HeroBoard classes designed to build strength, improve flexibility and make movement feel good.",
  },
  {
    name: "IV & Peptide Therapy",
    description:
      "Explore personalised IV hydration, vitamin infusions and medically supervised peptide therapies tailored to your wellness needs.",
  },
  {
    name: "Medical Weight Management",
    description:
      "Personalised, medically supervised programmes designed to support your weight management goals.",
  },
  {
    name: "Facials & Advanced Skin Treatments",
    description:
      "Personalised facials, Hydrafacials, microneedling, dermaplaning and advanced treatments to refresh and rejuvenate your skin.",
  },
  {
    name: "Botox & Dermal Fillers",
    description:
      "Soften fine lines, restore volume and enhance your natural features with subtle, personalised treatments.",
  },
  {
    name: "Laser Treatments & Sugar Waxing",
    description:
      "Discover professional laser hair removal, tattoo removal and sugar waxing treatments tailored to your skin and individual needs.",
  },
  {
    name: "Professional Teeth Whitening",
    description:
      "Brighten your smile with professional whitening treatments designed to reduce stains and enhance your natural smile.",
  },
];

export type GalleryLayer = "far" | "mid" | "near";

export type GalleryImage = {
  /** Path under /public. */
  src: string;
  alt: string;
  /** Depth layer: far images are small and faded, near ones large; each scrolls at its own speed. */
  layer: GalleryLayer;
  /** Left edge, in % of the viewport width. */
  x: number;
  /** Top edge, in % of the viewport height. Values over 100 start below the fold and scroll in. */
  y: number;
  /** Width in % of the viewport width on desktop, and on phones. */
  width: number;
  mobileWidth: number;
  /** Image width ÷ height. */
  aspect: number;
  /** Mid-layer images that pass over the title instead of under it. */
  overTitle?: boolean;
  /** Left out on phones to keep the screen calm. */
  desktopOnly?: boolean;
};

/**
 * The floating gallery that opens the scroll sequence, the image it zooms
 * into, and the values shown over that image.
 *
 * The photos are interim crops from the brand's Instagram posts. Swap each
 * `src` (and its `aspect`) for real photography; positions can stay.
 */
export const gallerySequence = {
  title: "Inside the Haus",
  images: [
    { src: "/images/gallery/shelf.jpg", alt: "Dumbbells on a wooden studio shelf", layer: "far", x: 7, y: 12, width: 10, mobileWidth: 22, aspect: 3.33 },
    { src: "/images/gallery/vials.jpg", alt: "Two vials on a linen cloth", layer: "far", x: 78, y: 14, width: 8, mobileWidth: 20, aspect: 2.62 },
    { src: "/images/gallery/towel.jpg", alt: "Folded white towel", layer: "far", x: 56, y: 80, width: 8, mobileWidth: 20, aspect: 1.64 },
    { src: "/images/gallery/chair.jpg", alt: "Lounge chair with wooden arms", layer: "far", x: 20, y: 104, width: 10, mobileWidth: 22, aspect: 3.14, desktopOnly: true },
    { src: "/images/gallery/glove.jpg", alt: "Gloved hand during a treatment", layer: "far", x: 88, y: 118, width: 7, mobileWidth: 18, aspect: 1.44, desktopOnly: true },
    { src: "/images/gallery/plant.jpg", alt: "Plant against a softly lit wall", layer: "mid", x: 14, y: 44, width: 13, mobileWidth: 30, aspect: 0.94 },
    { src: "/images/gallery/tray.jpg", alt: "Brass tray with treatment supplies", layer: "mid", x: 68, y: 34, width: 15, mobileWidth: 32, aspect: 1.77, overTitle: true },
    { src: "/images/gallery/lounge.jpg", alt: "Armchair in the lounge", layer: "mid", x: 76, y: 126, width: 13, mobileWidth: 30, aspect: 1.39, desktopOnly: true },
    { src: "/images/gallery/syringe.jpg", alt: "Syringe resting on a stone tray", layer: "mid", x: 6, y: 150, width: 15, mobileWidth: 32, aspect: 2.12, overTitle: true, desktopOnly: true },
    { src: "/images/gallery/window.jpg", alt: "Arched window beside a sofa", layer: "mid", x: 31, y: 150, width: 5, mobileWidth: 12, aspect: 0.19, desktopOnly: true },
    { src: "/images/gallery/recliner.jpg", alt: "IV lounge recliner with a sherpa throw", layer: "near", x: -3, y: 86, width: 24, mobileWidth: 46, aspect: 1.26 },
    { src: "/images/gallery/throw.jpg", alt: "Sherpa throw over a cream recliner", layer: "near", x: 72, y: 176, width: 22, mobileWidth: 46, aspect: 1.22 },
    { src: "/images/gallery/arch.jpg", alt: "The sculpt studio's lit arch", layer: "near", x: 34, y: 250, width: 27, mobileWidth: 56, aspect: 2.2, desktopOnly: true },
  ] satisfies GalleryImage[],
  /** The photo the camera flies into; it then stays as the backdrop for the values. */
  focus: { src: "/images/gallery/focus.jpg", alt: "The sculpt studio's arch, dimly lit" },
  /** Labels on the hairline that appears over the zoomed image. */
  marker: { index: "02", word: "Approach" },
};

/** The three steps of the pinned values section. Wording from the brand's About post. */
export const values = [
  {
    title: "No pressure",
    text: "We want you to feel comfortable asking questions and talking through what you want. What started as home visits for IV therapy and weight management support has grown into one welcoming space in the heart of Lekki, Lagos.",
  },
  {
    title: "No one-size-fits-all approach",
    text: "Choose treatments that make sense for you. From personalised facials to medically supervised weight management and peptide therapies, everything is tailored to your skin and individual needs.",
  },
  {
    title: "Just good care",
    text: "Good care and attention to the little things that make a difference, across advanced aesthetics and skin treatments, IV therapy, medical weight management and sculpt classes.",
  },
] as const;

export const visit = {
  eyebrow: "Visit",
  heading: "We’ve been waiting to welcome you",
  // Booking method is assumed — confirm how clients should book.
  text: "Find us in the heart of Lekki, Lagos. For bookings, class times and enquiries, message us on Instagram.",
  ctaLabel: "Message us on Instagram",
  // Add street address, opening hours and phone here once confirmed.
  details: [{ label: "Location", value: "Lekki, Lagos, Nigeria" }] as {
    label: string;
    value: string;
  }[],
};
