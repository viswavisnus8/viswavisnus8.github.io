(() => {
  'use strict';
  const key = 'viswavisnus:greeting:v1';
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return;
  try { if (sessionStorage.getItem(key)) return; } catch (_) { /* Storage is optional. */ }
  if (!document.body || document.querySelector('.site-greeting')) return;
  const overlay = document.createElement('div');
  overlay.className = 'site-greeting';
  const word = document.createElement('p');
  word.className = 'site-greeting__word';
  word.setAttribute('aria-hidden', 'true');
  word.textContent = 'Hello';
  const skip = document.createElement('button');
  skip.type = 'button';
  skip.className = 'site-greeting__skip';
  skip.textContent = 'Skip intro';
  const timers = [];
  let leaving = false;
  function finish() {
    if (leaving) return;
    leaving = true;
    timers.forEach(clearTimeout);
    const returnFocus = document.activeElement === skip;
    overlay.classList.add('is-leaving');
    document.removeEventListener('keydown', onKey);
    if (preference.removeEventListener) preference.removeEventListener('change', onPreference);
    timers.push(setTimeout(() => {
      overlay.remove();
      if (returnFocus) document.querySelector('a.logo')?.focus();
    }, 440));
  }
  function onKey(event) { if (event.key === 'Escape') finish(); }
  function onPreference(event) { if (event.matches) finish(); }
  skip.addEventListener('click', finish);
  document.addEventListener('keydown', onKey);
  if (preference.addEventListener) preference.addEventListener('change', onPreference);
  overlay.append(word, skip);
  document.body.appendChild(overlay);
  try { sessionStorage.setItem(key, 'seen'); } catch (_) { /* No dependency on storage. */ }
  timers.push(setTimeout(() => { word.textContent = 'வணக்கம்'; }, 500));
  timers.push(setTimeout(() => { word.textContent = 'Hallo'; }, 1000));
  timers.push(setTimeout(finish, 1550));
  window.addEventListener('pagehide', finish, { once: true });
})();
