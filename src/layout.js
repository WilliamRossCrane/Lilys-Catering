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
${site.noIndex ? '    <meta name="robots" content="noindex, nofollow">' : ''}
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}">
    <link rel="canonical" href="${escapeHtml(page.canonicalUrl)}">
    <link rel="preload" href="assets/fonts/mulish-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="assets/fonts/playfair-display-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="assets/fonts/playfair-display-latin-italic.woff2" as="font" type="font/woff2" crossorigin>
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
