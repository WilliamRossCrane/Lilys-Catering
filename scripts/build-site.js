import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateImages } from './build/generate-images.js';
import { bundleAssets } from './build/bundle-assets.js';
import { readDirectoryFiles, publishOutput } from './build/publish-output.js';
import { menuCategories } from '../src/data/menu.js';
import { site } from '../src/data/site.js';
import { pages } from '../src/pages/page-registry.js';
import { renderLayout } from '../src/layout.js';
import { createImageRenderer } from '../src/components/responsive-image.js';
import { validateMenu } from './build/validate-menu.js';
import { validateAbout } from './build/validate-about.js';
import about from '../src/data/about.json' with { type: 'json' };
import { escapeHtml } from '../src/html.js';
import home from '../src/data/home.json' with { type: 'json' };
import { validateHome } from './build/validate-home.js';

const projectDirectory = fileURLToPath(new URL('../', import.meta.url));
const editorPreview = process.argv.includes('--editor-preview');
const outputDirectory = join(projectDirectory, editorPreview ? '.editor-preview' : 'dist');
const renderSite = editorPreview ? { ...site, staffLoginUrl: 'editor/', noIndex: true } : site;
const checkOnly = process.argv.includes('--check');
const publicUrl = new URL(site.url);
if (publicUrl.protocol !== 'https:' || publicUrl.search || publicUrl.hash) {
  throw new Error('site.url must be the public HTTPS website URL without a query or fragment.');
}
const publishedPages = pages.map((page) => ({
  ...page,
  canonicalUrl: new URL(page.path === 'index.html' ? './' : page.path, publicUrl).href,
}));

const sourceAssets = await readDirectoryFiles(join(projectDirectory, 'src', 'assets'), 'assets');
validateMenu(menuCategories, new Set(sourceAssets.map(([path]) => path)));
validateAbout(about, new Set(sourceAssets.map(([path]) => path)));
validateHome(home, new Set(sourceAssets.map(([path]) => path)));
const { images: imageMetadataBySource, generated: generatedAssets } =
  await generateImages(sourceAssets);
const renderImage = createImageRenderer(imageMetadataBySource);
const expectedFiles = new Map([...sourceAssets, ...generatedAssets]);
expectedFiles.set(
  'robots.txt',
  Buffer.from(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', publicUrl).href}\n`),
);
expectedFiles.set(
  'sitemap.xml',
  Buffer.from(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publishedPages.map((page) => `  <url><loc>${escapeHtml(page.canonicalUrl)}</loc></url>`).join('\n')}\n</urlset>\n`,
  ),
);
// Render once, then include every panel in each entry so navigation needs no page fetch.
const renderedPages = publishedPages.map((page) => ({
  ...page,
  content: page.render({ site, menuCategories, renderImage }),
}));
for (const page of publishedPages) {
  expectedFiles.set(
    page.path,
    Buffer.from(
      renderLayout({
        site: renderSite,
        page,
        pages,
        content: renderedPages
          .map((item) =>
            item.content.replace(
              '<main',
              `<main data-page-path="${item.path}" data-page-class="${item.bodyClass}" data-page-title="${escapeHtml(item.title)}" data-page-description="${escapeHtml(item.description)}" data-page-canonical="${escapeHtml(item.canonicalUrl)}"${item.path === page.path ? '' : ' hidden'}`,
            ),
          )
          .join('\n'),
      }),
    ),
  );
}
for (const file of await bundleAssets(projectDirectory, outputDirectory)) {
  expectedFiles.set(relative(outputDirectory, file.path), Buffer.from(file.contents));
}

const existingFiles = new Map(
  await readDirectoryFiles(outputDirectory).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return [];
  }),
);
const changedPaths = [...expectedFiles.keys()].filter(
  (pathname) => !existingFiles.get(pathname)?.equals(expectedFiles.get(pathname)),
);
const extraPaths = [...existingFiles.keys()].filter((pathname) => !expectedFiles.has(pathname));

if (!changedPaths.length && !extraPaths.length) {
  console.log('dist/ matches the source pages, bundles and assets.');
} else if (checkOnly) {
  console.error('Run npm run build to refresh dist/.');
  if (changedPaths.length)
    console.error(
      'Missing or changed files\n' +
        changedPaths
          .sort()
          .map((name) => join('dist', name))
          .join('\n'),
    );
  if (extraPaths.length)
    console.error(
      'Extra files\n' +
        extraPaths
          .sort()
          .map((name) => join('dist', name))
          .join('\n'),
    );
  process.exitCode = 1;
} else {
  await publishOutput(projectDirectory, outputDirectory, expectedFiles);
  console.log(`Built ${pages.length} pages, CSS, JavaScript and assets in dist/.`);
}
