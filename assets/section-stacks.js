(() => {
  'use strict';
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const groups = [...document.querySelectorAll('#experience .experience-grid, #projects .projects-grid')];
  const header = document.querySelector('.site-header');
  let active = [], frame = 0;
  const clamp = n => Math.max(0, Math.min(1, n));
  function paint() {
    frame = 0;
    for (const group of active) {
      const items = [...group.children];
      items.forEach((card,i) => {
        const next = items[i+1];
        const p = next ? clamp((innerHeight*.8-next.getBoundingClientRect().top)/(innerHeight*.65)) : 0;
        card.style.setProperty('--stack-scale',String(1-p*.065));
      });
    }
  }
  function schedule() { if (!frame && active.length) frame=requestAnimationFrame(paint); }
  function setup() {
    active=[];
    const top=Math.max(100, (header?.getBoundingClientRect().bottom || 80)+24);
    for (const group of groups) {
      group.classList.remove('stack-ready');
      [...group.children].forEach(card=>card.style.removeProperty('--stack-scale'));
      if (preference.matches || innerWidth<1000 || innerHeight<700) continue;
      group.style.setProperty('--stack-top',top+'px');
      [...group.children].forEach((card,i)=>card.style.setProperty('--stack-index',i));
      group.classList.add('stack-ready');
      // Long cards must remain fully readable in short viewports or at large text sizes.
      if ([...group.children].some((card,i)=>card.offsetHeight+top+i*20>innerHeight-24)) {
        group.classList.remove('stack-ready');
      } else active.push(group);
    }
    schedule();
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',setup,{passive:true});
  addEventListener('load',setup,{once:true});
  preference.addEventListener('change',setup);
  addEventListener('pagehide',()=>cancelAnimationFrame(frame),{once:true});
  setup();
})();
