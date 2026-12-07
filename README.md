# Lilys Catering

A static catering website for Bundaberg, Queensland with homepage, menu, About and quote pages.

## Preview and deploy

Open `index.html` in your browser. Publish all four HTML files at the root of the static host and keep the relative paths to `css/`, `js/` and `assets/`. No build step is needed. Mulish is bundled with its licence. Playfair Display loads when Google Fonts is available, with Georgia as the offline fallback.

## Menu

The rotating homepage preview shows the supplied food photos and links each dish to its position in the category grid on `menu.html`.

The homepage carousel rotates while in view. Visitors can pause rotation, use the arrow buttons or swipe. With the carousel focused, Left and Right move one card and Home and End go to the first and last positions. Rotation stops during hover or keyboard focus, and is off when reduced motion is enabled.

On `menu.html`, selecting a dish opens its supplied photo with descriptive alt text. Fruit platters, sweet platters and fresh scones show “Photo coming soon”.

## Quote requests

`quote.html` contains a form preview with submission disabled. Once the owner approves a hosted form endpoint and confirms the recipient, set the form’s `action` to the approved HTTPS URL, verify the five field names with the provider, and remove the fieldset’s `disabled` attribute. Remove the preview notice and its `aria-describedby` reference. Use the provider’s confirmed submission response and verify delivery from the deployed site.

## Owner handover

- Confirm what pricing, testimonials, ABN and contact details to publish.
- Supply photos for the fruit platters, sweet platters and fresh scones when available.
- Provide the exact approved wording or materials for any further cultural content. The homepage’s Taribelang Bunda wording draws on the [Taribelang Aboriginal Corporation](https://taribelang.com.au/).
