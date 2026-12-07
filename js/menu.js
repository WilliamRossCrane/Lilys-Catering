const menu = document.querySelector('[data-menu-carousel]');
const viewport = menu.querySelector('.menu-viewport');
const track = viewport.querySelector('.menu-track');
const cards = Array.from(track.children);
const controls = menu.querySelector('.carousel-controls');
const rotationButton = controls.querySelector('.rotation-button');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const photoDialog = document.querySelector('.menu-photo-dialog');
const photoTitle = photoDialog?.querySelector('#photo-title');
const photoContent = photoDialog?.querySelector('.menu-photo-content');

function openPhoto(event, link) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  photoTitle.textContent = link.textContent;

  if (link.dataset.photoAlt) {
    const image = new Image();
    image.alt = link.dataset.photoAlt;
    image.src = link.href;
    photoContent.replaceChildren(image);
  } else {
    const placeholder = document.createElement('p');
    placeholder.className = 'photo-placeholder';
    placeholder.textContent = document.querySelector(link.hash).textContent;
    photoContent.replaceChildren(placeholder);
  }

  photoDialog.showModal();
  updatePlayback();
}

// Repeat enough cards to fill the widest viewport as the track wraps.
const repeatedCards = cards.slice(0, 3).map((card) => {
  const repeat = card.cloneNode(true);
  const originalLink = card.querySelector('.menu-item');
  const link = repeat.querySelector('.menu-item');
  repeat.setAttribute('aria-hidden', 'true');
  repeat.removeAttribute('id');
  link.removeAttribute('href');
  link.removeAttribute('aria-describedby');
  repeat.querySelector('[id]')?.removeAttribute('id');
  repeat.addEventListener('click', (event) => {
    if (photoDialog) openPhoto(event, originalLink);
    else originalLink.click();
  });
  return repeat;
});
track.append(...repeatedCards);

let cardSpacing = 0;
let loopDistance = 0;
let position = 0;
let previousTime = 0;
let frame = 0;
let inView = false;
let mouseOver = false;
let paused = false;

function rotate(time) {
  const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
  previousTime = time;
  // Retain fractions of a pixel between frames.
  position = (position + elapsed * 0.034) % loopDistance;
  viewport.scrollLeft = position;
  frame = requestAnimationFrame(rotate);
}

function updatePlayback() {
  const canPlay = inView && loopDistance > 0 && !paused && !mouseOver &&
    !document.hidden && !photoDialog?.open && !viewport.matches(':focus-within');

  if (canPlay && !frame) {
    position = viewport.scrollLeft;
    previousTime = 0;
    frame = requestAnimationFrame(rotate);
  } else if (!canPlay && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

function setPaused(value) {
  paused = value;
  rotationButton.textContent = paused ? 'Resume rotation' : 'Pause rotation';
  updatePlayback();
}

function measureTrack() {
  const first = cards[0].getBoundingClientRect().left;
  cardSpacing = cards[1].getBoundingClientRect().left - first;
  loopDistance = reducedMotion.matches ? 0 : repeatedCards[0].getBoundingClientRect().left - first;
  if (frame) position = viewport.scrollLeft;
  updatePlayback();
}

function applyMotionPreference() {
  repeatedCards.forEach((card) => { card.hidden = reducedMotion.matches; });
  viewport.classList.toggle('is-looping', !reducedMotion.matches);
  rotationButton.hidden = reducedMotion.matches;
  measureTrack();
}

function lastIndex() {
  const visible = Number(getComputedStyle(viewport).getPropertyValue('--visible-cards'));
  return cards.length - (reducedMotion.matches ? visible : 1);
}

function goTo(index, behavior = 'instant') {
  viewport.scrollTo({ left: index * cardSpacing, behavior });
}

function step(direction) {
  setPaused(true);
  const current = Math.round(viewport.scrollLeft / cardSpacing);
  const count = lastIndex() + 1;
  const next = (current + direction + count) % count;
  const wraps = current + direction !== next;
  goTo(next, reducedMotion.matches || wraps ? 'instant' : 'smooth');
}

rotationButton.addEventListener('click', () => setPaused(!paused));
controls.querySelector('[data-step="previous"]').addEventListener('click', () => step(-1));
controls.querySelector('[data-step="next"]').addEventListener('click', () => step(1));

viewport.addEventListener('keydown', (event) => {
  if (event.target !== viewport) return;
  const last = lastIndex();
  const current = Math.min(last, Math.round(viewport.scrollLeft / cardSpacing));
  let index;
  switch (event.key) {
    case 'ArrowLeft': index = Math.max(0, current - 1); break;
    case 'ArrowRight': index = Math.min(last, current + 1); break;
    case 'Home': index = 0; break;
    case 'End': index = last; break;
    default: return;
  }
  event.preventDefault();
  goTo(index);
});

viewport.addEventListener('pointerenter', (event) => {
  if (event.pointerType !== 'mouse') return;
  mouseOver = true;
  updatePlayback();
});
viewport.addEventListener('pointerleave', (event) => {
  if (event.pointerType !== 'mouse') return;
  mouseOver = false;
  updatePlayback();
});
viewport.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch' && !reducedMotion.matches) setPaused(true);
});
viewport.addEventListener('focusin', updatePlayback);
viewport.addEventListener('focusout', () => queueMicrotask(updatePlayback));
document.addEventListener('visibilitychange', updatePlayback);
reducedMotion.addEventListener('change', applyMotionPreference);

function showLinkedDish() {
  const index = cards.findIndex((card) => card.id && '#' + card.id === location.hash);
  if (index === -1) return;
  setPaused(true);
  goTo(Math.min(index, lastIndex()));
}

controls.hidden = false;
applyMotionPreference();
if (photoDialog) {
  cards.forEach((card) => {
    const link = card.querySelector('.menu-item');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => openPhoto(event, link));
  });
  photoDialog.querySelector('.photo-close').addEventListener('click', () => photoDialog.close());
  photoDialog.addEventListener('close', updatePlayback);
  window.addEventListener('hashchange', showLinkedDish);
  showLinkedDish();
}
new ResizeObserver(measureTrack).observe(viewport);
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  updatePlayback();
}).observe(viewport);
