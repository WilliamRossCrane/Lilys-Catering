import sharp from 'sharp';

export async function optimiseImages(assets) {
  const images = new Map();
  const generated = new Map();
  await Promise.all(assets.filter(([path]) => /\.(jpe?g|png)$/i.test(path)).map(async ([path, contents]) => {
    const original = await sharp(contents).rotate().toBuffer();
    const { width, height } = await sharp(original).metadata();
    const widths = [...new Set([320, 480, 768, 1024, 1440].map(value => Math.min(value, width)))];
    const variants = await Promise.all(widths.map(async (size) => {
      const output = path.replace(/\.[^.]+$/, `-${size}.webp`);
      generated.set(output, await sharp(original).resize({ width: size }).webp({ quality: 78 }).toBuffer());
      return { path: output, width: size };
    }));
    images.set(path, { width, height, variants });
  }));

  return { images, generated };
}
