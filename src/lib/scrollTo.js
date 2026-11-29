/** Rolagem acessível para âncoras internas, respeitando prefers-reduced-motion. */
export function scrollToHash(hash) {
  const target = hash === '#topo' ? document.body : document.querySelector(hash);
  if (!target) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hash === '#topo') {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  } else {
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
  }
  history.replaceState(null, '', hash === '#topo' ? window.location.pathname : hash);
}
