(() => {
  'use strict';
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Content is always visible by default, even without JavaScript or browser support.
  if (preference.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const active = new Set();
  const revealed = new WeakSet();
  const current = new WeakMap();
  const easing = 'cubic-bezier(.22,1,.36,1)';
  function play(element, frames, duration, delay) {
    try {
      current.get(element)?.cancel();
      const animation = element.animate(frames, { duration, delay, easing, fill: 'backwards' });
      current.set(element, animation);
      active.add(animation);
      animation.finished.then(() => active.delete(animation), () => active.delete(animation));
    } catch (_) { /* Content stays visible if animation is unavailable. */ }
  }
  const selector = '.section-heading, .about-card, .approach-item, .experience-card, .project, .tech-card, .proof-card, .showcase-shell, .contact-panel, .expertise-grid > article, .expertise > h2';
  const candidates = Array.from(document.querySelectorAll('main ' + selector.split(', ').join(', main ')));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target;
      if (!entry.isIntersecting) {
        revealed.delete(element);
        continue;
      }
      if (preference.matches || revealed.has(element) || element.closest('.stack-ready')) continue;
      revealed.add(element);
      const heading = element.matches('.section-heading, .expertise > h2');
      const contact = element.matches('.contact-panel');
      const siblings = Array.from(element.parentElement.children).filter(child => child.matches(selector));
      const delay = heading ? 0 : 90 + Math.min(Math.max(0, siblings.indexOf(element)), 3) * 110;
      const distance = heading ? 40 : contact ? 36 : 52;
      play(element, [
        { opacity: 0, transform: `translateY(${distance}px)` },
        { opacity: 1, transform: 'translateY(0)' }
      ], heading ? 700 : 800, delay);
      const visual = element.matches('.project') ? element.querySelector('.project-visual') : null;
      if (visual) play(visual, [
        { clipPath: 'inset(12% 0 0 0)', transform: 'scale(1.045)' },
        { clipPath: 'inset(0% 0 0 0)', transform: 'scale(1)' }
      ], 1000, delay + 100);
    }
  }, { threshold: 0, rootMargin: '0px 0px -64px 0px' });
  for (const element of candidates) {
    const rect = element.getBoundingClientRect();
    // Do not fade out content that was already visible when this script loaded.
    if (rect.height <= 0) continue;
    if (rect.top < window.innerHeight && rect.top + rect.height > 0) revealed.add(element);
    observer.observe(element);
  }
  function stopMotion(event) {
    if (!event.matches) return;
    observer.disconnect();
    active.forEach(animation => animation.cancel());
    active.clear();
  }
  if (preference.addEventListener) preference.addEventListener('change', stopMotion);
  window.addEventListener('pagehide', () => {
    observer.disconnect();
    active.forEach(animation => animation.cancel());
    active.clear();
    if (preference.removeEventListener) preference.removeEventListener('change', stopMotion);
  }, { once: true });
})();
