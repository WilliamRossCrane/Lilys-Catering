import { mountCarousel } from '../components/carousel/client.js';
import { mountWelcome } from '../components/welcome/client.js';
import { mountPageTransition } from '../components/page-transition/client.js';

mountPageTransition();

const welcome = document.querySelector('[data-welcome-dialog]');
if (welcome) mountWelcome(welcome);

document.querySelectorAll('[data-menu-carousel]').forEach(mountCarousel);
