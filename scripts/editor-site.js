import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const branch = 'feature/content-editor';
const currentBranch = () =>
  execFileSync('git', ['branch', '--show-current'], { cwd: root, encoding: 'utf8' }).trim();
if (currentBranch() !== branch) throw new Error(`Switch to ${branch} before starting the editor.`);

const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
};
let message = 'Building website preview…';
let building = false;
let queued = false;
let buildProcess;
let timer;

// Serialise rebuilds so a burst of uploaded images cannot race output publication.
function rebuild() {
  if (building) {
    queued = true;
    return;
  }
  building = true;
  message = 'Building website preview…';
  buildProcess = spawn(process.execPath, ['scripts/build-site.js'], {
    cwd: root,
    stdio: 'inherit',
  });
  buildProcess.on('exit', (code) => {
    building = false;
    message =
      code === 0
        ? 'Preview ready — refresh its tab to see saved changes.'
        : 'Preview build failed. Check the terminal; the last good preview is still available.';
    if (queued) {
      queued = false;
      rebuild();
    }
  });
}

const proxy = spawn(process.execPath, ['node_modules/decap-server/dist/index.js'], {
  cwd: root,
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: '8081',
    BIND_HOST: '127.0.0.1',
    ORIGIN: 'http://127.0.0.1:4174',
    MODE: 'fs',
    GIT_REPO_DIRECTORY: root,
  },
});

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1:4174').pathname);
    response.setHeader('Cache-Control', 'no-store');
    if (pathname === '/editor/status') {
      response
        .writeHead(200, { 'Content-Type': 'application/json' })
        .end(JSON.stringify({ message }));
      return;
    }
    let directory = resolve(root, 'dist');
    let relativePath = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (pathname === '/editor' || pathname.startsWith('/editor/')) {
      directory = resolve(root, 'src/editor');
      relativePath = pathname.replace(/^\/editor\/?/, '') || 'index.html';
      if (/^(?:decap-cms|\d+\.decap-cms)\.js$|\.wasm$|^cms\.css$/.test(relativePath)) {
        directory = resolve(root, 'node_modules/decap-cms/dist');
      }
    } else if (pathname.startsWith('/assets/images/')) {
      // Newly uploaded originals are available before the responsive build completes.
      directory = resolve(root, 'src');
      try {
        await readFile(resolve(directory, relativePath));
      } catch {
        directory = resolve(root, 'dist');
      }
    }
    const filename = resolve(directory, relativePath);
    if (!filename.startsWith(directory + sep)) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    const bytes = await readFile(filename);
    response.writeHead(200, {
      'Content-Type': types[extname(filename)] || 'application/octet-stream',
    });
    response.end(bytes);
  } catch {
    response.writeHead(404).end('Not found');
  }
});

const watchers = ['src/data', 'src/assets/images'].map((directory) =>
  watch(resolve(root, directory), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(rebuild, 300);
  }),
);

// Stop the local file writer if the developer switches away from the experiment.
const branchMonitor = setInterval(() => {
  try {
    if (currentBranch() !== branch) stop();
  } catch {
    stop();
  }
}, 1000);
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  clearInterval(branchMonitor);
  clearTimeout(timer);
  watchers.forEach((watcher) => watcher.close());
  proxy.kill();
  buildProcess?.kill();
  server.close();
  process.exitCode = code;
}
proxy.on('exit', (code) => {
  if (!stopping) stop(code || 1);
});
proxy.on('error', (error) => {
  console.error(error);
  stop(1);
});
server.on('error', (error) => {
  console.error(error);
  stop(1);
});
process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
server.listen(4174, '127.0.0.1', () => {
  console.log('Local menu editor: http://127.0.0.1:4174/editor/');
  console.log('Saves modify local files only. Stop the editor before switching branches.');
  rebuild();
});
