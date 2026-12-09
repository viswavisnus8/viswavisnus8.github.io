(() => {
  'use strict';
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Content is always visible by default, even without JavaScript or browser support.
  if (preference.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const active = new Set();
  const selector = '.section-heading, .about-card, .approach-item, .experience-card, .project, .tech-card, .proof-card, .showcase-shell, .contact-panel, .expertise-grid > article, .expertise > h2';
  const candidates = Array.from(document.querySelectorAll('main ' + selector.split(', ').join(', main ')));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      if (preference.matches) continue;
      const siblings = Array.from(element.parentElement.children).filter(child => child.matches(selector));
      const delay = Math.min(Math.max(0, siblings.indexOf(element)), 3) * 70;
      try {
        const animation = element.animate([
          { opacity: 0, transform: 'translateY(22px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 580, delay, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
        active.add(animation);
        animation.finished.then(() => active.delete(animation), () => active.delete(animation));
      } catch (_) { /* Leave content visible if animation is unavailable. */ }
    }
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
  for (const element of candidates) {
    const rect = element.getBoundingClientRect();
    // Do not fade out content that was already visible when this script loaded.
    if (rect.top >= window.innerHeight && rect.height > 0) observer.observe(element);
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
