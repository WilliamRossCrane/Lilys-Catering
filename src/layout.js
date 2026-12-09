import { escapeHtml } from './html.js';

function renderNavigation(pages, currentPage, header = false) {
  return pages.map((page) => {
    const current = page.path === currentPage.path ? ' aria-current="page"' : '';
    const className = header && page.path === 'quote.html' ? ' class="button nav-quote"' : '';
    return `          <a href="${escapeHtml(page.path)}"${className}${current}>${escapeHtml(page.navLabel)}</a>`;
  }).join('\n');
}

function renderHeader(site, page, pages) {
  return `    <header class="site-header">
      <div class="header-inner">
        <a href="index.html" class="brand">
          <span class="brand-name">${escapeHtml(site.name)}</span>
          <span class="brand-location">${escapeHtml(site.location)}</span>
        </a>
        <nav aria-label="Main" class="header-nav">
${renderNavigation(pages, page, true)}
        </nav>
      </div>
    </header>`;
}

function renderFooter(site, page, pages) {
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
            <a href="quote.html" class="button button-light">Get a quote</a>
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
    <div class="mobile-quote-bar"><a href="quote.html" class="button">Get a quote</a></div>`;
}

function renderWelcome(site) {
  return `    <dialog class="welcome-dialog" aria-labelledby="welcome-title" data-welcome-dialog hidden>
      <div class="welcome-card">
        <button type="button" class="welcome-close" aria-label="Close welcome message" data-dismiss-welcome>&#x2715;</button>
        <p class="welcome-badge">Indigenous owned</p>
        <h2 class="welcome-name" id="welcome-title">Welcome to ${escapeHtml(site.name)}</h2>
        <div class="welcome-divider"></div>
        <p class="welcome-heading">Acknowledgement</p>
        <p class="welcome-text">${escapeHtml(site.acknowledgement)}</p>
        <button type="button" class="button button-light welcome-enter" data-dismiss-welcome autofocus>Enter site</button>
      </div>
    </dialog>`;
}

export function renderLayout({ site, page, pages, content }) {
  return `<!doctype html>
<!-- Generated in dist/ by npm run build. Edit src/pages/, src/components/ and src/layout.js. -->
<html lang="en-AU">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(page.title)}</title>
    <link rel="stylesheet" href="css/site.css">
    <script src="js/site.js" defer></script>
  </head>
  <body class="${escapeHtml(page.bodyClass)}">
${renderHeader(site, page, pages)}
${content}
${renderFooter(site, page, pages)}
${renderWelcome(site)}
  </body>
</html>
`;
}
