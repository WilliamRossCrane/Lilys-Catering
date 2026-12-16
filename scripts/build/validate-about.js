/** Keep malformed editor data out of the published output. */
export function validateAbout(about, assetPaths) {
  const required = [about.lead, about.greeting, about.photo?.alt];
  if (
    !Array.isArray(about.paragraphs) ||
    !about.paragraphs.length ||
    [...required, ...about.paragraphs].some((text) => typeof text !== 'string' || !text.trim())
  ) {
    throw new Error(
      'About content: introduction, opening paragraph, story and image description are required.',
    );
  }
  if (
    !/^assets\/images\/.+\.(jpe?g|png)$/i.test(about.photo?.src) ||
    !assetPaths.has(about.photo.src)
  ) {
    throw new Error('About content: select an existing JPG or PNG from assets/images/.');
  }
}
