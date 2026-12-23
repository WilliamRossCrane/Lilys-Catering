# AGENTS.md

## Project

Lily’s Catering is a static site built with HTML, CSS and vanilla JavaScript. Edit the site in `src/` and publish the generated `dist/` directory. Keep `dist/index.html` usable when opened directly from disk.

## Where to edit

- Update dishes, dietary tags and photos in `src/data/menu.json`; `src/data/menu.js` adapts that content for templates. Home and Menu share this data. Keep dish IDs stable so menu links continue to work.
- Home introduction, main photo and short story live in `src/data/home.json`; About story text and its photo live in `src/data/about.json`. Business facts, page headings, decorative Home story photos and layout remain code-maintained.
- The branch-only Decap prototype lives in `src/editor/` and runs with `npm run editor`. It writes local files and rebuilds the preview; it must not be copied into `dist/`. Stop it before switching branches. Client authentication and remote publishing are not configured.
- `npm run build:editor` prepares a separate `.editor-preview/` test deployment using Decap Turbo email login. It requires `EDITOR_TURBO_SITE_ID` and `EDITOR_PREVIEW_URL`; never deploy this output to the live site. Drafts and publishing target `feature/content-editor`. Account connection and online verification remain required.
- Store original photos and fonts in `src/assets/`. Use relative published paths such as `assets/images/fruit-platters.jpg` in templates and the menu data.
- Update brand details and acknowledgement wording in `src/data/site.js`.
- Keep `site.url` set to the primary public HTTPS address. The build uses it for canonical URLs, `sitemap.xml` and `robots.txt`. Search descriptions live in the page registry and stay synchronised during panel navigation.
- Edit page content in `src/pages/`. Reuse `src/layout.js` and `src/components/` for shared markup. The menu card templates live in `src/components/menu-cards.js`.
- Register pages in `src/pages/page-registry.js`. `scripts/build-site.js` coordinates rendering and validation; bundling, image generation and safe output publishing live in `scripts/build/`.
- Each generated HTML entry contains all four page panels with only its requested page visible. `src/components/page-navigation/client.js` switches panels without animation, updates history and titles, and preserves regular links as the no-JavaScript fallback. Mount page-specific components only when their panel becomes visible.
- Interactive components live in `src/components/<name>/`, with `render.js` for markup, `client.js` for browser behaviour and `styles.css` for component styles and breakpoints. `src/client/main.js` only mounts components. Keep simple shared markup in single component files.
- The quote form owns its markup, field styles and submission behaviour in `src/components/quote-form/`; `src/pages/quote.js` owns the surrounding content and layout. Components that can be revisited own their mount guards.
- The build generates responsive WebP variants using `scripts/build/generate-images.js`. Keep originals in `src/assets/images/`. Render photos with the injected `renderImage` helper from `src/components/responsive-image.js`; pass display sizes from the page or component using the photo. Do not rewrite generated HTML to add image attributes.
- Keep page-specific rules and their breakpoints together in `src/styles/pages/`. `src/styles/shared.css` holds shared header, button, banner and step styles; `base.css` holds fonts, tokens and defaults. Import all styles through `src/styles/site.css`, preserving cascade order.
- Regenerate `dist/` from source. Keep source, scripts and configuration in Git. The generated site is ignored by Git.

## Site conventions

- Use the existing colour and type tokens, semantic HTML and Australian English. Use the brand spelling from the site model.
- Preserve keyboard navigation, visible focus and reduced-motion behaviour when changing interactive components. Give informative images descriptive alt text and decorative images empty alt text.
- Use owner-confirmed information for prices, contact details and cultural wording. See the owner handover in `README.md`.
- The quote form uses the user-supplied Formspree endpoint in `src/data/site.js`. Recipient delivery is managed in Formspree. Preserve native POST fallback, accessible status messages and entered details on failures; never substitute a different recipient or endpoint without owner approval.

## Validate changes

- Run `npm test` when changing editor content handling. Build validators reject invalid content before replacing the previous output.

- Use `npm run preview` to serve the generated site at `http://127.0.0.1:4173` when checking navigation. Rebuild after source changes; the preview does not rebuild automatically.

- Run `npm ci` on a fresh checkout. Run `npm run build` after source changes that affect the generated site.
- Use descriptive kebab-case filenames and comments that explain constraints or intent. Document shared inputs with short JSDoc contracts. Keep the component `render.js`, `client.js`, `styles.css` naming convention.
- Run `npm run format` after source edits and `npm run format:check` before handover. Preserve embedded HTML template content; generated output and original assets are excluded from formatting.
- Run `npm run check` to compare the pages, bundles and assets in `dist/` with the source. Run `git diff --check` to check the patch.
- `npm run validate` runs formatting validation, the build and output verification together. Button variants share colour and motion rules through custom properties in `src/styles/shared.css`; avoid state rules that change navigation button spacing.
- For visual or interaction changes, open the affected pages at phone and desktop widths. Check the relevant links, keyboard controls and form behaviour.
- Update this guide when the project structure or validation workflow changes. Use Git history for routine change notes.
