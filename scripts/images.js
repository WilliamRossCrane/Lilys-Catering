import sharp from 'sharp';

// Match the display widths in the page styles; the browser accounts for pixel density.
const sizes = {
  'hero-photo': '(max-width: 720px) min(90vw, 342px), min(38vw, 427px)',
  'menu-preview-media': '(max-width: 580px) 90vw, (max-width: 960px) 44vw, min(29vw, 367px)',
  'dish-photo': '(max-width: 620px) 90vw, min(44vw, 563px)',
  'story-photo-main': '(max-width: 820px) min(79vw, 458px), min(36vw, 430px)',
  'story-photo-small': '(max-width: 820px) min(40vw, 229px), min(18vw, 215px)',
  'about-photo': '(max-width: 620px) 90vw, (max-width: 820px) 44vw, min(35vw, 440px)',
};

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

  return {
    generated,
    render(html) {
      return html.replace(/<img\b[^>]*>/g, (tag) => {
        const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
        const image = images.get(src);
        if (!image) return tag;
        const className = tag.match(/\bclass="([^"]+)"/)?.[1];
        const fallback = image.variants.find(variant => variant.width >= 768) ?? image.variants.at(-1);
        const srcset = image.variants.map(variant => `${variant.path} ${variant.width}w`).join(', ');
        return tag.replace(`src="${src}"`, `src="${fallback.path}" srcset="${srcset}" sizes="${sizes[className] ?? '100vw'}" width="${image.width}" height="${image.height}"`);
      });
    },
  };
}
