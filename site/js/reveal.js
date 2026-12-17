// Scroll-reveal helpers shared across pages.
// initReveal: simple IntersectionObserver fade/rise-in, staggered, fires once per element.
// initRevealWithSweep: same, plus a rAF-throttled rect sweep as a fail-safe for elements
// an anchor jump or fast fling could scroll past before the observer ever sees them.
function initReveal(selector, { rootMargin = '0px 0px -10% 0px', maxStagger = 3, staggerMs = 110 } = {}) {
  const targets = [...document.querySelectorAll(selector)];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin });
  targets.forEach((el, i) => {
    el.setAttribute('data-rv', '');
    el.style.transitionDelay = Math.min(i % (maxStagger + 1), maxStagger) * staggerMs + 'ms';
    io.observe(el);
  });
  return targets;
}

function initRevealWithSweep(selector, { rootMargin = '0px 0px -12% 0px', maxStagger = 4, staggerMs = 110 } = {}) {
  const targets = [...document.querySelectorAll(selector)];
  targets.forEach((el, i) => {
    el.setAttribute('data-rv', '');
    el.style.transitionDelay = Math.min(i % (maxStagger + 1), maxStagger) * staggerMs + 'ms';
  });
  const show = el => {
    el.classList.add('is-in');
    setTimeout(() => { el.style.transitionDelay = ''; el.style.willChange = ''; }, 1400);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) show(e.target); }), { rootMargin });
  targets.forEach(el => io.observe(el));
  let queued = false;
  const sweep = () => {
    queued = false;
    let left = false;
    targets.forEach(el => {
      if (el.classList.contains('is-in')) return;
      if (el.getBoundingClientRect().top < innerHeight) show(el); else left = true;
    });
    if (!left) { removeEventListener('scroll', onTick); io.disconnect(); }
  };
  const onTick = () => { if (!queued) { queued = true; requestAnimationFrame(sweep); } };
  addEventListener('scroll', onTick, { passive: true });
  addEventListener('resize', onTick, { passive: true });
  sweep();
  return targets;
}
