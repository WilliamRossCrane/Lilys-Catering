import { renderPageBanner, renderSteps } from '../components/page-sections.js';
import { renderMenuSections } from '../components/menu-cards.js';

const steps = [
  { title: 'Your event', description: 'What’s the occasion, and when is it?' },
  { title: 'Your guests', description: 'Roughly how many people are coming?' },
  {
    title: 'Your menu',
    description:
      'Which dishes caught your eye, and are there any dietary requirements we should know about?',
  },
];

const quoteInvitation = `            <li class="dish dish-ask">
              <div class="dish-body">
                <h3 class="dish-title">Something else in mind?</h3>
                <p>Tell us about your event and what you’d like on the table, and we’ll put a quote together.</p>
                <a href="quote.html" class="button button-light">Get a catering quote</a>
              </div>
            </li>`;

export function renderMenu({ menuCategories, renderImage }) {
  const banner = renderPageBanner({
    id: 'menu-title',
    eyebrow: 'Catering · Bundaberg',
    title: 'Our menu',
    lead: 'Catering for workplace lunches, family gatherings and community events in Bundaberg.',
  });

  return `    <main id="menu" aria-labelledby="menu-title">
${banner}
      <div class="page-inner menu-body">
${renderMenuSections(menuCategories, quoteInvitation, renderImage)}
      </div>
      <section class="process" aria-labelledby="menu-process-title">
        <div class="page-inner process-inner">
          <h2 id="menu-process-title" class="section-title">Planning your event?</h2>
${renderSteps(steps)}
          <div class="process-actions"><a href="quote.html" class="button">Get a catering quote</a></div>
        </div>
      </section>
    </main>`;
}
