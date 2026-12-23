/**
 * Switch pre-rendered pages instantly while preserving real links and browser history.
 * @param {(page: HTMLElement) => void} onPageChange Mount components after their panel is visible.
 */
export function mountPageNavigation(onPageChange) {
  const pages = new Map(
    [...document.querySelectorAll('main[data-page-path]')].map((page) => [
      page.dataset.pagePath,
      page,
    ]),
  );
  const directory = new URL('.', location.href);
  const findPage = (url) => pages.get(url.pathname.split('/').pop() || 'index.html');

  function showPage(url, focusPage = false) {
    const target = findPage(url);
    if (!target) return;
    pages.forEach((page) => {
      page.hidden = page !== target;
    });
    document.body.className = target.dataset.pageClass;
    document.title = target.dataset.pageTitle;
    document.querySelector('meta[name="description"]').content = target.dataset.pageDescription;
    document.querySelector('link[rel="canonical"]').href = target.dataset.pageCanonical;
    document.querySelectorAll('nav a').forEach((link) => {
      if (findPage(new URL(link.href)) === target) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    onPageChange(target);
    let anchor;
    try {
      anchor = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
    } catch {
      /* Malformed fragments fall back to the page top. */
    }
    if (anchor && target.contains(anchor)) anchor.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    if (focusPage) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }

  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href);
    if (new URL('.', url).href !== directory.href || !findPage(url)) return;
    // Some browsers disallow changing file paths via history; regular links still work there.
    try {
      if (url.href !== location.href) history.pushState(null, '', url);
    } catch {
      return;
    }
    event.preventDefault();
    showPage(url, true);
  });
  window.addEventListener('popstate', () => showPage(new URL(location.href), true));
  showPage(new URL(location.href));
}
