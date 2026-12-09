/**
 * Tells the 2.5s fallback in the root layout that the scroll observer started,
 * so it does not force-reveal everything.
 */
export function markObserverStarted() {
  document.documentElement.setAttribute("data-io", "");
}

export function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

/** Runs once before first paint: marks JS as on and arms the 2.5s fallback. */
export const BOOT_SCRIPT =
  "(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.hasAttribute('data-io'))d.classList.add('reveal-all')},2500)})();";
