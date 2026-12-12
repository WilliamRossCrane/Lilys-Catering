/** This small catalogue loads all photos before revealing content, including carousel copies. */
async function waitForPageContent() {
  // Font metrics and mounted components must settle before choosing responsive images.
  await document.fonts.ready;
  const images = [...document.querySelectorAll('main img')];
  await Promise.allSettled(
    images.map(async (image) => {
      if (!image.complete) {
        await new Promise((resolve) => {
          const finish = () => {
            image.removeEventListener('load', finish);
            image.removeEventListener('error', finish);
            resolve();
          };
          image.addEventListener('load', finish);
          image.addEventListener('error', finish);
        });
      }
      try {
        await image.decode();
      } catch {
        // A responsive source change can cancel decoding; retry the selected source once.
        if (image.naturalWidth) await image.decode().catch(() => {});
      }
    }),
  );
}

/** Prepare content before native transitions, with a fade fallback for local files. */
export function mountPageTransition() {
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const reveal = () =>
    root.classList.remove('content-loading', 'local-page-loading', 'local-page-leaving');
  Promise.race([
    waitForPageContent(),
    // A failed request must not hold the whole page indefinitely.
    new Promise((resolve) => setTimeout(resolve, 3000)),
  ]).then(() => {
    reveal();
  });
  if (location.protocol !== 'file:') return;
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
