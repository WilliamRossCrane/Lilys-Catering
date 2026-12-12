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
 * @property {function(Object): string} render Receives site data, menu data and renderImage.
 */

/** @type {PageDefinition[]} Order here also determines navigation order. */
export const pages = [
  {
    path: 'index.html',
    bodyClass: 'home-page',
    navLabel: 'Home',
    title: `${site.name} | Bundaberg`,
    render: renderHome,
  },
  {
    path: 'menu.html',
    bodyClass: 'menu-page',
    navLabel: 'Menu',
    title: `Menu | ${site.name}`,
    render: renderMenu,
  },
  {
    path: 'about.html',
    bodyClass: 'about-page',
    navLabel: 'About',
    title: `About ${site.name} | Bundaberg`,
    render: renderAbout,
  },
  {
    path: 'quote.html',
    bodyClass: 'quote-page',
    navLabel: 'Get a catering quote',
    title: `Get a catering quote | ${site.name}`,
    render: renderQuote,
  },
];
