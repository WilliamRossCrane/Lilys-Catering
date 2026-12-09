import { renderPageBanner } from '../components/content.js';
import { escapeHtml } from '../html.js';

export function renderAbout({ site }) {
  const banner = renderPageBanner({
    id: 'about-page-title',
    eyebrow: '100% Indigenous owned',
    title: `About ${site.name}`,
    lead: 'Quality food, beautiful presentation and friendly service, right here in Bundaberg.',
  });
  const brand = escapeHtml(site.name);

  return `    <main aria-labelledby="about-page-title">
${banner}
      <div class="page-inner about-grid">
        <div class="about-copy">
          <p class="about-greeting">My name is Hilary Little, and I am a proud Taribelang Bunda and Djakunda woman.</p>
          <p>My passion for food has been a big part of my journey. I take great pride in my work and in being able to share my knowledge, skills and experience with others.</p>
          <p>With 15 years of experience as a chef and an established background in catering, I bring knowledge, skill and a genuine passion for creating quality food. I believe good food is about more than just what’s on the plate. It’s about bringing people together, making people feel welcome and being part of special moments and occasions.</p>
          <p>As a 100% Indigenous-owned catering business, I provide catering for all types of events and occasions, from corporate functions to private celebrations and family gatherings. My focus is on quality food, presentation and friendly service.</p>
          <p>With food prepared, packaged and ready for pick-up or delivery, I make catering convenient without compromising on quality.</p>
        </div>
        <aside class="about-aside" aria-label="${brand} at a glance">
          <img class="about-photo" src="assets/images/gourmet-sandwiches.jpg" alt="Gourmet focaccia sandwiches cut in halves, filled with ham, chicken, salami, cheese, tomato and salad leaves">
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
      <section class="cta-band" aria-labelledby="cta-title">
        <div class="page-inner cta-inner">
          <div>
            <h2 id="cta-title" class="section-title">Ready to plan your event?</h2>
            <p>Tell us when you’re getting together and what you’d like on the table.</p>
          </div>
          <div class="cta-actions">
            <a href="quote.html" class="button button-light">Get a quote</a>
            <a href="menu.html" class="button button-outline-light">See the menu</a>
          </div>
        </div>
      </section>
    </main>`;
}
