import { escapeHtml } from '../html.js';

/**
 * @param {import('../pages/page-registry.js').PageDefinition[]} pages Navigation order.
 * @param {import('../pages/page-registry.js').PageDefinition} currentPage Initial active page.
 * @param {{isHeader?: boolean}} options Use the compact quote CTA in the header.
 * @returns {string}
 */
export function renderNavigation(pages, currentPage, { isHeader = false } = {}) {
  return pages
    .map((page) => {
      const current = page.path === currentPage.path ? ' aria-current="page"' : '';
      const isQuoteButton = isHeader && page.path === 'quote.html';
      const className = isQuoteButton ? ' class="button nav-quote"' : '';
      const label = isQuoteButton ? 'Get a Quote' : page.navLabel;
      return `          <a href="${escapeHtml(page.path)}"${className}${current}>${escapeHtml(label)}</a>`;
    })
    .join('\n');
}
