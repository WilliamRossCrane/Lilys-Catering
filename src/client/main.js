import { mountCarousel } from './carousel.js';
import { mountWelcome } from './welcome.js';

const welcome = document.querySelector('[data-welcome-dialog]');
if (welcome) mountWelcome(welcome);

document.querySelectorAll('[data-menu-carousel]').forEach(mountCarousel);
