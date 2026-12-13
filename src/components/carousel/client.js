const mountedCarousels = new WeakSet();

/**
 * Mount once: revisiting Home must not duplicate cards, listeners or observers.
 * @param {HTMLElement} carousel Visible carousel root.
 */
export function mountCarousel(carousel) {
  if (mountedCarousels.has(carousel)) return;
  mountedCarousels.add(carousel);
  const viewport = carousel.querySelector('.menu-viewport');
  const track = viewport.querySelector('.menu-track');
  const cards = Array.from(track.children);
  if (cards.length < 2) return;

  const controls = carousel.querySelector('.carousel-controls');
  const rotationButton = controls.querySelector('.rotation-button');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Three copies cover the widest CSS layout while the track wraps. Hide them from
  // assistive technology and keyboard navigation to avoid announcing duplicate dishes.
  const repeatedCards = cards.slice(0, 3).map((card) => {
    const repeat = card.cloneNode(true);
    const originalLink = card.querySelector('.menu-item');
    const link = repeat.querySelector('.menu-item');
    repeat.setAttribute('aria-hidden', 'true');
    repeat.removeAttribute('id');
    link.removeAttribute('href');
    link.removeAttribute('aria-describedby');
    repeat.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
    repeat.addEventListener('click', () => originalLink.click());
    return repeat;
  });
  track.append(...repeatedCards);

  let cardSpacing = 0;
  let loopDistance = 0;
  let lastSlideIndex = 0;
  let position = 0;
  let previousTime = 0;
  let frame = 0;
  let inView = false;
  let mouseOver = false;
  let paused = false;
  const welcome = document.querySelector('[data-welcome-dialog]');

  function rotate(time) {
    const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
    previousTime = time;
    // Keep a fractional position: reading rounded scrollLeft each frame causes uneven motion.
    position = (position + elapsed * 0.034) % loopDistance;
    viewport.scrollLeft = position;
    frame = requestAnimationFrame(rotate);
  }

  function updatePlayback() {
    const canPlay =
      inView &&
      loopDistance > 0 &&
      !paused &&
      !mouseOver &&
      !document.hidden &&
      !welcome?.open &&
      !viewport.matches(':focus-within');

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
    const visible = Number(getComputedStyle(viewport).getPropertyValue('--visible-cards'));
    const scrollable = cards.length > visible;
    const looping = scrollable && !reducedMotion.matches;

    controls.hidden = !scrollable;
    rotationButton.hidden = !looping;
    repeatedCards.forEach((card) => {
      card.hidden = !looping;
    });
    viewport.classList.toggle('is-looping', looping);

    const first = cards[0].getBoundingClientRect().left;
    cardSpacing = cards[1].getBoundingClientRect().left - first;
    loopDistance = looping ? repeatedCards[0].getBoundingClientRect().left - first : 0;
    lastSlideIndex = looping ? cards.length - 1 : Math.max(0, cards.length - visible);
    if (frame) position = viewport.scrollLeft;
    updatePlayback();
  }

  function goTo(index, behavior = 'instant') {
    viewport.scrollTo({ left: index * cardSpacing, behavior });
  }

  function step(direction) {
    if (!lastSlideIndex) return;

    setPaused(true);
    const current = Math.round(viewport.scrollLeft / cardSpacing);
    const count = lastSlideIndex + 1;
    const next = (current + direction + count) % count;
    const wraps = current + direction !== next;
    goTo(next, reducedMotion.matches || wraps ? 'instant' : 'smooth');
  }

  rotationButton.addEventListener('click', () => setPaused(!paused));
  controls.querySelector('[data-step="previous"]').addEventListener('click', () => step(-1));
  controls.querySelector('[data-step="next"]').addEventListener('click', () => step(1));

  viewport.addEventListener('keydown', (event) => {
    if (event.target !== viewport || !lastSlideIndex) return;
    const current = Math.min(lastSlideIndex, Math.round(viewport.scrollLeft / cardSpacing));
    let index;
    switch (event.key) {
      case 'ArrowLeft':
        index = Math.max(0, current - 1);
        break;
      case 'ArrowRight':
        index = Math.min(lastSlideIndex, current + 1);
        break;
      case 'Home':
        index = 0;
        break;
      case 'End':
        index = lastSlideIndex;
        break;
      default:
        return;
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
    if (event.pointerType === 'touch' && loopDistance > 0) setPaused(true);
  });
  viewport.addEventListener('focusin', updatePlayback);
  viewport.addEventListener('focusout', () => queueMicrotask(updatePlayback));
  document.addEventListener('visibilitychange', updatePlayback);
  welcome?.addEventListener('close', updatePlayback);
  reducedMotion.addEventListener('change', measureTrack);

  measureTrack();
  new ResizeObserver(measureTrack).observe(viewport);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updatePlayback();
  }).observe(viewport);
}
