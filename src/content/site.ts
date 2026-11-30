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
  /** Hero headline, one entry per line. */
  title: ["A little more room", "for yourself"],
  /** Tiny labels shown while the photo opens. */
  words: ["Aesthetics", "Wellness", "Movement"],
  intro: "Aesthetics, beauty, movement and wellness in the heart of Lekki, Lagos.",
  /**
   * Hero background slideshow, in order. The intro opens on the first one.
   * `position` is the focal point kept in frame when the photo is cropped,
   * e.g. to a tall phone screen.
   */
  backgrounds: [
    {
      src: "/images/photos/yoga-light.jpg",
      alt: "A woman stretching on a mat in a sunlit room with plant shadows on the wall",
      position: "43% 50%",
    },
    {
      src: "/images/photos/meditation.jpg",
      alt: "A woman meditating on a mat facing tall windows and a tree",
      position: "50% 50%",
    },
    {
      src: "/images/photos/step-class.jpg",
      alt: "Step class in silhouette against a warm glow",
      position: "50% 50%",
    },
  ],
  /** Phone-only hero backgrounds (portrait photos), shown in this order. */
  mobileBackgrounds: [
    { src: "/images/photos/m-silhouette.jpg", alt: "Silhouette of a woman in a side stretch against a warm glow", position: "50% 30%" },
    { src: "/images/photos/m-backbend.jpg", alt: "Three women holding a backbend in low studio light", position: "45% 60%" },
    { src: "/images/photos/m-sculpt.jpg", alt: "Two women in a sculpt class with hand and ankle weights", position: "50% 50%" },
  ],
  tiles: [
    "/images/photos/candles-oil.jpg",
    "/images/photos/pilates-class.jpg",
    "/images/photos/oil-pour.jpg",
    "/images/photos/step-class.jpg",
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
  home: { label: "Home", href: "/" },
  about: { label: "About", href: "/about" },
  gallery: { label: "Gallery", href: "/gallery" },
  menu: { label: "Menu", href: "/menu" },
} as const;

/** Footer links, in order. */
export const nav = [links.about, links.gallery, links.menu] as const;

/** WhatsApp chat (link-in-bio redirect to the brand's WhatsApp). */
export const whatsapp = {
  label: "WhatsApp",
  href: "https://tr.ee/c8jMp1vqL1",
} as const;

/**
 * Online booking (Splice). Visits from the site are tagged
 * utm_source=website so they can be told apart from Instagram in Splice.
 */
export const book = {
  label: "Book now",
  cta: "Book now",
  href: "https://book.withsplice.com/elarahaus/elara-haus?utm_source=website&utm_medium=referral",
} as const;

export const about = {
  eyebrow: "About us",
  heading: "What started as a small idea",
  paragraphs: [
    "Elara Haus began with home visits for IV therapy and weight management. Today it’s one welcoming space in the heart of Lekki, Lagos.",
  ],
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
    description: "Infrared Sculpt, Red Light Sculpt and HeroBoard classes.",
  },
  {
    name: "IV & Peptide Therapy",
    category: "Wellness",
    illustration: "iv",
    description: "IV hydration, vitamin infusions and peptide therapies.",
  },
  {
    name: "Medical Weight Management",
    category: "Wellness",
    illustration: "weight",
    description: "Personalised, medically supervised programmes.",
  },
  {
    name: "Facials & Advanced Skin Treatments",
    category: "Aesthetics",
    illustration: "skin",
    description: "Hydrafacials, microneedling, dermaplaning and more.",
  },
  {
    name: "Botox & Dermal Fillers",
    category: "Aesthetics",
    illustration: "injectables",
    description: "Subtle, personalised treatments for lines and volume.",
  },
  {
    name: "Laser Treatments & Sugar Waxing",
    category: "Aesthetics",
    illustration: "laser",
    description: "Laser hair and tattoo removal, and sugar waxing.",
  },
  {
    name: "Professional Teeth Whitening",
    category: "Aesthetics",
    illustration: "teeth",
    description: "Professional whitening for a brighter smile.",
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
    { src: "/images/photos/face-massage.jpg", alt: "Head massage on a treatment bed", layer: "far", x: 4, y: 8, width: 8, mobileWidth: 20, aspect: 0.669 },
    { src: "/images/photos/candle-room.jpg", alt: "Candlelit treatment room with rolled towels", layer: "far", x: 86, y: 30, width: 8, mobileWidth: 20, aspect: 0.667 },
    { src: "/images/photos/steam-towel.jpg", alt: "Warm towel pressed on the back during a treatment", layer: "far", x: 30, y: 70, width: 7, mobileWidth: 18, aspect: 0.668 },
    { src: "/images/photos/candles-oil.jpg", alt: "Candles, a dropper bottle and a folded towel on a wooden tray", layer: "mid", x: 24, y: 40, width: 12, mobileWidth: 40, aspect: 0.716 },
    { src: "/images/photos/oil-pour.jpg", alt: "Warm oil poured onto the back during a massage", layer: "mid", x: 72, y: 18, width: 13, mobileWidth: 32, aspect: 0.8, overTitle: true },
    { src: "/images/photos/reformer-weights.jpg", alt: "Light hand weights on a reformer in the sun", layer: "mid", x: 60, y: 110, width: 12, mobileWidth: 30, aspect: 0.75, desktopOnly: true },
    { src: "/images/photos/reformer-pose.jpg", alt: "Reformer pilates pose", layer: "mid", x: 46, y: 92, width: 12, mobileWidth: 30, aspect: 0.75, desktopOnly: true },
    { src: "/images/photos/ball-pose.jpg", alt: "Sculpt class leg lift with a small ball", layer: "mid", x: 6, y: 135, width: 11, mobileWidth: 28, aspect: 0.764, desktopOnly: true },
    { src: "/images/photos/treatment-room.jpg", alt: "Treatment room with a plant and warm cove lighting", layer: "near", x: -3, y: 75, width: 19, mobileWidth: 44, aspect: 0.685 },
    { src: "/images/photos/mats.jpg", alt: "Rolled exercise mats", layer: "near", x: 78, y: 150, width: 18, mobileWidth: 44, aspect: 0.666 },
    { src: "/images/photos/arch-walk.jpg", alt: "Guest walking past an arched doorway", layer: "near", x: 18, y: 185, width: 20, mobileWidth: 48, aspect: 0.8, desktopOnly: true },
    { src: "/images/photos/pilates-class.jpg", alt: "Mat pilates class in warm afternoon light", layer: "near", x: 8, y: 255, width: 24, mobileWidth: 64, aspect: 1.499 },
    { src: "/images/photos/step-class.jpg", alt: "Step class in silhouette against a warm glow", layer: "mid", x: 70, y: 175, width: 14, mobileWidth: 36, aspect: 1.5 },
  ] satisfies GalleryImage[],
  /** The photo the camera flies into; it then stays as the backdrop for the values. */
  focus: { src: "/images/photos/therapist-silhouette.jpg", alt: "Therapist preparing towels in a softly backlit treatment room" },
  /** Labels on the hairline that appears over the zoomed image. */
  marker: { index: "02", word: "Menu" },
};

/** The three steps of the pinned values section. Wording from the brand's About post. */
export const values = [
  { title: "No pressure", text: "Ask questions and talk through what you want." },
  { title: "No one-size-fits-all approach", text: "Treatments tailored to your skin and individual needs." },
  { title: "Just good care", text: "Attention to the little things that make a difference." },
] as const;

export const visit = {
  eyebrow: "Visit",
  heading: "We’ve been waiting to welcome you",
  ctaLabel: "Message us on Instagram",
  questions: "Have a question about a treatment or class? Reach out, we’re happy to help.",
  // Add street address, opening hours and phone here once confirmed.
  details: [{ label: "Location", value: "Lekki, Lagos, Nigeria" }] as {
    label: string;
    value: string;
  }[],
};

/**
 * The Gallery page: every photo, in display order. `wide` photos span two
 * columns in the grid.
 */
export const galleryPage: { src: string; alt: string; wide?: boolean }[] = [
  { src: "/images/photos/meditation.jpg", alt: "A woman meditating on a mat facing tall windows and a tree", wide: true },
  { src: "/images/photos/treatment-room.jpg", alt: "Treatment room with a plant and warm cove lighting" },
  { src: "/images/photos/oil-pour.jpg", alt: "Warm oil poured onto the back during a massage" },
  { src: "/images/photos/reformer-pose.jpg", alt: "Reformer pilates pose" },
  { src: "/images/photos/pilates-class.jpg", alt: "Mat pilates class in warm afternoon light", wide: true },
  { src: "/images/photos/candles-oil.jpg", alt: "Candles, a dropper bottle and a folded towel on a wooden tray" },
  { src: "/images/photos/therapist-silhouette.jpg", alt: "Therapist preparing towels in a softly backlit treatment room" },
  { src: "/images/photos/mats.jpg", alt: "Rolled exercise mats" },
  { src: "/images/photos/yoga-light.jpg", alt: "A woman stretching on a mat in a sunlit room", wide: true },
  { src: "/images/photos/arch-walk.jpg", alt: "Guest walking past an arched doorway" },
  { src: "/images/photos/reformer-weights.jpg", alt: "Light hand weights on a reformer in the sun" },
  { src: "/images/photos/ball-pose.jpg", alt: "Sculpt class leg lift with a small ball" },
  { src: "/images/photos/step-class.jpg", alt: "Step class in silhouette against a warm glow", wide: true },
  { src: "/images/photos/candle-room.jpg", alt: "Candlelit treatment room with rolled towels" },
  { src: "/images/photos/steam-towel.jpg", alt: "Warm towel pressed on the back during a treatment" },
  { src: "/images/photos/face-massage.jpg", alt: "Head massage on a treatment bed" },
];
