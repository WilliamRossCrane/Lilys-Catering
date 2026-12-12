import { escapeHtml } from '../html.js';

export function renderNavigation(pages, currentPage, header = false) {
  return pages
    .map((page) => {
      const current = page.path === currentPage.path ? ' aria-current="page"' : '';
      const className = header && page.path === 'quote.html' ? ' class="button nav-quote"' : '';
      const label = header && page.path === 'quote.html' ? 'Get a Quote' : page.navLabel;
      return `          <a href="${escapeHtml(page.path)}"${className}${current}>${escapeHtml(label)}</a>`;
    })
    .join('\n');
}
