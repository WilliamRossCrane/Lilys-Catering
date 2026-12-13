import { mountCarousel } from '../components/carousel/client.js';
import { mountWelcome } from '../components/welcome/client.js';
import { mountPageNavigation } from '../components/page-navigation/client.js';
import { mountQuoteForm } from '../components/quote-form/client.js';
import { mountMobileQuoteBar } from '../components/mobile-quote-bar/client.js';
import { mountOwnershipBadges } from '../components/ownership-badge/client.js';
import { mountSiteHeader } from '../components/site-header/client.js';

mountSiteHeader(document.querySelector('.site-header'));

document.querySelectorAll('.mobile-quote-bar').forEach(mountMobileQuoteBar);

const welcome = document.querySelector('[data-welcome-dialog]');
if (welcome) mountWelcome(welcome);

mountOwnershipBadges(document.querySelectorAll('.welcome-badge, .footer-badge'));

const mountedCarousels = new WeakSet();
mountPageNavigation((page) => {
  page.querySelectorAll('.quote-form').forEach(mountQuoteForm);
  page.querySelectorAll('[data-menu-carousel]').forEach((carousel) => {
    if (mountedCarousels.has(carousel)) return;
    mountCarousel(carousel);
    mountedCarousels.add(carousel);
  });
});
