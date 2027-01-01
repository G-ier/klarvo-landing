import Lenis from 'lenis';

// One shared smooth-scroll instance. Stays null when the visitor prefers reduced motion,
// in which case native scrolling is used everywhere.
export let lenis = null;

export function initSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.11,
    wheelMultiplier: 1,
    anchors: { offset: -72 },
  });
}

export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) lenis.scrollTo(target, { immediate, offset: typeof target === 'number' ? 0 : -72 });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' });
  else target.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' });
}

export function lockScroll(locked) {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}
