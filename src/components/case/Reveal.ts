import { gsap } from "gsap";

/** Fade an element in when it reaches 80% of the screen. */
export function fadeInOnEnter(el: Element, reduced: boolean) {
  gsap.fromTo(
    el,
    { opacity: 0, y: reduced ? 0 : 16 },
    { opacity: 1, y: 0, duration: reduced ? 0.3 : 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%", once: true } },
  );
}
