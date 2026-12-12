/** Carry a recognised menu ID into the preview; never display arbitrary URL text. */
export function mountQuoteForm(form) {
  const selection = form.querySelector('[name="dish"]');
  const dish = new URLSearchParams(location.search).get('dish');
  const option = [...selection.options].find((option) => option.value === dish);
  if (!option || !dish) return;
  selection.value = dish;
  const summary = form.querySelector('[data-selected-dish]');
  summary.textContent = `Your menu choice: ${option.textContent}`;
  summary.hidden = false;
}
