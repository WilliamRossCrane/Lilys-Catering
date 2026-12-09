import { escapeHtml } from '../html.js';

const missingPhoto = 'Photo coming soon';
const cameraIcon = '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/></svg>';

function photoMarkup(photo, className) {
  return `<img class="${className}" src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy" decoding="async">`;
}

function renderPreviewCard(dish, categoryName) {
  const media = dish.photo
    ? photoMarkup(dish.photo, 'menu-preview-media')
    : `<p class="menu-preview-media menu-preview-placeholder">${missingPhoto}</p>`;

  return `              <article class="menu-card">
                ${media}
                <div class="menu-preview-copy">
                  <p class="category">${escapeHtml(categoryName)}</p>
                  <h3 class="card-title"><a class="menu-item" href="menu.html#${escapeHtml(dish.id)}">${escapeHtml(dish.name)}</a></h3>
                </div>
              </article>`;
}

export function renderMenuPreviewCards(categories) {
  return categories.flatMap((category) =>
    category.dishes.map((dish) => renderPreviewCard(dish, category.name))
  ).join('\n');
}

function renderDish(dish) {
  const media = dish.photo
    ? photoMarkup(dish.photo, 'dish-photo')
    : `<div class="dish-placeholder">${cameraIcon}<span>${missingPhoto}</span></div>`;
  const tags = dish.tags?.length
    ? `\n                <ul class="dish-tags" role="list">${dish.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}</ul>`
    : '';

  return `            <li id="${escapeHtml(dish.id)}" class="dish">
              ${media}
              <div class="dish-body">
                <h3 class="dish-title">${escapeHtml(dish.name)}</h3>
                <p>${escapeHtml(dish.description)}</p>${tags}
              </div>
            </li>`;
}

function renderMenuCategory(category, finalCard) {
  const id = `category-${escapeHtml(category.id)}`;
  const note = category.note
    ? `\n            <p class="menu-section-note">${escapeHtml(category.note)}</p>`
    : '';

  return `        <section class="menu-section" aria-labelledby="${id}">
          <div class="menu-section-head">
            <h2 id="${id}" class="menu-section-title">${escapeHtml(category.name)}</h2>${note}
          </div>
          <ul class="dish-grid" role="list">
${category.dishes.map(renderDish).join('\n')}${finalCard ? `\n${finalCard}` : ''}
          </ul>
        </section>`;
}

export function renderMenuSections(categories, finalCard) {
  return categories.map((category, index) =>
    renderMenuCategory(category, index === categories.length - 1 ? finalCard : '')
  ).join('\n');
}
