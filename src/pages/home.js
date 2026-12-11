import { renderMenuPreviewCards } from '../components/menu-cards.js';
import { escapeHtml } from '../html.js';

export function renderHome({ site, menuCategories }) {
  const brand = escapeHtml(site.name);
  const ownerName = escapeHtml(site.ownerName);

  return `    <main>
      <section class="hero">
        <div class="hero-inner">
          <div class="hero-copy">
            <p class="eyebrow">Indigenous owned catering · Bundaberg</p>
            <h1 class="hero-title">Good food that brings <em class="hero-emphasis">people</em> together</h1>
            <p class="hero-summary">Platters, sandwiches and scones for workplaces, families and community events around Bundaberg.</p>
            <div class="hero-actions">
              <a href="quote.html" class="button button-light">Get a quote now</a>
              <a href="menu.html" class="button button-outline-light">See the menu</a>
            </div>
          </div>
          <div class="hero-media">
            <img src="assets/images/antipasto-box.jpg" alt="An antipasto platter in a box with sliced cheese, cubed cheese, cured meats, green grapes, strawberries, carrot sticks, cucumber, dips and edible flowers" class="hero-photo" fetchpriority="high">
          </div>
        </div>
      </section>
      <section class="highlights" aria-label="Why ${brand}">
        <div class="page-inner">
          <ul class="highlight-list">
            <li><span class="highlight-value">15 years</span><span class="highlight-label">as a chef, with an established background in catering</span></li>
            <li><span class="highlight-value">100%</span><span class="highlight-label">Indigenous owned and run in Bundaberg</span></li>
            <li><span class="highlight-value">Ready to go</span><span class="highlight-label">prepared and packaged for pick-up or delivery</span></li>
          </ul>
        </div>
      </section>
      <section id="menu-preview" class="menu menu-preview" data-menu-carousel aria-labelledby="menu-preview-title">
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
${renderMenuPreviewCards(menuCategories)}
            </div>
          </div>
          <div class="menu-preview-actions">
            <a href="menu.html" class="full-menu-link">View full menu <span aria-hidden="true">→</span></a>
            <a href="quote.html" class="button button-secondary">Get a quote</a>
          </div>
        </div>
      </section>
      <section id="about" class="story" aria-labelledby="about-title">
        <div class="page-inner story-inner">
          <div class="story-photos" aria-hidden="true">
            <img class="story-photo-main" src="assets/images/antipasto-platter.jpg" alt="" loading="lazy" decoding="async">
            <img class="story-photo-small" src="assets/images/finger-sandwiches.jpg" alt="" loading="lazy" decoding="async">
          </div>
          <div class="story-copy">
            <p class="eyebrow">Meet Hilary</p>
            <h2 id="about-title" class="section-title">Good food is about more than what’s on the plate</h2>
            <p>${ownerName} is a proud Taribelang Bunda and Djakunda woman with 15 years of experience as a chef. She started ${brand} to bring people together, make them feel welcome and be part of special moments.</p>
            <p class="diet-note"><span><strong>Gluten free and vegan available.</strong> Just let us know when you ask for a quote.</span></p>
            <div class="story-actions">
              <a class="button" href="about.html">About ${brand}</a>
              <a class="full-menu-link" href="quote.html">Get a quote <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>
    </main>`;
}
