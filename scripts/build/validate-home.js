/** Reject incomplete Home edits before replacing the working website preview. */
export function validateHome(home, assetPaths) {
  if (
    [home.introduction, home.story, home.photo?.alt].some(
      (value) => typeof value !== 'string' || !value.trim(),
    )
  ) {
    throw new Error(
      'Home: add the introduction, Meet Hilary text and a description of the main photo.',
    );
  }
  if (
    !/^assets\/images\/.+\.(jpe?g|png)$/i.test(home.photo?.src) ||
    !assetPaths.has(home.photo.src)
  ) {
    throw new Error('Home: choose an existing JPG or PNG for the main photo.');
  }
}
