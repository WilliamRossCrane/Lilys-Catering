import { site } from '../data/site.js';
import { renderAbout } from './about.js';
import { renderHome } from './home.js';
import { renderMenu } from './menu.js';
import { renderQuote } from './quote.js';

/**
 * @typedef {Object} PageDefinition
 * @property {string} path Published filename, also used for navigation links.
 * @property {string} bodyClass Page-specific styling hook.
 * @property {string} navLabel Label shared by header and footer navigation.
 * @property {string} title Browser document title.
 * @property {string} description Search description, separate from visible page copy.
 * @property {function(Object): string} render Receives site data, menu data and renderImage.
 */

/** @type {PageDefinition[]} Order here also determines navigation order. */
export const pages = [
  {
    path: 'index.html',
    bodyClass: 'home-page',
    navLabel: 'Home',
    title: `${site.name} | Bundaberg`,
    description:
      'Lily’s Catering provides Indigenous-owned catering in Bundaberg, with platters, sandwiches and scones for workplaces, celebrations and family events.',
    render: renderHome,
  },
  {
    path: 'menu.html',
    bodyClass: 'menu-page',
    navLabel: 'Menu',
    title: `Menu | ${site.name}`,
    description:
      'Explore Lily’s Catering menu: gourmet sandwiches, antipasto, fruit and sweet platters, and fresh scones for events in Bundaberg.',
    render: renderMenu,
  },
  {
    path: 'about.html',
    bodyClass: 'about-page',
    navLabel: 'About',
    title: `About ${site.name} | Bundaberg`,
    description:
      'Meet Hilary Wuruki, the chef behind Lily’s Catering, a 100% Indigenous-owned catering business in Bundaberg with 15 years of chef experience.',
    render: renderAbout,
  },
  {
    path: 'quote.html',
    bodyClass: 'quote-page',
    navLabel: 'Get a quote',
    title: `Get a catering quote | ${site.name}`,
    description:
      'Request a quote from Lily’s Catering for your Bundaberg event. Share your event date, guest numbers, menu preferences and dietary requirements.',
    render: renderQuote,
  },
];
