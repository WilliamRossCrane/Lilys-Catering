import content from './menu.json' with { type: 'json' };

// An empty optional photo object from the editor should still use the placeholder.
export const menuCategories = content.categories.map((category) => ({
  ...category,
  dishes: category.dishes.map((dish) => ({
    ...dish,
    photo: dish.photo?.src ? dish.photo : undefined,
  })),
}));
