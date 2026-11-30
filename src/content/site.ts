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

export const nav = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
] as const;

export const about = {
  eyebrow: "About us",
  heading: "What started as a small idea",
  paragraphs: [
    "Elara Haus began with home visits, offering IV therapy and weight management support. What started as a small idea has grown into a thoughtfully designed space in the heart of Lekki, Lagos.",
    "Today, Elara Haus brings together advanced aesthetics and skin treatments, IV therapy, medical weight management and sculpt classes, all in one welcoming space.",
    "We want you to feel comfortable asking questions, talking through what you want and choosing treatments that make sense for you.",
  ],
  values: [
    { title: "No pressure", text: "Ask questions and talk through what you want." },
    { title: "No one-size-fits-all approach", text: "Choose treatments that make sense for you." },
    {
      title: "Just good care",
      text: "And attention to the little things that make a difference.",
    },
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
