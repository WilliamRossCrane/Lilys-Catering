const expectedDishes = {
  sandwiches: ['gourmet-sandwiches', 'tiered-sandwiches'],
  platters: ['antipasto-platters', 'fruit-platters', 'sweet-platters'],
  baking: ['fresh-scones'],
};

/** Reject malformed editor content before replacing the last usable build. */
export function validateMenu(categories, assetPaths) {
  const fail = (message) => {
    throw new Error(`Menu content: ${message}`);
  };
  const requireText = (value, label) => {
    if (typeof value !== 'string' || !value.trim()) fail(`${label} is required.`);
  };
  if (!Array.isArray(categories) || categories.length !== Object.keys(expectedDishes).length) {
    fail('Keep the existing menu categories.');
  }
  const seen = new Set();
  const dishIds = new Set();
  for (const category of categories) {
    const expected = Object.hasOwn(expectedDishes, category.id)
      ? expectedDishes[category.id]
      : null;
    if (!expected || seen.has(category.id)) fail('Category IDs must stay unchanged and unique.');
    seen.add(category.id);
    requireText(category.name, 'Category name');
    if (category.note != null && typeof category.note !== 'string')
      fail('Category notes must be text.');
    if (
      !Array.isArray(category.dishes) ||
      !expected.every((id) => category.dishes.some((dish) => dish.id === id))
    ) {
      fail(`Keep the existing dishes in ${category.name}.`);
    }
    for (const dish of category.dishes) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(dish.id) || dishIds.has(dish.id)) {
        fail('Dish links must be unique and use lowercase letters, numbers and hyphens.');
      }
      dishIds.add(dish.id);
      requireText(dish.name, 'Dish name');
      requireText(dish.description, `${dish.name} description`);
      if (
        dish.tags != null &&
        (!Array.isArray(dish.tags) ||
          dish.tags.some((tag) => typeof tag !== 'string' || !tag.trim()))
      ) {
        fail(`${dish.name} dietary tags must be non-empty text.`);
      }
      if (dish.photo) {
        requireText(dish.photo.alt, `${dish.name} image description`);
        if (
          !/^assets\/images\/.+\.(jpe?g|png)$/i.test(dish.photo.src) ||
          !assetPaths.has(dish.photo.src)
        ) {
          fail(`${dish.name} photo must reference an existing JPG or PNG in assets/images/.`);
        }
      }
    }
  }
}
