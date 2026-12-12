import { renderMenuPreviewCards } from '../menu-cards.js';

export function renderCarousel({ menuCategories, renderImage }) {
  return `      <section id="menu-preview" class="menu menu-preview" data-menu-carousel aria-labelledby="menu-preview-title">
        <div class="menu-inner">
          <div class="menu-heading">
            <h2 id="menu-preview-title" class="section-title">On the menu</h2>
            <div hidden class="carousel-controls">
              <button type="button" class="rotation-button" aria-controls="menu-preview-cards">Pause rotation</button>
              <div class="carousel-arrows">
                <button type="button" aria-label="Previous menu item" data-step="previous" aria-controls="menu-preview-cards" class="arrow-button"><svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"></path></svg></button>
                <button type="button" aria-label="Next menu item" data-step="next" aria-controls="menu-preview-cards" class="arrow-button"><svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"></path></svg></button>
              </div>
            </div>
          </div>
          <div class="menu-viewport" id="menu-preview-cards" tabindex="0" aria-label="Menu preview items" role="region">
            <div class="menu-track">
${renderMenuPreviewCards(menuCategories, renderImage)}
            </div>
          </div>
          <div class="menu-preview-actions">
            <a href="menu.html" class="full-menu-link">View the menu <span aria-hidden="true">→</span></a>
            <a href="quote.html" class="button button-secondary">Get a catering quote</a>
          </div>
        </div>
      </section>`;
}
