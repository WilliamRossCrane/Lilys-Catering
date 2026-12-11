import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { optimiseImages } from './build/images.js';
import { bundle } from './build/bundle.js';
import { readTree, publish } from './build/output.js';
import { menuCategories } from '../src/data/menu.js';
import { site } from '../src/data/site.js';
import { pages } from '../src/pages/index.js';
import { renderLayout } from '../src/layout.js';
import { createImageRenderer } from '../src/components/image.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const check = process.argv.includes('--check');

const assets = await readTree(join(root, 'src', 'assets'), 'assets');
const { images, generated } = await optimiseImages(assets);
const renderImage = createImageRenderer(images);
const expected = new Map([...assets, ...generated]);
for (const page of pages) {
  expected.set(page.path, Buffer.from(renderLayout({
    site, page, pages,
    content: page.render({ site, menuCategories, renderImage }),
  })));
}
for (const file of await bundle(root, dist)) {
  expected.set(relative(dist, file.path), Buffer.from(file.contents));
}

const existing = new Map(await readTree(dist).catch((error) => {
  if (error.code !== 'ENOENT') throw error;
  return [];
}));
const changed = [...expected.keys()].filter((pathname) => !existing.get(pathname)?.equals(expected.get(pathname)));
const extra = [...existing.keys()].filter((pathname) => !expected.has(pathname));

if (!changed.length && !extra.length) {
  console.log('dist/ matches the source pages, bundles and assets.');
} else if (check) {
  console.error('Run npm run build to refresh dist/.');
  if (changed.length) console.error('Missing or changed files\n' + changed.sort().map((name) => join('dist', name)).join('\n'));
  if (extra.length) console.error('Extra files\n' + extra.sort().map((name) => join('dist', name)).join('\n'));
  process.exitCode = 1;
} else {
  await publish(root, dist, expected);
  console.log(`Built ${pages.length} pages, CSS, JavaScript and assets in dist/.`);
}
