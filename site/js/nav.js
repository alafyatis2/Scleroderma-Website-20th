// Sticky nav: switches to the compact "stuck" state once the page has
// scrolled past half a viewport height. Shared by every page.
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const onNavScroll = () => nav.classList.toggle('is-stuck', window.scrollY > window.innerHeight * .5);
  addEventListener('scroll', onNavScroll, { passive: true });
  addEventListener('resize', onNavScroll, { passive: true });
  onNavScroll();
})();
