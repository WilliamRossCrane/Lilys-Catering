import { renderPageBanner } from '../components/page-sections.js';
import { escapeHtml } from '../html.js';
import about from '../data/about.json' with { type: 'json' };

export function renderAbout({ site, renderImage }) {
  const banner = renderPageBanner({
    id: 'about-page-title',
    eyebrow: '100% Indigenous owned',
    title: `About ${site.name}`,
    lead: about.lead,
  });
  const brand = escapeHtml(site.name);

  return `    <main aria-labelledby="about-page-title">
${banner}
      <div class="page-inner about-grid">
        <div class="about-copy">
          <p class="about-greeting">${escapeHtml(about.greeting)}</p>
${about.paragraphs.map((paragraph) => `          <p>${escapeHtml(paragraph)}</p>`).join('\n')}
          <a href="quote.html" class="button">Get a catering quote</a>
        </div>
        <aside class="about-aside" aria-label="${brand} at a glance">
          ${renderImage({
            class: 'about-photo',
            loading: 'eager',
            fetchpriority: 'high',
            ...about.photo,
            sizes:
              '(max-width: 620px) 90vw, (max-width: 820px) 44vw, (max-width: 1257px) 35vw, 440px',
          })}
          <div class="fact-card">
            <h2>At a glance</h2>
            <ul class="fact-list" role="list">
              <li><strong>15</strong><span>years of experience as a chef</span></li>
              <li><strong>100%</strong><span>Indigenous owned and run</span></li>
              <li><strong>Ready</strong><span>prepared, packaged and ready for pick-up or delivery</span></li>
            </ul>
          </div>
        </aside>
      </div>
      <section class="occasions" aria-labelledby="occasions-title">
        <div class="page-inner occasions-inner">
          <p class="eyebrow">Every kind of event</p>
          <h2 id="occasions-title" class="section-title">Catering for all types of occasions</h2>
          <ul class="occasion-grid" role="list">
            <li><h3>Corporate functions</h3><p>Workplace lunches, meetings and morning teas.</p></li>
            <li><h3>Private celebrations</h3><p>Birthdays and special moments, with food that looks as good as it tastes.</p></li>
            <li><h3>Family gatherings</h3><p>Platters and treats to share around the table.</p></li>
          </ul>
        </div>
      </section>
    </main>`;
}
