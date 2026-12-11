import { mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';

export async function readTree(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const filename = join(directory, entry.name);
    const pathname = join(prefix, entry.name);
    if (entry.isDirectory()) return readTree(filename, pathname);
    return [[pathname, await readFile(filename)]];
  }));
  return files.flat();
}

export async function publish(root, dist, expected) {
  const staging = await mkdtemp(join(root, '.dist-build-'));
  const prepared = join(staging, 'site');
  const previous = join(staging, 'previous');
  let keepPrevious = false;
  try {
    for (const [pathname, contents] of expected) {
      const filename = join(prepared, pathname);
      await mkdir(dirname(filename), { recursive: true });
      await writeFile(filename, contents);
    }

    // Replace the complete site once every output has been written.
    let hasPrevious = false;
    try {
      await rename(dist, previous);
      hasPrevious = true;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }

    try {
      await rename(prepared, dist);
    } catch (error) {
      if (hasPrevious) {
        try {
          await rename(previous, dist);
        } catch (restoreError) {
          keepPrevious = true;
          throw new AggregateError([error, restoreError], `The previous build is saved in ${relative(root, previous)}.`);
        }
      }
      throw error;
    }
  } finally {
    if (!keepPrevious) await rm(staging, { recursive: true, force: true });
  }
}

