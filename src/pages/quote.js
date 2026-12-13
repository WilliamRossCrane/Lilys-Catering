import { renderPageBanner, renderSteps } from '../components/page-sections.js';
import { renderQuoteForm } from '../components/quote-form/render.js';

const steps = [
  { title: 'Your event', description: 'The occasion and the date.' },
  { title: 'Your guests', description: 'Roughly how many people are coming.' },
  {
    title: 'Your menu',
    description:
      'The dishes you like, pick-up or delivery, and any dietary needs such as gluten free or vegan.',
  },
];

export function renderQuote({ site, menuCategories }) {
  const banner = renderPageBanner({
    id: 'quote-title',
    eyebrow: 'Catering quotes',
    title: 'Get a catering quote',
    lead: 'Tell us when you’re getting together, how many people are coming and what you’d like on the table.',
  });

  return `    <main class="quote-main" aria-labelledby="quote-title">
${banner}
      <div class="page-inner quote-grid">
        <div class="quote-aside">
          <h2>What to tell us</h2>
${renderSteps(steps)}
          <a href="menu.html" class="full-menu-link">View the menu <span aria-hidden="true">→</span></a>
        </div>
${renderQuoteForm({ quoteEndpoint: site.quoteEndpoint, menuCategories })}
      </div>
    </main>`;
}
