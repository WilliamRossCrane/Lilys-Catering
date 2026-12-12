/** Show the menu shortcut only while the header and footer quote links are out of view. */
export function mountMobileQuoteBar(bar) {
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer');
  const visible = new Map([
    [header, true],
    [footer, false],
  ]);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting));
    bar.hidden = [...visible.values()].some(Boolean);
  });
  observer.observe(header);
  observer.observe(footer);
}
