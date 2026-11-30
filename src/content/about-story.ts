/**
 * Content for a case-study style page (used by the About page). Every
 * section reads from one object like this, so the same components can tell
 * any story: swap the copy, colours and photos.
 */
export type CaseStudy = {
  /** Hero background colour. */
  accent: string;
  /** Small boxed label above the title. */
  tag: string;
  /** Hero title, one entry per line. */
  title: string[];
  /** Hero photo (landscape works best). */
  heroImage: { src: string; alt: string };
  meta: { category: string; detail: string };
  statement: string;
  idea: {
    label: string;
    image: { src: string; alt: string };
    /** Paragraphs; `{link}` in the text is replaced by the link. */
    paragraphs: string[];
    link: { label: string; href: string };
  };
  stats: { value: number; suffix?: string; label: string }[];
  /** Portrait photos for the drag gallery. */
  gallery: { src: string; alt: string }[];
  next: {
    tag: string;
    title: string[];
    color: string;
    image: { src: string; alt: string };
    href: string;
    /** Small text along the bottom edge. */
    footer: [string, string];
  };
};

export const aboutStory: CaseStudy = {
  accent: "#6B5A4C",
  tag: "About Elara Haus",
  title: ["What started", "as a small", "idea"],
  heroImage: {
    src: "/images/photos/meditation.jpg",
    alt: "A woman meditating on a mat facing tall windows and a tree",
  },
  meta: { category: "Our story", detail: "Lekki, Lagos · Aesthetics, wellness & movement" },
  statement:
    "One welcoming space for advanced aesthetics, IV therapy, medical weight management and sculpt classes.",
  idea: {
    label: "How it began",
    image: { src: "/images/photos/treatment-room.jpg", alt: "Treatment room with a plant and warm cove lighting" },
    paragraphs: [
      "{link} began with home visits, offering IV therapy and weight management support. What started as a small idea has grown into a thoughtfully designed space in the heart of Lekki, Lagos.",
      "We want you to feel comfortable asking questions, talking through what you want and choosing treatments that make sense for you. No pressure, no one-size-fits-all approach, just good care and attention to the little things that make a difference.",
    ],
    link: { label: "Elara Haus", href: "https://www.instagram.com/_elarahaus_/" },
  },
  stats: [
    { value: 7, label: "Services on our menu" },
    { value: 3, label: "Sculpt class formats" },
    { value: 1, label: "Welcoming space in Lekki" },
    { value: 0, label: "One-size-fits-all treatments" },
  ],
  gallery: [
    { src: "/images/photos/treatment-room.jpg", alt: "Treatment room with warm cove lighting" },
    { src: "/images/photos/reformer-pose.jpg", alt: "Reformer pilates pose" },
    { src: "/images/photos/candles-oil.jpg", alt: "Candles and a dropper bottle on a wooden tray" },
    { src: "/images/photos/therapist-silhouette.jpg", alt: "Therapist preparing towels in a backlit room" },
    { src: "/images/photos/mats.jpg", alt: "Rolled exercise mats" },
    { src: "/images/photos/arch-walk.jpg", alt: "Guest walking past an arched doorway" },
    { src: "/images/photos/ball-pose.jpg", alt: "Sculpt class leg lift with a small ball" },
    { src: "/images/photos/reformer-weights.jpg", alt: "Hand weights on a reformer in the sun" },
  ],
  next: {
    tag: "Next: our menu",
    title: ["Your guide", "to our", "services"],
    color: "#4E5A4A",
    image: { src: "/images/photos/pilates-class.jpg", alt: "Mat pilates class in warm afternoon light" },
    href: "/menu",
    footer: ["Elara Haus · Lekki, Lagos", "/menu →"],
  },
};
