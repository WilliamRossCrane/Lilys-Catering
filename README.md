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

- **Models** in `src/models/` hold menu data, brand details and the acknowledgement.
- **Views** in `src/views/` contain the shared layout, reusable page components and each page’s content.
- **Controllers** in `src/controllers/` and `src/client/` build the pages and handle browser interactions such as the carousel and welcome dialog.
- **Styles** in `src/styles/` are split by role and bundled into `css/site.css`.

Edit the source modules, run `npm run build` and commit the generated HTML, CSS and JavaScript with the source changes. `npm run check` reports any generated files that are out of date. esbuild is a development dependency. The published site uses static HTML, CSS and vanilla JavaScript.

## Acknowledgement

- Edit the acknowledgement in `src/models/site.js` to update both the footer and welcome dialog.
- The welcome dialog appears once per browser session. Visitors can close it with the button, the X, Escape or a click outside it.

## Menu

- Edit dishes in `src/models/menu.js`. The homepage preview and full menu use the same names, photos and dish IDs. Keep existing IDs so links to individual dishes continue to work.
- To add a photo, save it in `assets/images/` and set the dish’s `photo.src` and `photo.alt` in the menu model. Dishes without a photo display “Photo coming soon”.
- The carousel controller in `src/client/carousel.js` handles rotation, pause, arrows, keyboard navigation and reduced motion.

## Quote requests

The quote page is a form preview with submission disabled. Once the owner approves a hosted endpoint and confirms the recipient, update the form in `src/views/pages/quote.js`. Set its `action` to the approved HTTPS URL, verify the five field names with the provider, and remove the fieldset’s `disabled` attribute. Remove the preview notice and its `aria-describedby` reference, build the site and verify delivery after deployment.

## Owner handover

- Confirm the Taribelang Bunda and Djakunda wording on the homepage and About page is approved.
- Confirm what pricing, testimonials, ABN and contact details to publish.
- Supply photos for the fruit platters, sweet platters and fresh scones.
