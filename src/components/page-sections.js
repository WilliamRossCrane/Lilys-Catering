import { escapeHtml } from '../html.js';

/** @param {{id: string, eyebrow: string, title: string, lead: string}} content Plain text and a unique heading ID; escaped here. */
export function renderPageBanner({ id, eyebrow, title, lead }) {
  return `      <header class="page-banner">
        <div class="page-inner">
          <p class="eyebrow">${escapeHtml(eyebrow)}</p>
          <h1 id="${escapeHtml(id)}" class="section-title">${escapeHtml(title)}</h1>
          <p class="lead">${escapeHtml(lead)}</p>
        </div>
      </header>`;
}

/** @param {Array<{title: string, description: string}>} steps Ordered instructions. */
export function renderSteps(steps) {
  const items = steps
    .map(({ title, description }, index) => {
      const number = String(index + 1).padStart(2, '0');
      return `            <li><span class="step-number" aria-hidden="true">${number}</span><div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(description)}</p></div></li>`;
    })
    .join('\n');

  return `          <ol class="steps" role="list">
${items}
          </ol>`;
}
