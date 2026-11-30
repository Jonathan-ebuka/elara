import { UNCOVERED_EVENT } from "@/components/ScrollReveals";

/** Resolves once fonts are ready and the page-to-page loader has lifted. */
export function whenPageVisible() {
  const covered = document.documentElement.dataset.covered === "1";
  const uncovered = covered
    ? new Promise<void>((resolve) => window.addEventListener(UNCOVERED_EVENT, () => resolve(), { once: true }))
    : Promise.resolve();
  return Promise.all([document.fonts.ready, uncovered]).then(() => undefined);
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
