import { escapeHtml } from '../html.js';

export function renderNavigation(pages, currentPage, header = false) {
  return pages
    .map((page) => {
      const current = page.path === currentPage.path ? ' aria-current="page"' : '';
      const className = header && page.path === 'quote.html' ? ' class="button nav-quote"' : '';
      return `          <a href="${escapeHtml(page.path)}"${className}${current}>${escapeHtml(page.navLabel)}</a>`;
    })
    .join('\n');
}
