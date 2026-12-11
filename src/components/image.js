import { escapeHtml } from '../html.js';

// Bind build-time metadata once; pages choose their own display size and attributes.
export function createImageRenderer(images) {
  return function renderImage({ sizes = '100vw', ...attributes }) {
    const image = images.get(attributes.src);
    const output = {};
    for (const [name, value] of Object.entries(attributes)) {
      if (name === 'src' && image) {
        const fallback = image.variants.find(variant => variant.width >= 768) ?? image.variants.at(-1);
        Object.assign(output, {
          src: fallback.path,
          srcset: image.variants.map(variant => `${variant.path} ${variant.width}w`).join(', '),
          sizes,
          width: image.width,
          height: image.height,
        });
      } else {
        output[name] = value;
      }
    }
    return `<img ${Object.entries(output).map(([name, value]) => `${name}="${escapeHtml(value)}"`).join(' ')}>`;
  };
}
