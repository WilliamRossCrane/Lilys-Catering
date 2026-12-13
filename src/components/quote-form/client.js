const mountedForms = new WeakSet();

/**
 * Submit to Formspree, preserving drafts across page switches and failed requests.
 * @param {HTMLFormElement} form Visible quote form; dish preselection runs on every visit.
 */
export function mountQuoteForm(form) {
  const selection = form.querySelector('[name="dish"]');
  const dish = new URLSearchParams(location.search).get('dish');
  const option = [...selection.options].find((option) => option.value === dish);
  const summary = form.querySelector('[data-selected-dish]');
  const fieldset = form.querySelector('fieldset');
  if (option && dish && !fieldset.disabled) {
    selection.value = dish;
    summary.textContent = `Your menu choice: ${option.textContent}`;
    summary.hidden = false;
  }

  // Repeated router visits must not attach duplicate submission handlers.
  if (mountedForms.has(form)) return;
  mountedForms.add(form);
  selection.addEventListener('change', () => {
    summary.hidden = true;
  });
  const status = form.querySelector('[role="status"]');
  const button = form.querySelector('[type="submit"]');
  const label = button.textContent;
  let pending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    // Disabled controls are omitted from FormData, so capture values before locking the form.
    const data = new FormData(form);
    data.set('food_preference', selection.selectedOptions[0].textContent);
    pending = true;
    fieldset.disabled = true;
    form.setAttribute('aria-busy', 'true');
    button.textContent = 'Sending…';
    status.textContent = 'Sending your quote request…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Submission rejected');
      form.reset();
      summary.hidden = true;
      status.textContent =
        'Thank you — your quote request has been sent. This isn’t a confirmed booking.';
    } catch (error) {
      status.textContent =
        error.name === 'AbortError'
          ? 'We couldn’t confirm whether your request was received. Your details are still here. Please check your connection before trying again.'
          : 'Your request couldn’t be sent. Your details are still here — please try again.';
    } finally {
      clearTimeout(timeout);
      pending = false;
      fieldset.disabled = false;
      form.removeAttribute('aria-busy');
      button.textContent = label;
      // Do not move focus away from another page if the visitor navigated while sending.
      if (!form.closest('main').hidden) status.focus();
    }
  });
}
