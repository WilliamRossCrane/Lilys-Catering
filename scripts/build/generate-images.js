import sharp from 'sharp';

/**
 * @param {Array<[string, Buffer]>} assets Published relative paths and original file bytes.
 * @returns {Promise<{images: Map<string, import('../../src/components/responsive-image.js').ImageMetadata>, generated: Map<string, Buffer>}>}
 */
export async function generateImages(assets) {
  const images = new Map();
  const generated = new Map();
  await Promise.all(
    assets
      .filter(([path]) => /\.(jpe?g|png)$/i.test(path))
      .map(async ([path, contents]) => {
        const original = await sharp(contents).rotate().toBuffer();
        const { width, height } = await sharp(original).metadata();
        // Cap at the original width so small uploads are never enlarged or emitted twice.
        const widths = [
          ...new Set([320, 480, 768, 1024, 1440].map((value) => Math.min(value, width))),
        ];
        const variants = await Promise.all(
          widths.map(async (size) => {
            const output = path.replace(/\.[^.]+$/, `-${size}.webp`);
            generated.set(
              output,
              await sharp(original).resize({ width: size }).webp({ quality: 78 }).toBuffer(),
            );
            return { path: output, width: size };
          }),
        );
        images.set(path, { width, height, variants });
      }),
  );

  return { images, generated };
}
