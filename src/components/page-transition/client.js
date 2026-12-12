/** Fade local-file navigation; hosted pages use native cross-document transitions. */
export function mountPageTransition() {
  if (location.protocol !== 'file:') return;

  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const reveal = () => root.classList.remove('local-page-loading', 'local-page-leaving');
  document.fonts.ready.then(reveal);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) reveal();
  });

  let navigating = false;
  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      reducedMotion.matches
    )
      return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const destination = new URL(link.href);
    const current = new URL(location.href);
    if (
      destination.protocol !== 'file:' ||
      !destination.pathname.endsWith('.html') ||
      new URL('.', destination).href !== new URL('.', current).href ||
      destination.pathname === current.pathname
    )
      return;

    event.preventDefault();
    if (navigating) return;
    navigating = true;
    root.classList.add('local-page-leaving');
    setTimeout(() => location.assign(destination.href), 180);
  });
  window.addEventListener('pageshow', () => {
    navigating = false;
  });
}
