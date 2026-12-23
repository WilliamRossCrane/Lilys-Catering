import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createOnlineEditorConfig } from './build/editor-config.js';
import { site } from '../src/data/site.js';

const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
const branch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();
if (branch !== 'feature/content-editor')
  throw new Error('Build the test editor from feature/content-editor only.');
const config = createOnlineEditorConfig(
  JSON.parse(await readFile('src/editor/config.json', 'utf8')),
  {
    siteId: process.env.EDITOR_TURBO_SITE_ID,
    previewUrl: process.env.EDITOR_PREVIEW_URL,
  },
);
if (config.site_url === new URL(site.url).origin) {
  throw new Error('Use a separate test website address, not the live site.');
}
execFileSync(process.execPath, ['scripts/build-site.js', '--editor-preview'], { stdio: 'inherit' });
await mkdir('.editor-preview/editor', { recursive: true });
await cp('src/editor', '.editor-preview/editor', { recursive: true });
await cp('node_modules/decap-cms/dist', '.editor-preview/editor', { recursive: true });
await writeFile('.editor-preview/editor/config.json', JSON.stringify(config, null, 2));
console.log(
  'Built the separate test editor in .editor-preview/. The public dist/ output is unchanged.',
);
