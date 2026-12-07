(() => {
  'use strict';
  const directory = document.querySelector('.privacy-directory');
  if (!directory) return;
  const links = [...directory.querySelectorAll('ol a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const siteNav = document.querySelector('.site-nav');
  let offset = 100;
  let scheduled = false;

  function update() {
    scheduled = false;
    let current = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= offset + 36) current = index;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      current = sections.length - 1;
    }
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  }

  function measure() {
    offset = Math.ceil(siteNav ? siteNav.getBoundingClientRect().height : 70) + 24;
    document.body.style.setProperty('--privacy-scroll-offset', `${offset}px`);
    schedule();
  }

  // Native anchors retain URL fragments and work without JavaScript.
  links.forEach((link, index) => link.addEventListener('click', () => {
    sections[index].focus({preventScroll: true});
  }));
  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', measure, {passive: true});
  window.addEventListener('hashchange', schedule);
  if (siteNav && 'ResizeObserver' in window) new ResizeObserver(measure).observe(siteNav);
  measure();
})();
