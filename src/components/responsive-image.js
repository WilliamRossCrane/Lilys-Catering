import { escapeHtml } from '../html.js';

/**
 * @typedef {{width: number, height: number, variants: Array<{path: string, width: number}>}} ImageMetadata
 */

/**
 * Bind generated image metadata once, without exposing build tools to browser code.
 * @param {Map<string, ImageMetadata>} imageMetadataBySource Original published path → metadata.
 */
export function createImageRenderer(imageMetadataBySource) {
  /**
   * `sizes` must match the image's CSS display width at each breakpoint. The browser
   * combines it with pixel density to choose a variant; it does not set layout width.
   * @param {{src: string, alt: string, sizes?: string, [attribute: string]: string}} attributes
   * @returns {string} Escaped image markup, preserving unprocessed sources as supplied.
   */
  return function renderImage({ sizes = '100vw', ...attributes }) {
    const image = imageMetadataBySource.get(attributes.src);
    const output = {};
    for (const [name, value] of Object.entries(attributes)) {
      if (name === 'src' && image) {
        const fallback =
          image.variants.find((variant) => variant.width >= 768) ?? image.variants.at(-1);
        // Put responsive hints before src so the preload scanner can choose the right file.
        Object.assign(output, {
          sizes,
          srcset: image.variants.map((variant) => `${variant.path} ${variant.width}w`).join(', '),
          src: fallback.path,
          width: image.width,
          height: image.height,
        });
      } else {
        output[name] = value;
      }
    }
    return `<img ${Object.entries(output)
      .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
      .join(' ')}>`;
  };
}
