const menu = document.querySelector('#menu');
const viewport = menu.querySelector('.menu-viewport');
const cards = Array.from(menu.querySelectorAll('.menu-card'));
const controls = menu.querySelector('.carousel-controls');
const dots = controls.querySelector('.menu-dots');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function visibleCount() {
  return Number(getComputedStyle(viewport).getPropertyValue('--visible-cards'));
}

function cardSpacing() {
  return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
}

function currentIndex() {
  return Math.min(dots.childElementCount - 1, Math.round(viewport.scrollLeft / cardSpacing()));
}

function goTo(index, behavior = reducedMotion.matches ? 'instant' : 'smooth') {
  viewport.scrollTo({
    left: index * cardSpacing(),
    behavior
  });
}

function step(direction) {
  const count = dots.childElementCount;
  if (count > 1) goTo((currentIndex() + direction + count) % count);
}

function updateIndicator() {
  const active = currentIndex();
  Array.from(dots.children).forEach((dot, index) => {
    dot.setAttribute('aria-current', String(index === active));
  });
}

function updateControls() {
  const count = Math.max(0, cards.length - visibleCount() + 1);
  controls.hidden = count < 2;
  if (count !== dots.childElementCount) {
    dots.replaceChildren();
    for (let index = 0; index < count; index++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-controls', viewport.id);
      const title = cards[index].querySelector('h3').textContent;
      dot.setAttribute('aria-label', 'Show menu items starting with ' + title);
      dot.addEventListener('click', () => goTo(index));
      dots.append(dot);
    }
  }
  updateIndicator();
}

controls.querySelector('[data-step="previous"]').addEventListener('click', () => step(-1));
controls.querySelector('[data-step="next"]').addEventListener('click', () => step(1));
viewport.addEventListener('keydown', (event) => {
  const lastIndex = dots.childElementCount - 1;
  let index = currentIndex();
  switch (event.key) {
    case 'ArrowLeft': index = Math.max(0, index - 1); break;
    case 'ArrowRight': index = Math.min(lastIndex, index + 1); break;
    case 'Home': index = 0; break;
    case 'End': index = lastIndex; break;
    default: return;
  }
  event.preventDefault();
  goTo(index, 'instant');
});
viewport.addEventListener('scroll', updateIndicator, { passive: true });
updateControls();
new ResizeObserver(updateControls).observe(viewport);
