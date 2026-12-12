import { mountCarousel } from '../components/carousel/client.js';
import { mountWelcome } from '../components/welcome/client.js';
import { mountPageTransition } from '../components/page-transition/client.js';
import { mountQuoteForm } from '../components/quote-form/client.js';
import { mountMobileQuoteBar } from '../components/mobile-quote-bar/client.js';
import { mountOwnershipBadges } from '../components/ownership-badge/client.js';

document.querySelectorAll('.quote-form').forEach(mountQuoteForm);
document.querySelectorAll('.mobile-quote-bar').forEach(mountMobileQuoteBar);

const welcome = document.querySelector('[data-welcome-dialog]');
if (welcome) mountWelcome(welcome);

mountOwnershipBadges(document.querySelectorAll('.welcome-badge, .footer-badge'));

document.querySelectorAll('[data-menu-carousel]').forEach(mountCarousel);

mountPageTransition();
