# Lily’s Catering

A static catering website for Bundaberg, Queensland: Home, Menu, About and Get a quote pages. No build step.

## Preview and deploy

Open `index.html` in a browser. Publish the four HTML files at the root of the static host and keep the relative paths to `css/`, `js/` and `assets/`. Mulish is bundled with its licence (`assets/fonts/OFL.txt`). Playfair Display loads from Google Fonts, with Georgia as the offline fallback.

## Acknowledgement

- The Acknowledgement sits in the footer of every page.
- A welcome pop-up (`js/welcome.js`) shows it once per browser session. Visitors close it with the button, the X, Escape or a click outside it.

## Menu

- The Menu page shows each dish with its photo. Fruit platters, sweet platters and fresh scones show "Photo coming soon". To add a photo, put it in `assets/images/` and replace the placeholder block in `menu.html` and the placeholder card in `index.html`.
- Sandwiches are tagged "Gluten free available" and "Vegan available".
- The homepage carousel (`js/menu.js`) rotates while in view, with pause and arrow buttons.

## Quote requests

`quote.html` is a form preview with submission disabled. Once the owner approves a hosted form endpoint and confirms the recipient, set the form's `action` to the approved HTTPS URL, verify the five field names with the provider, and remove the fieldset's `disabled` attribute. Remove the preview notice and its `aria-describedby` reference, then verify delivery from the deployed site.

## Owner handover

- Confirm the Taribelang Bunda and Djakunda wording on the homepage and About page is approved.
- Confirm what pricing, testimonials, ABN and contact details to publish.
- Supply photos for the fruit platters, sweet platters and fresh scones.
