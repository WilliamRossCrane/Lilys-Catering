const sandwichOptions = ['Gluten free available', 'Vegan available'];

export const menuCategories = [
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    note: 'Gluten free and vegan options are available on our sandwiches.',
    dishes: [
      {
        id: 'gourmet-sandwiches',
        name: 'Gourmet sandwiches',
        description:
          'Focaccia sandwiches with ham, chicken or salami, cheese, tomato and fresh salad.',
        photo: {
          src: 'assets/images/gourmet-sandwiches.jpg',
          alt: 'Gourmet focaccia sandwiches cut in halves, filled with ham, chicken, salami, cheese, tomato and salad leaves',
        },
        tags: sandwichOptions,
      },
      {
        id: 'tiered-sandwiches',
        name: 'Two and three tier sandwiches',
        description:
          'Classic finger sandwiches with ham, cheese, tomato and fresh leaves, in two or three tier sets.',
        photo: {
          src: 'assets/images/finger-sandwiches.jpg',
          alt: 'A box of soft white finger sandwiches with ham, cheese, tomato and rocket, topped with edible flowers',
        },
        tags: sandwichOptions,
      },
    ],
  },
  {
    id: 'platters',
    name: 'Platters',
    note: 'Made to share, and packed ready for pick-up or delivery.',
    dishes: [
      {
        id: 'antipasto-platters',
        name: 'Antipasto platters',
        description:
          'Cheeses, cured meats, fresh fruit, dips, olives and nuts, finished with edible flowers.',
        photo: {
          src: 'assets/images/antipasto-platter.jpg',
          alt: 'Close view of an antipasto platter with sliced cheese, kabana sticks, salami, strawberries, blueberries, carrot, mixed nuts, olives and edible flowers',
        },
      },
      {
        id: 'fruit-platters',
        name: 'Fruit platters',
        description: 'Fresh fruit, cut and arranged to share.',
      },
      {
        id: 'sweet-platters',
        name: 'Sweet platters',
        description: 'A selection of sweet treats for morning teas and celebrations.',
      },
    ],
  },
  {
    id: 'baking',
    name: 'Baking',
    dishes: [
      {
        id: 'fresh-scones',
        name: 'Fresh scones',
        description: 'Freshly baked scones for morning and afternoon teas.',
      },
    ],
  },
];
