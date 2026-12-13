import { escapeHtml } from '../../html.js';

/**
 * Render the native POST form; client.js progressively enhances submission.
 * @param {{quoteEndpoint: string, menuCategories: typeof import('../../data/menu.js').menuCategories}} options
 * @returns {string}
 */
export function renderQuoteForm({ quoteEndpoint, menuCategories }) {
  return `        <form class="quote-form" action="${escapeHtml(quoteEndpoint)}" method="post" aria-labelledby="quote-form-title" aria-describedby="quote-status">
          <h2 id="quote-form-title" class="card-title">Your event details</h2>
          <p id="quote-status" class="quote-status" role="status" aria-live="polite" tabindex="-1">Send your event details to request a quote. This isn’t a confirmed booking.</p>
          <input type="hidden" name="_subject" value="Lily’s Catering — quote enquiry">
          <p data-selected-dish hidden></p>
          <fieldset>
            <div class="quote-fields">
              <label for="quote-name">Name
                <input id="quote-name" name="name" autocomplete="name" required>
              </label>
              <label for="quote-email">Email
                <input id="quote-email" name="email" type="email" autocomplete="email" required>
              </label>
              <label for="quote-date">Event date
                <input id="quote-date" name="event_date" type="date" required>
              </label>
              <label for="quote-guests">Guest count
                <input id="quote-guests" name="guest_count" type="number" inputmode="numeric" min="1" step="1" required>
              </label>
              <label class="quote-needs" for="quote-dish">Food preference (optional)
                <select id="quote-dish" name="dish">
                  <option value="">Not sure yet — help me choose</option>
${menuCategories
  .flatMap((category) => category.dishes)
  .map(
    (dish) =>
      `                  <option value="${escapeHtml(dish.id)}">${escapeHtml(dish.name)}</option>`,
  )
  .join('\n')}
                </select>
              </label>
              <label class="quote-needs" for="quote-needs">Extra details (optional)
                <textarea id="quote-needs" name="catering_needs" rows="3" placeholder="Other dishes, pick-up or delivery, and any dietary needs"></textarea>
              </label>
            </div>
            <button type="submit" class="button">Request a catering quote</button>
          </fieldset>
        </form>`;
}
