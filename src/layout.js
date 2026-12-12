import { escapeHtml } from './html.js';
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderWelcome } from './components/welcome/render.js';

export function renderLayout({ site, page, pages, content }) {
  return `<!doctype html>
<!-- Generated in dist/ by npm run build. Edit src/pages/, src/components/ and src/layout.js. -->
<html lang="en-AU">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(page.title)}</title>
    <script>
      // Keep content hidden until its images are decoded, even when native transitions skip.
      document.documentElement.classList.add('content-loading');
      window.addEventListener('pagereveal', event => {
        if (document.documentElement.classList.contains('content-loading')) {
          event.viewTransition?.skipTransition();
        }
      });
      setTimeout(() => document.documentElement.classList.remove('content-loading'), 3500);
      // Local files cannot reliably use cross-document view transitions.
      if (location.protocol === 'file:' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.classList.add('local-page', 'local-page-loading');
        // Keep the page usable if the main bundle fails to load.
        setTimeout(() => document.documentElement.classList.remove('local-page-loading'), 1500);
      }
    </script>
    <link rel="preload" href="assets/fonts/mulish-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="assets/fonts/playfair-display-latin.woff2" as="font" type="font/woff2" crossorigin>
${page.bodyClass === 'home-page' ? '    <link rel="preload" href="assets/fonts/playfair-display-latin-italic.woff2" as="font" type="font/woff2" crossorigin>\n' : ''}    <link rel="stylesheet" href="css/site.css">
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
