/** Assign a link once when adding a dish; renaming an existing dish preserves its URL. */
export function assignDishIds(categories) {
  const used = new Set(
    categories.flatMap((category) => category.dishes.map((dish) => dish.id)).filter(Boolean),
  );
  return categories.map((category) => ({
    ...category,
    dishes: category.dishes.map((dish) => {
      if (dish.id) return dish;
      const base =
        dish.name
          .normalize('NFKD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'dish';
      let id = base;
      for (let suffix = 2; used.has(id); suffix++) id = `${base}-${suffix}`;
      used.add(id);
      return { ...dish, id };
    }),
  }));
}

export function validateEditorPhoto(photo, label) {
  if (!photo?.src) return;
  if (!photo.alt?.trim()) throw new Error(`Add an image description for ${label} before saving.`);
  if (!/^assets\/images\/[a-zA-Z0-9/_ .-]+\.(jpe?g|png)$/i.test(photo.src)) {
    throw new Error(`Choose a JPG or PNG from the image library for ${label}.`);
  }
}
