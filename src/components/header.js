import { escapeHtml } from '../html.js';
import { renderNavigation } from './navigation.js';

export function renderHeader(site, page, pages) {
  return `    <header class="site-header">
      <div class="header-inner">
        <a href="index.html" class="brand">
          <span class="brand-name">${escapeHtml(site.name)}</span>
          <span class="brand-location">${escapeHtml(site.location)}</span>
        </a>
        <nav aria-label="Main" class="header-nav">
${renderNavigation(pages, page, { isHeader: true })}
        </nav>
      </div>
    </header>`;
}
