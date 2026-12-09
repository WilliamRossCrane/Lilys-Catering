# Lily’s Catering

A static catering website for Bundaberg, Queensland with Home, Menu, About and Get a quote pages.

## Preview and deploy

Open `index.html` in a browser. The generated site works directly from disk. Publish the four HTML files with `css/`, `js/` and `assets/` at the root of the static host. Mulish is bundled with its licence (`assets/fonts/OFL.txt`). Playfair Display loads from Google Fonts when available, with Georgia as the fallback.

## Development

Use Node.js and npm to edit and regenerate the site.

```sh
npm ci
npm run build
npm run check
```

Edit the source modules, run `npm run build` and commit the generated HTML, CSS and JavaScript with the source changes. `npm run check` reports any generated files that are out of date. esbuild is a development dependency. The published site uses static HTML, CSS and vanilla JavaScript.

## Folder structure

```text
.
├── index.html, menu.html, about.html, quote.html  (generated)
├── css/site.css                                  (generated)
├── js/site.js                                     (generated)
├── assets/                                        (images and fonts)
├── scripts/
│   └── build-site.js
└── src/
    ├── client/                                    (browser behaviour)
    ├── components/                                (reusable markup)
    ├── data/                                      (site and menu data)
    ├── pages/                                     (Home, Menu, About and Quote)
    ├── styles/
    │   ├── pages/                                 (page styles and breakpoints)
    │   ├── base.css
    │   ├── buttons.css
    │   ├── footer.css
    │   ├── header.css
    │   ├── page-banner.css
    │   ├── site.css                               (entry point)
    │   ├── steps.css
    │   └── welcome.css
    ├── html.js
    └── layout.js
```

## Where do I edit this?

| I want to change… | Edit |
| --- | --- |
| A dish, its dietary tags or its photo | [`src/data/menu.js`](src/data/menu.js) |
| The homepage headline | [`src/pages/home.js`](src/pages/home.js) |
| The acknowledgement in the footer and welcome dialog | [`src/data/site.js`](src/data/site.js) |
| The shared header, navigation or footer markup | [`src/layout.js`](src/layout.js) |
| The markup for menu cards | [`src/components/menu-cards.js`](src/components/menu-cards.js) |
| The quote form | [`src/pages/quote.js`](src/pages/quote.js) |
| The carousel’s rotation, controls or keyboard behaviour | [`src/client/carousel.js`](src/client/carousel.js) |
| A page’s desktop or mobile styles | Its stylesheet in [`src/styles/pages/`](src/styles/pages/) |

## Acknowledgement

- The welcome dialog appears once per browser session. Visitors can close it with the button, the X, Escape or a click outside it.

## Menu

- The homepage preview and full menu use the same names, photos and dish IDs. Keep existing IDs so links to individual dishes continue to work.
- To add a photo, save it in `assets/images/` and set the dish’s `photo.src` and `photo.alt` in the menu model. Dishes without a photo display “Photo coming soon”.
- The carousel supports pause, arrows, keyboard navigation and reduced motion.

## Quote requests

The quote page is a form preview with submission disabled. Once the owner approves a hosted endpoint and confirms the recipient, update the form in `src/pages/quote.js`. Set its `action` to the approved HTTPS URL, verify the five field names with the provider, and remove the fieldset’s `disabled` attribute. Remove the preview notice and its `aria-describedby` reference, build the site and verify delivery after deployment.

## Owner handover

- Confirm the Taribelang Bunda and Djakunda wording on the homepage and About page is approved.
- Confirm what pricing, testimonials, ABN and contact details to publish.
- Supply photos for the fruit platters, sweet platters and fresh scones.
