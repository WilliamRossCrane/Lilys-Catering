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
npm run format:check
npm run build
npm run check
```

Edit the website in `src/`. The build assembles the four pages, bundles CSS and JavaScript, and copies source assets into `dist/`. Sharp generates responsive WebP photos without enlarging originals. Pages and components call `renderImage` with display sizes; the shared renderer adds dimensions and `srcset` using build-time metadata. Keep original photos in source and do not edit generated variants.

`dist/` is generated and ignored by Git. `npm run check` regenerates expected output in memory and reports missing, changed or extra files without modifying them. The published site uses static HTML, CSS and vanilla JavaScript.

## How the site is assembled

1. [Site data](src/data/site.js) and [menu data](src/data/menu.js) supply the content.
2. The [page registry](src/pages/page-registry.js) defines published filenames and navigation order. Page templates compose shared components and return HTML.
3. The [layout](src/layout.js) adds the document shell, header, footer and welcome dialog.
4. The [build entry point](scripts/build-site.js) combines the pages with [responsive images](scripts/build/generate-images.js) and [browser bundles](scripts/build/bundle-assets.js), then [publishes the complete output](scripts/build/publish-output.js).
5. In the browser, [the client entry point](src/client/main.js) mounts the interactive components. Build-only modules are never shipped to the browser.

## Naming, comments and formatting

Use descriptive kebab-case filenames. Interactive component folders consistently use `render.js`, `client.js` and `styles.css`; keep simple components in one file. Name variables for the data they contain and functions for the operation they perform.

Comments explain constraints, tradeoffs and recovery behaviour rather than repeating the code. Use short JSDoc contracts for shared data structures and renderer inputs. Keep this README as the developer overview rather than adding a guide to every folder.

Run `npm run format` to apply formatting and `npm run format:check` to verify it. Prettier uses two-space indentation, single quotes and a 100-column target. Embedded template formatting is disabled to preserve generated HTML; generated files, original assets and the lockfile are excluded.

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
│   └── build/                                    (bundling, images and output publishing)
└── src/
    ├── assets/                                    (original images, fonts and licence)
    │   ├── fonts/
    │   └── images/
    ├── client/main.js                             (mounts interactive components)
    ├── components/
    │   ├── carousel/                              (render.js, client.js, styles.css)
    │   ├── welcome/                               (render.js, client.js, styles.css)
    │   ├── header.js, footer.js, navigation.js
    │   └── page-sections.js, menu-cards.js, responsive-image.js
    ├── data/                                      (site and menu data)
    ├── pages/                                     (page templates and page-registry.js)
    ├── styles/
    │   ├── pages/                                 (page styles and breakpoints)
    │   ├── base.css
    │   ├── shared.css                             (header, buttons, banners and steps)
    │   ├── footer.css
    │   └── site.css                               (imports styles in cascade order)
    ├── html.js
    └── layout.js
```

## Where do I edit this?

| I want to change…                                    | Edit                                                           |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| Wording on the homepage                              | [`src/pages/home.js`](src/pages/home.js)                       |
| Dishes, dietary tags or dish photo details           | [`src/data/menu.js`](src/data/menu.js)                         |
| Original photo files                                 | [`src/assets/images/`](src/assets/images/)                     |
| The acknowledgement in the footer and welcome dialog | [`src/data/site.js`](src/data/site.js)                         |
| The shared header, navigation or footer markup       | [`src/components/`](src/components/)                           |
| The document shell and shared component placement    | [`src/layout.js`](src/layout.js)                               |
| The markup for menu cards                            | [`src/components/menu-cards.js`](src/components/menu-cards.js) |
| The quote form                                       | [`src/pages/quote.js`](src/pages/quote.js)                     |
| The carousel’s markup, behaviour or styles           | [`src/components/carousel/`](src/components/carousel/)         |
| The welcome dialog’s markup, behaviour or styles     | [`src/components/welcome/`](src/components/welcome/)           |
| Page registration and navigation order               | [`src/pages/page-registry.js`](src/pages/page-registry.js)     |
| Shared styling                                       | [`src/styles/shared.css`](src/styles/shared.css)               |
| A page’s desktop or mobile styles                    | Its stylesheet in [`src/styles/pages/`](src/styles/pages/)     |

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
