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
  let interacting = false;
  let touching = false;
  let resumeTimer;
  const welcome = document.querySelector('[data-welcome-dialog]');

  function paintPosition() {
    track.style.transform = `translate3d(${-position}px, 0, 0)`;
  }

  function stopRotation() {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    track.style.transform = '';
    track.style.willChange = '';
    // Return to native scrolling for touch, arrow controls and keyboard navigation.
    viewport.scrollLeft = position;
  }

  function rotate(time) {
    const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
    previousTime = time;
    // Transforms retain subpixel movement; scrollLeft can round each frame into visible steps.
    position = (position + elapsed * 0.034) % loopDistance;
    paintPosition();
    frame = requestAnimationFrame(rotate);
  }

  function updatePlayback() {
    const canPlay =
      inView &&
      loopDistance > 0 &&
      !paused &&
      !interacting &&
      !mouseOver &&
      !document.hidden &&
      !welcome?.open &&
      !viewport.matches(':focus-visible') &&
      !viewport.querySelector(':focus-visible');

    if (canPlay && !frame) {
      position = viewport.scrollLeft % loopDistance;
      viewport.scrollTo({ left: 0, behavior: 'instant' });
      track.style.willChange = 'transform';
      paintPosition();
      previousTime = 0;
      frame = requestAnimationFrame(rotate);
    } else if (!canPlay && frame) {
      stopRotation();
    }
  }

  function setPaused(value) {
    paused = value;
    rotationButton.textContent = paused ? 'Resume rotation' : 'Pause rotation';
    updatePlayback();
  }

  // Swipes and arrow clicks pause only while the user is moving through the cards.
  // Keep this separate from the explicit Pause button, which must stay paused.
  function pauseForInteraction() {
    interacting = true;
    clearTimeout(resumeTimer);
    updatePlayback();
    resumeTimer = setTimeout(() => {
      if (touching) return;
      interacting = false;
      updatePlayback();
    }, 900);
  }

  function measureTrack() {
    stopRotation();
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
    updatePlayback();
  }

  function goTo(index, behavior = 'instant') {
    viewport.scrollTo({ left: index * cardSpacing, behavior });
  }

  function step(direction) {
    if (!lastSlideIndex) return;

    pauseForInteraction();
    let current = Math.round(viewport.scrollLeft / cardSpacing);
    if (loopDistance && current >= cards.length) {
      current %= cards.length;
      goTo(current);
    }
    if (loopDistance && current === 0 && direction < 0) {
      // The repeated first card looks identical, so shift there before moving backwards.
      goTo(cards.length);
      requestAnimationFrame(() => goTo(cards.length - 1, 'smooth'));
      return;
    }
    if (loopDistance && current === cards.length - 1 && direction > 0) {
      goTo(cards.length, 'smooth');
      return;
    }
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
    if (event.pointerType !== 'mouse') touching = true;
    pauseForInteraction();
  });
  function endTouch() {
    if (!touching) return;
    touching = false;
    pauseForInteraction();
  }
  window.addEventListener('pointerup', endTouch);
  window.addEventListener('pointercancel', endTouch);
  viewport.addEventListener('scroll', () => {
    if (interacting) pauseForInteraction();
  });
  viewport.addEventListener(
    'wheel',
    (event) => {
      if (event.deltaX || event.shiftKey) pauseForInteraction();
    },
    { passive: true },
  );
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
