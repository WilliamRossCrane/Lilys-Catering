# Lily’s Catering

A static catering website for Bundaberg, Queensland with Home, Menu, About and Get a quote pages.

## Preview and deploy

Run `npm run build`, then open `dist/index.html` directly in a browser.

For a build-based static host, use `npm ci` to install dependencies, `npm run build` as the build command and `dist` as the publish directory. For manual hosting, upload the contents of `dist/` to the site root.

For Vercel, import the repository with `./` as the Root Directory. `vercel.json` selects the Other preset and publishes `dist/` after the build.

Mulish and Playfair Display are bundled with their licences in `src/assets/fonts/`. Fonts and photos work offline without third-party requests.

## Development

Use Node.js and npm to edit and regenerate the site.

```sh
npm ci
npm run build
npm run check
```

Edit the website in `src/`. The build assembles the four pages, bundles CSS and JavaScript, and copies the source assets into `dist/`. It also uses Sharp to generate responsive WebP photos at widths up to 320, 480, 768, 1024 and 1440 pixels, without enlarging originals. Image markup receives dimensions, `srcset` and display sizes from `scripts/images.js`; update those sizes when changing page layouts. Keep original photos in source and do not edit generated variants. This folder is generated and ignored by Git. `npm run check` regenerates expected output in memory and reports missing, changed or extra files in `dist/` without modifying them. The published site uses static HTML, CSS and vanilla JavaScript.

## Folder structure

```text
.
├── AGENTS.md, README.md
├── package.json, package-lock.json, vercel.json
├── dist/                                          (generated)
│   ├── index.html, about.html, menu.html, quote.html
│   ├── css/site.css
│   ├── js/site.js
│   └── assets/
├── scripts/
│   ├── build-site.js
│   └── images.js                                (responsive photo generation)
└── src/
    ├── assets/                                    (original images, fonts and licence)
    │   ├── fonts/
    │   └── images/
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
| Wording on the homepage | [`src/pages/home.js`](src/pages/home.js) |
| Dishes, dietary tags or dish photo details | [`src/data/menu.js`](src/data/menu.js) |
| Original photo files | [`src/assets/images/`](src/assets/images/) |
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
- To add a photo, save it in `src/assets/images/` and set the dish’s `photo.src` to its published path, such as `assets/images/fruit-platters.jpg`. Set `photo.alt` to a description of the photo. Dishes without a photo display “Photo coming soon”.
- The carousel supports pause, arrows, keyboard navigation and reduced motion.

## Quote requests

The quote page is a form preview with submission disabled. Once the owner approves a hosted endpoint and confirms the recipient, update the form in `src/pages/quote.js`. Set its `action` to the approved HTTPS URL, verify the five field names with the provider, and remove the fieldset’s `disabled` attribute. Remove the preview notice and its `aria-describedby` reference, build the site and verify delivery after deployment.

## Owner handover

- Confirm the Taribelang Bunda and Djakunda wording on the homepage and About page is approved.
- Confirm what pricing, testimonials, ABN and contact details to publish.
- Supply photos for the fruit platters, sweet platters and fresh scones.
