# AGENTS.md

## Project

Lily’s Catering is a static site built with HTML, CSS and vanilla JavaScript. Keep the generated pages usable on a static host and when opened directly from disk, starting with `index.html`.

## Where to edit

- Update dishes, dietary tags and photos in `src/models/menu.js`. Home and Menu share this data. Keep dish IDs stable so menu links continue to work.
- Update brand details and acknowledgement wording in `src/models/site.js`.
- Edit page content in `src/views/pages/`. Reuse the layout in `src/views/layout.js` and the components in `src/views/components/` for shared markup.
- Register pages and generate the site through `src/controllers/build-site.js`. Keep browser interactions in `src/client/` and styles in `src/styles/`.
- Regenerate the root HTML pages, `css/site.css` and `js/site.js` from source. Include the generated changes with the corresponding source changes.

## Site conventions

- Use the existing colour and type tokens, semantic HTML and Australian English. Use the brand spelling from the site model.
- Preserve keyboard navigation, visible focus and reduced-motion behaviour when changing interactive components. Give informative images descriptive alt text and decorative images empty alt text.
- Use owner-confirmed information for prices, contact details and cultural wording. See the owner handover in `README.md`.
- Keep the quote form as a disabled preview until the owner confirms a hosted endpoint and recipient. Follow the setup steps in `README.md` when enabling it.

## Validate changes

- Run `npm ci` on a fresh checkout. Run `npm run build` after source changes that affect the generated site.
- Run `npm run check` to confirm generated files match the source and `git diff --check` to check the patch.
- For visual or interaction changes, open the affected pages at phone and desktop widths. Check the relevant links, keyboard controls and form behaviour.
- Update this guide when the project structure or validation workflow changes. Use Git history for routine change notes.
