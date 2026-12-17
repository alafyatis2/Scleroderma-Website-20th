// Sticky nav: switches to the compact "stuck" state once the page has
// scrolled past half a viewport height. Shared by every page.
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const onNavScroll = () => nav.classList.toggle('is-stuck', window.scrollY > window.innerHeight * .5);
  addEventListener('scroll', onNavScroll, { passive: true });
  addEventListener('resize', onNavScroll, { passive: true });
  onNavScroll();

  // Mobile menu toggle.
  const toggle = nav.querySelector('.nav__toggle');
  const links = nav.querySelector('.nav__links');
  if (!toggle || !links) return;
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  addEventListener('resize', () => { if (window.innerWidth > 820) setOpen(false); });
})();
