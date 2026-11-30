import { gsap } from "gsap";
import { CtaPill } from "../CtaPill";

type Props = {
  services: readonly { name: string }[];
  href: string;
};

/** Words start this dim and brighten to full white as you scroll. */
const DIM = 0.22;

/**
 * Pinned over the zoomed photo: the whole menu as one large run of text,
 * which fills in word by word as the visitor scrolls, then a button to the
 * menu page.
 */
export function MenuReveal({ services, href }: Props) {
  let key = 0;
  return (
    <div data-menu-reveal className="pointer-events-none absolute inset-0 text-white opacity-0" style={{ zIndex: 8 }}>
      <div className="absolute inset-x-5 top-[22%] sm:inset-x-8 md:top-[21%]">
        <p className="text-[11px] font-medium tracking-[0.12em] text-white/70 uppercase">Our menu</p>
        <p className="mt-5 max-w-[1300px] text-[7.2vw] leading-[1.02] font-medium tracking-[-0.035em] uppercase md:mt-7 md:text-[4.3vw]">
          {services.map((service, index) => (
            <span key={service.name}>
              {service.name.split(" ").map((word) => (
                <span key={key++} data-menu-word style={{ opacity: DIM }}>
                  {word}{" "}
                </span>
              ))}
              {index < services.length - 1 && (
                <span data-menu-word style={{ opacity: DIM }}>
                  /{" "}
                </span>
              )}
            </span>
          ))}
        </p>
      </div>
      <div data-menu-cta className="pointer-events-auto absolute bottom-24 left-5 opacity-0 sm:left-8 md:bottom-10">
        <CtaPill label="View the menu" href={href} />
      </div>
    </div>
  );
}

/** Fade the block in at `at`, fill the words across `duration`, then show the button. */
export function buildMenuReveal(
  tl: gsap.core.Timeline,
  stage: HTMLElement,
  { at, duration }: { at: number; duration: number },
) {
  const words = stage.querySelectorAll("[data-menu-word]");
  tl.fromTo("[data-menu-reveal]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, at - 0.1);
  tl.fromTo(words, { opacity: DIM }, { opacity: 1, duration: 0.12, stagger: (duration - 0.5) / words.length, ease: "none" }, at + 0.1);
  tl.fromTo("[data-menu-cta]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out" }, at + duration - 0.4);
}
