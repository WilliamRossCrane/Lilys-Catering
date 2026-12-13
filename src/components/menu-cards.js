import { escapeHtml } from '../html.js';

const missingPhoto = 'Photo coming soon';
const cameraIcon =
  '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/></svg>';

function renderPreviewCard(dish, categoryName, renderImage) {
  const media = dish.photo
    ? renderImage({
        class: 'menu-preview-media',
        ...dish.photo,
        loading: 'eager',
        decoding: 'async',
        sizes: '(max-width: 580px) 90vw, (max-width: 960px) 44vw, (max-width: 1265px) 29vw, 367px',
      })
    : `<p class="menu-preview-media menu-preview-placeholder">${missingPhoto}</p>`;

  return `              <article class="menu-card">
                ${dish.photo ? `<div class="food-photo-frame">${media}</div>` : media}
                <div class="menu-preview-copy">
                  <p class="category">${escapeHtml(categoryName)}</p>
                  <h3 class="card-title"><a class="menu-item" href="menu.html#${escapeHtml(dish.id)}">${escapeHtml(dish.name)}</a></h3>
                </div>
              </article>`;
}

/**
 * @param {typeof import('../data/menu.js').menuCategories} categories Ordered menu data.
 * @param {ReturnType<typeof import('./responsive-image.js').createImageRenderer>} renderImage Build-bound image renderer.
 * @returns {string}
 */
export function renderMenuPreviewCards(categories, renderImage) {
  return categories
    .flatMap((category) =>
      category.dishes.map((dish) => renderPreviewCard(dish, category.name, renderImage)),
    )
    .join('\n');
}

function renderDish(dish, renderImage) {
  const media = dish.photo
    ? renderImage({
        class: 'dish-photo',
        ...dish.photo,
        loading: 'eager',
        decoding: 'async',
        sizes: '(max-width: 620px) 90vw, (max-width: 1279px) 44vw, 563px',
      })
    : `<div class="dish-placeholder">${cameraIcon}<span>${missingPhoto}</span></div>`;
  const tags = dish.tags?.length
    ? `\n                <ul class="dish-tags" role="list">${dish.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}</ul>`
    : '';

  return `            <li id="${escapeHtml(dish.id)}" class="dish">
              ${dish.photo ? `<div class="food-photo-frame">${media}</div>` : media}
              <div class="dish-body">
                <h3 class="dish-title">${escapeHtml(dish.name)}</h3>
                <p>${escapeHtml(dish.description)}</p>${tags}
                <a class="full-menu-link" href="quote.html?dish=${encodeURIComponent(dish.id)}" aria-label="Enquire about ${escapeHtml(dish.name)}">Enquire about this dish <span aria-hidden="true">→</span></a>
              </div>
            </li>`;
}

function renderMenuCategory(category, finalCard, renderImage) {
  const id = `category-${escapeHtml(category.id)}`;
  const note = category.note
    ? `\n            <p class="menu-section-note">${escapeHtml(category.note)}</p>`
    : '';

  return `        <section class="menu-section" aria-labelledby="${id}">
          <div class="menu-section-head">
            <h2 id="${id}" class="menu-section-title">${escapeHtml(category.name)}</h2>${note}
          </div>
          <ul class="dish-grid" role="list">
${category.dishes.map((dish) => renderDish(dish, renderImage)).join('\n')}${finalCard ? `\n${finalCard}` : ''}
          </ul>
        </section>`;
}

/**
 * @param {typeof import('../data/menu.js').menuCategories} categories Ordered menu data.
 * @param {string} finalCard Trusted invitation markup appended to the final category.
 * @param {ReturnType<typeof import('./responsive-image.js').createImageRenderer>} renderImage Build-bound image renderer.
 * @returns {string}
 */
export function renderMenuSections(categories, finalCard, renderImage) {
  return categories
    .map((category, index) =>
      renderMenuCategory(category, index === categories.length - 1 ? finalCard : '', renderImage),
    )
    .join('\n');
}
