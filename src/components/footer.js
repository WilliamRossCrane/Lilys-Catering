import { escapeHtml } from '../html.js';
import { renderNavigation } from './navigation.js';

export function renderFooter(site, page, pages) {
  return `    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-top">
          <div class="footer-brand">
            <p class="footer-name">${escapeHtml(site.name)}</p>
            <p class="footer-tagline">Indigenous owned catering in ${escapeHtml(site.location)}.</p>
            <p class="footer-badge">Indigenous owned</p>
          </div>
          <div class="footer-contact">
            <h2 class="footer-heading">Get in touch</h2>
            <p>Catering for Bundaberg and surrounds, ready for pick-up or delivery.</p>
            <!-- Add the approved phone number and email address here once confirmed. -->
            <a href="quote.html" class="button button-light">Get a catering quote</a>
          </div>
        </div>
        <nav aria-label="Footer" class="footer-nav">
${renderNavigation(pages, page)}
        </nav>
        <p class="footer-legal">© ${escapeHtml(site.copyrightYear)} ${escapeHtml(site.name)}</p>
        <section class="ack-panel" aria-labelledby="ack-title">
          <svg class="ack-mark" aria-hidden="true" width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="22" cy="22" r="6"/><path d="M22 4v6M22 34v6M4 22h6M34 22h6M9.3 9.3l4.2 4.2M30.5 30.5l4.2 4.2M9.3 34.7l4.2-4.2M30.5 13.5l4.2-4.2"/></svg>
          <div>
            <h2 class="ack-heading" id="ack-title">Acknowledgement</h2>
            <p class="ack-text">${escapeHtml(site.acknowledgement)}</p>
          </div>
        </section>
      </div>
    </footer>
    ${page.path === 'menu.html' ? '<div class="mobile-quote-bar" hidden><a href="quote.html" class="button">Get a catering quote</a></div>' : ''}`;
}
