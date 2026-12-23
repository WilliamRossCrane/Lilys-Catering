import test from 'node:test';
import assert from 'node:assert/strict';
import content from '../src/data/menu.json' with { type: 'json' };
import about from '../src/data/about.json' with { type: 'json' };
import { validateMenu } from '../scripts/build/validate-menu.js';
import { validateAbout } from '../scripts/build/validate-about.js';
import { assignDishIds, validateEditorPhoto } from '../src/editor/content.js';
import home from '../src/data/home.json' with { type: 'json' };
import { validateHome } from '../scripts/build/validate-home.js';

test('Home requires its introduction, short story and an existing described photo', () => {
  const photos = new Set([home.photo.src]);
  assert.doesNotThrow(() => validateHome(home, photos));
  assert.throws(() => validateHome({ ...home, story: '' }, photos));
  assert.throws(() => validateHome({ ...home, introduction: '' }, photos));
  assert.throws(() => validateHome({ ...home, photo: { ...home.photo, alt: '' } }, photos));
  assert.throws(() => validateHome(home, new Set()));
});

const assets = new Set(
  content.categories
    .flatMap((category) => category.dishes.map((dish) => dish.photo?.src))
    .filter(Boolean),
);

test('new dishes get unique links and renaming preserves existing links', () => {
  const categories = structuredClone(content.categories);
  categories[0].dishes.push({ name: 'Gourmet sandwiches', description: 'A new option.' });
  const prepared = assignDishIds(categories);
  assert.equal(prepared[0].dishes.at(-1).id, 'gourmet-sandwiches-2');
  prepared[0].dishes[0].name = 'A renamed dish';
  assert.equal(assignDishIds(prepared)[0].dishes[0].id, 'gourmet-sandwiches');
  assert.doesNotThrow(() => validateMenu(prepared, assets));
});

test('build rejects broken existing links, duplicate IDs and missing photos', () => {
  for (const mutate of [
    (categories) => {
      categories[0].dishes[0].id = 'renamed';
    },
    (categories) => {
      categories[0].dishes.push(structuredClone(categories[0].dishes[0]));
    },
    (categories) => {
      categories[0].dishes[0].photo.src = 'assets/images/missing.jpg';
    },
  ]) {
    const categories = structuredClone(content.categories);
    mutate(categories);
    assert.throws(() => validateMenu(categories, assets));
  }
});

test('photo descriptions are required and external or unsupported images are rejected', () => {
  assert.throws(() => validateEditorPhoto({ src: 'assets/images/test.jpg', alt: '' }, 'Dish'));
  assert.throws(() =>
    validateEditorPhoto({ src: 'https://example.com/test.jpg', alt: 'Food' }, 'Dish'),
  );
  assert.throws(() => validateEditorPhoto({ src: 'assets/images/test.svg', alt: 'Food' }, 'Dish'));
  assert.doesNotThrow(() => validateEditorPhoto(undefined, 'Dish'));
});

test('About content must include story text and a valid photo', () => {
  assert.doesNotThrow(() => validateAbout(about, assets));
  assert.throws(() => validateAbout({ ...about, paragraphs: [] }, assets));
  assert.throws(() => validateAbout({ ...about, photo: { ...about.photo, alt: '' } }, assets));
});
