# Lilys Catering

A one-page static catering website for Bundaberg, Queensland.

## Preview and deploy

Open `index.html` in a browser. Publish the project folder to a static host with `index.html` at its root and keep the relative paths to `css/`, `js/` and `assets/`. The site has no build step. Mulish is bundled with its licence. Playfair Display loads when Google Fonts is available, with Georgia as the offline fallback.

The menu shows one, two or three cards depending on screen width. Visitors can swipe, scroll or use the previous, next and dot buttons. With the menu viewport focused, Left and Right move one card, Home goes to the start and End goes to the last set of cards. The carousel advances manually and uses immediate scrolling for visitors who prefer reduced motion.

## Quote enquiries

The site is missing an approved hosted form endpoint. The form at `#quote` is labelled as a preview with every field and the submit button disabled.

Once the owner approves a hosted form service and confirms the recipient, configure the service for the live domain. Set the form’s `action` to the approved HTTPS endpoint and keep `method="post"` if supported by the service. Map the five existing field names in the service if needed, remove `disabled` from the form fieldset, and update the preview notice and its `aria-describedby` reference. Use the service’s confirmed submission page or a success state that appears only after the service confirms receipt. From the deployed site, verify that a test enquiry reaches the recipient with all five fields and that a failed request shows no success message.

## Owner handover

- Confirm what pricing, testimonials, ABN and contact details to publish.
- Supply photos for the fruit platters, sweet platters and fresh scones if available. Replace each placeholder with the supplied photo and descriptive alt text.
- Provide the exact approved wording or materials for any further cultural content.
