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
    "/images/photos/candles-oil.jpg",
    "/images/photos/oil-pour.jpg",
    "/images/photos/mats.jpg",
    "/images/photos/arch-walk.jpg",
    "/images/photos/steam-towel.jpg",
    "/images/photos/reformer-weights.jpg",
    "/images/photos/treatment-room.jpg",
    "/images/photos/ball-pose.jpg",
  ],
} as const;

/** Site navigation. The header and the phone nav pick from these. */
export const links = {
  about: { label: "About", href: "/about" },
  gallery: { label: "Gallery", href: "/#gallery" },
  menu: { label: "Menu", href: "/menu" },
} as const;

/** Footer links, in order. */
export const nav = [links.about, links.gallery, links.menu] as const;

/**
 * Online booking (Splice). Visits from the site are tagged
 * utm_source=website so they can be told apart from Instagram in Splice.
 */
export const book = {
  label: "Book",
  cta: "Book now",
  href: "https://book.withsplice.com/elarahaus/elara-haus?utm_source=website&utm_medium=referral",
} as const;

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

export type ServiceCategory = "Fitness" | "Wellness" | "Aesthetics";

/** Which line drawing a service's card shows (see ServiceIllustration). */
export type ServiceIllustration =
  | "sculpt"
  | "iv"
  | "weight"
  | "skin"
  | "injectables"
  | "laser"
  | "teeth";

export type Service = {
  name: string;
  description: string;
  /** Label in the card's top corner. */
  category: ServiceCategory;
  illustration: ServiceIllustration;
  /** e.g. "60 min" — optional, shown when set */
  duration?: string;
  /** e.g. "₦25,000" — optional, shown when set */
  price?: string;
};

export const services: Service[] = [
  {
    name: "Sculpt Fitness Classes",
    category: "Fitness",
    illustration: "sculpt",
    description:
      "Discover Infrared Sculpt, Red Light Sculpt and HeroBoard classes designed to build strength, improve flexibility and make movement feel good.",
  },
  {
    name: "IV & Peptide Therapy",
    category: "Wellness",
    illustration: "iv",
    description:
      "Explore personalised IV hydration, vitamin infusions and medically supervised peptide therapies tailored to your wellness needs.",
  },
  {
    name: "Medical Weight Management",
    category: "Wellness",
    illustration: "weight",
    description:
      "Personalised, medically supervised programmes designed to support your weight management goals.",
  },
  {
    name: "Facials & Advanced Skin Treatments",
    category: "Aesthetics",
    illustration: "skin",
    description:
      "Personalised facials, Hydrafacials, microneedling, dermaplaning and advanced treatments to refresh and rejuvenate your skin.",
  },
  {
    name: "Botox & Dermal Fillers",
    category: "Aesthetics",
    illustration: "injectables",
    description:
      "Soften fine lines, restore volume and enhance your natural features with subtle, personalised treatments.",
  },
  {
    name: "Laser Treatments & Sugar Waxing",
    category: "Aesthetics",
    illustration: "laser",
    description:
      "Discover professional laser hair removal, tattoo removal and sugar waxing treatments tailored to your skin and individual needs.",
  },
  {
    name: "Professional Teeth Whitening",
    category: "Aesthetics",
    illustration: "teeth",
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
 * To change a photo, swap its `src` and set `aspect` to the new file's
 * width ÷ height; positions can stay.
 */
export const gallerySequence = {
  title: "Inside the Haus",
  images: [
    { src: "/images/photos/face-massage.jpg", alt: "Head massage on a treatment bed", layer: "far", x: 8, y: 10, width: 8, mobileWidth: 20, aspect: 0.669 },
    { src: "/images/photos/candle-room.jpg", alt: "Candlelit treatment room with rolled towels", layer: "far", x: 80, y: 12, width: 8, mobileWidth: 20, aspect: 0.667 },
    { src: "/images/photos/steam-towel.jpg", alt: "Warm towel pressed on the back during a treatment", layer: "far", x: 64, y: 78, width: 7, mobileWidth: 18, aspect: 0.668 },
    { src: "/images/photos/candles-oil.jpg", alt: "Candles, a dropper bottle and a folded towel on a wooden tray", layer: "mid", x: 15, y: 60, width: 12, mobileWidth: 40, aspect: 0.716 },
    { src: "/images/photos/oil-pour.jpg", alt: "Warm oil poured onto the back during a massage", layer: "mid", x: 67, y: 28, width: 13, mobileWidth: 32, aspect: 0.8, overTitle: true },
    { src: "/images/photos/reformer-weights.jpg", alt: "Light hand weights on a reformer in the sun", layer: "mid", x: 76, y: 120, width: 12, mobileWidth: 30, aspect: 0.75, desktopOnly: true },
    { src: "/images/photos/reformer-pose.jpg", alt: "Reformer pilates pose", layer: "mid", x: 45, y: 95, width: 12, mobileWidth: 30, aspect: 0.75, desktopOnly: true },
    { src: "/images/photos/ball-pose.jpg", alt: "Sculpt class leg lift with a small ball", layer: "mid", x: 27, y: 150, width: 11, mobileWidth: 28, aspect: 0.764, desktopOnly: true },
    { src: "/images/photos/treatment-room.jpg", alt: "Treatment room with a plant and warm cove lighting", layer: "near", x: -2, y: 82, width: 19, mobileWidth: 44, aspect: 0.685 },
    { src: "/images/photos/mats.jpg", alt: "Rolled exercise mats", layer: "near", x: 74, y: 170, width: 18, mobileWidth: 44, aspect: 0.666 },
    { src: "/images/photos/arch-walk.jpg", alt: "Guest walking past an arched doorway", layer: "near", x: 33, y: 150, width: 20, mobileWidth: 48, aspect: 0.8, desktopOnly: true },
  ] satisfies GalleryImage[],
  /** The photo the camera flies into; it then stays as the backdrop for the values. */
  focus: { src: "/images/photos/therapist-silhouette.jpg", alt: "Therapist preparing towels in a softly backlit treatment room" },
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
  text: "Find us in the heart of Lekki, Lagos. Book your visit online, or message us on Instagram with any questions about treatments and class times.",
  ctaLabel: "Message us on Instagram",
  // Add street address, opening hours and phone here once confirmed.
  details: [{ label: "Location", value: "Lekki, Lagos, Nigeria" }] as {
    label: string;
    value: string;
  }[],
};
