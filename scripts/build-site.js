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

const projectDirectory = fileURLToPath(new URL('../', import.meta.url));
const outputDirectory = join(projectDirectory, 'dist');
const checkOnly = process.argv.includes('--check');

const sourceAssets = await readDirectoryFiles(join(projectDirectory, 'src', 'assets'), 'assets');
validateMenu(menuCategories, new Set(sourceAssets.map(([path]) => path)));
validateAbout(about, new Set(sourceAssets.map(([path]) => path)));
const { images: imageMetadataBySource, generated: generatedAssets } =
  await generateImages(sourceAssets);
const renderImage = createImageRenderer(imageMetadataBySource);
const expectedFiles = new Map([...sourceAssets, ...generatedAssets]);
// Render once, then include every panel in each entry so navigation needs no page fetch.
const renderedPages = pages.map((page) => ({
  ...page,
  content: page.render({ site, menuCategories, renderImage }),
}));
for (const page of pages) {
  expectedFiles.set(
    page.path,
    Buffer.from(
      renderLayout({
        site,
        page,
        pages,
        content: renderedPages
          .map((item) =>
            item.content.replace(
              '<main',
              `<main data-page-path="${item.path}" data-page-class="${item.bodyClass}" data-page-title="${item.title.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}"${item.path === page.path ? '' : ' hidden'}`,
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
