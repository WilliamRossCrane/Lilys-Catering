import { renderCarousel } from '../components/carousel/render.js';
import { escapeHtml } from '../html.js';

export function renderHome({ site, menuCategories, renderImage }) {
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
              <a href="quote.html" class="button button-light">Get a catering quote</a>
              <a href="menu.html" class="button button-outline-light">View the menu</a>
            </div>
          </div>
          <div class="hero-media">
            ${renderImage({
              src: 'assets/images/antipasto-box.jpg',
              alt: 'An antipasto platter in a box with sliced cheese, cubed cheese, cured meats, green grapes, strawberries, carrot sticks, cucumber, dips and edible flowers',
              class: 'hero-photo',
              fetchpriority: 'high',
              sizes:
                '(max-width: 380px) 90vw, (max-width: 720px) 342px, (max-width: 1123px) 38vw, 427px',
            })}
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
${renderCarousel({ menuCategories, renderImage })}
      <section id="about" class="story" aria-labelledby="about-title">
        <div class="page-inner story-inner">
          <div class="story-photos" aria-hidden="true">
            ${renderImage({
              class: 'story-photo-main',
              src: 'assets/images/antipasto-platter.jpg',
              alt: '',
              loading: 'eager',
              decoding: 'async',
              sizes:
                '(max-width: 579px) 79vw, (max-width: 820px) 458px, (max-width: 1194px) 36vw, 430px',
            })}
            ${renderImage({
              class: 'story-photo-small',
              src: 'assets/images/finger-sandwiches.jpg',
              alt: '',
              loading: 'eager',
              decoding: 'async',
              sizes:
                '(max-width: 572px) 40vw, (max-width: 820px) 229px, (max-width: 1194px) 18vw, 215px',
            })}
          </div>
          <div class="story-copy">
            <p class="eyebrow">Meet Hilary</p>
            <h2 id="about-title" class="section-title">Good food is about more than what’s on the plate</h2>
            <p>${ownerName} is a proud Taribelang Bunda and Djakunda woman with 15 years of experience as a chef. She started ${brand} to bring people together, make them feel welcome and be part of special moments.</p>
            <p class="diet-note"><span><strong>Gluten free and vegan available.</strong> Just let us know when you ask for a quote.</span></p>
            <div class="story-actions">
              <a class="button" href="about.html">About ${brand}</a>
              <a class="full-menu-link" href="quote.html">Get a catering quote <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>
    </main>`;
}
