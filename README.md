## Content editor prototype

### Email login test build

The email-login integration is prepared, but no account or online deployment is connected yet.
The ordinary website build stays unchanged. The separate test build includes a **Staff login**
footer link and uses drafts before publishing to `feature/content-editor`.

1. Create a site in [Decap Turbo](https://decapcms.org/docs/turbo-getting-started/) and connect
   only the `WilliamRossCrane/Lilys-Catering` repository. Set its branch to `feature/content-editor`
   and config path to `src/editor/config.json`. Review the provider permissions and plan before connecting.
2. Add the exact test website origin to Turbo’s allowed admin URLs. Set up client access using
   invited email accounts; do not grant repository access to the client.
3. In a **separate test hosting project**, set `EDITOR_TURBO_SITE_ID` to the public Turbo site UUID
   and `EDITOR_PREVIEW_URL` to that project’s HTTPS origin. These values are not passwords.
4. Build with `npm run build:editor` and publish `.editor-preview/`, using this experiment branch.
   Do not change the production project’s build command or output directory.
5. Verify sign-in, sign-out, denied access for an uninvited account, draft saving, and publishing
   to the test branch. Connect branch/PR previews before promising draft website previews.

The editor’s side preview shows draft content; **View preview** opens the last deployed test website.
Publishing creates repository changes, not proof that a deployment succeeded. Keep the local-only
dependency advisory review above the release gate; online authentication has not been end-to-end tested.

### Local editing

Choose **Home — text & main photo**, **Menu — dishes & photos**, or **About us — story & photo**
at the top of the editor. Change the labelled text or use **Replace photo** beside it.
Check the side preview, choose **Save changes → Confirm save**, then open the website preview.
Wait for “Preview ready” and refresh that website tab. Local saves do not change the live site.

Home exposes the welcome paragraph, main image and short Meet Hilary story. Menu exposes
dishes and their photos. About exposes the longer story and its image. The editor does not
expose layouts, colours, fonts, headings, navigation, business facts or form settings.
Home content is stored in [home.json](src/data/home.json).

On `feature/content-editor`, run `npm ci` (Node.js 22 or newer), then `npm run editor`.
Open [the local editor](http://127.0.0.1:4174/editor/) and choose **Open editor** if prompted.

Use the persistent **Home**, **Menu** and **About us** links to go straight to each form.
The preview link follows the section you are editing. Unsaved changes trigger a leave warning.

- **Menu:** edit an existing dish or use **Add dish** inside a category. Enter a name,
  description, optional dietary tags and a JPG/PNG photo with an image description.
- **About us:** edit the introduction, opening paragraph, story paragraphs and page photo.
- Use **Save changes → Confirm save**, then **View preview**. The server rebuilds
  automatically; refresh the preview tab after the status says it is ready.

Content lives in [menu.json](src/data/menu.json) and [about.json](src/data/about.json).
The menu adapter in [menu.js](src/data/menu.js) preserves missing-photo placeholders.
New dishes receive stable IDs automatically; existing IDs and categories are protected.
Existing dishes cannot be removed through this prototype. About changes affect the
About page; the short Home introduction is edited under Home and business facts remain code-maintained.

The editor and local file server are **not included in the public build**. Saving does
not commit, push or deploy. Stop the editor with Ctrl+C before switching branches;
it refuses to start outside the experiment branch. Ports 4174 and 8081 are local-only.
Do not expose the file server to a network: it intentionally has no client authentication.

Run `npm test` for editor content validation, and `npm run validate` for the site build.
The prototype uses [Decap CMS local mode](https://decapcms.org/docs/decap-proxy/).
Client accounts, remote publishing and rollback are not connected. The installed CMS
development dependencies currently report npm audit advisories; review these before
making an online editor available. The visitor-facing bundle does not include Decap.

# 🌿 Acknowledgement of Country

Lily’s Catering acknowledges the Traditional Custodians of Country throughout Australia and recognises their continuing connection to Land, Water and Community.

We pay our respects to Elders past, present and emerging.

# 🍽️ Lily’s Catering Website

![Project Status](https://img.shields.io/badge/Project-In_Development-orange)

This project is my second real-business vibe coding website and builds upon the skills and development practices established during my Funding Connect Consulting project.

The website is being developed for Lily’s Catering, an Indigenous-owned catering business based in Bundaberg, Queensland.

The goal of this project is to create a professional, welcoming and accessible website that reflects the personality of the business, showcases its catering menu and provides a straightforward experience for customers looking to enquire about catering services.

A particular focus has been placed on improving code organisation, maintainability, reusable components, website performance and the overall development workflow.

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

**Website Preview:** [lilys-catering.vercel.app](https://lilys-catering.vercel.app/)

For a local preview, run `npm run build`, then `npm run preview` and open
[localhost](http://127.0.0.1:4173). Pages switch instantly within the document, without
page-loading animations. Each HTML entry also works directly with JavaScript disabled.
Rebuild after source edits and refresh the browser.
Stop the server with Ctrl+C.

## 📌 Project Overview

Lily’s Catering is designed to provide a digital presence for a local Indigenous-owned catering business, combining professional presentation with a warm, approachable and home-style identity.

The website includes:

- A professional and welcoming landing page
- An interactive catering menu with food photography
- An About page sharing the story behind the business
- A dedicated catering quote enquiry page
- An interactive food carousel
- An Acknowledgement of Country welcome component
- Responsive layouts for desktop, tablet and mobile
- Reusable website components
- Centralised website and menu data
- Automated image optimisation and static website generation
- A structured development environment ready for Vercel deployment

The project has been designed to remain lightweight, scalable and easy to maintain as the business grows.

## ⚙️ Tech Stack

- **HTML** – Website structure and generated page content
- **CSS** – Styling, responsive layouts and animations
- **Vanilla JavaScript** – Interactive components and website functionality
- **Node.js** – Static website generation and build automation
- **esbuild** – JavaScript and CSS bundling
- **Sharp** – Image optimisation and responsive WebP generation
- **Prettier** – Consistent code formatting
- **Vercel** – Website hosting and deployment
- **GitHub** – Version control and project management

## 🔋 Current Features

### 👉 Responsive Landing Page

A welcoming landing page introducing Lily’s Catering, its Indigenous-owned identity and catering offerings through earthy colours, food photography and approachable design.

### 👉 Interactive Catering Menu

A dedicated menu page showcasing available catering options through reusable food cards, descriptions, photography and dietary information.

Menu content is managed through a centralised data file, allowing items to be updated without manually editing multiple pages.

### 👉 Food Photography Carousel

An interactive carousel showcasing catering options, with navigation controls, keyboard support and reduced-motion support.

### 👉 About the Business

A dedicated About page sharing the story, identity and values behind Lily’s Catering, with a focus on its connection to community and Indigenous ownership.

### 👉 Catering Quote Form

A dedicated enquiry page designed to allow customers to provide information about their catering requirements.

The form posts to the supplied Formspree endpoint in `src/data/site.js`.
Recipient settings are managed in the Lily’s Catering form’s Formspree dashboard.

Menu enquiry links carry a stable dish ID to the quote page, where recognised choices
are preselected. Unknown IDs are ignored. Fields are disabled while sending to prevent
duplicates. Errors preserve the visitor’s details; success clears the form and shows
confirmation. Without JavaScript, submission uses a normal POST.

Before publishing, verify recipient delivery with an owner-approved test enquiry.
Mocked browser checks verify the UI, not inbox delivery. Do not promise a response
time until it has been confirmed by the owner.

### 👉 Acknowledgement of Country

A reusable welcome component recognising the Traditional Custodians of Country while providing a respectful introduction to the website.

The welcome component appears once per browser session.

### 👉 Reusable Component Architecture

Shared website elements, including navigation, headers, footers, menu cards and interactive components, are separated into reusable modules to improve consistency and maintainability.

### 👉 Automated Static Website Generation

A Node.js build process assembles page templates, shared components, styles, scripts and assets into a production-ready static website.

This allows the project to maintain a structured development environment without requiring a front-end framework or production backend.

### 👉 Image and Performance Optimisation

Uses Sharp to generate responsive WebP images and esbuild to bundle website assets.

Locally hosted fonts and optimised photography help reduce unnecessary external dependencies and improve website performance.

### 👉 Mobile-Friendly Design

Responsive navigation, catering cards, typography, images and page layouts designed to provide a consistent experience across different screen sizes.

## 📂 Project Structure

The project separates development source files, reusable components, content and build processes to make the codebase easier to navigate and maintain.

| Directory         | Purpose                                   |
| ----------------- | ----------------------------------------- |
| `src/assets/`     | Original images, fonts and related assets |
| `src/client/`     | Browser-side JavaScript functionality     |
| `src/components/` | Reusable website components               |
| `src/data/`       | Centralised website and menu content      |
| `src/pages/`      | Individual page templates                 |
| `src/styles/`     | Shared and page-specific styling          |
| `scripts/`        | Website build and optimisation scripts    |
| `dist/`           | Generated production-ready website        |

All development takes place within the source directory. The production website is generated into the `dist/` directory during the build process.

The quote page owns its banner, instructions and layout; `src/components/quote-form/`
owns the form markup (`render.js`), fields and responsive styles (`styles.css`), and
submission handling (`client.js`). Carousel and form components handle repeat mounts
internally, so the client entry point only selects and mounts visible components.
Shared renderer contracts are documented with JSDoc at their exported functions.

Keep missing-photo markup and styles: some menu items intentionally have no photo.
Keep font licence files alongside the font assets even though templates do not link to them.

## 🛠️ Development & Deployment

The project uses Node.js and npm to manage development dependencies and generate the static website.

**Available commands:**

| Command                | Purpose                                   |
| ---------------------- | ----------------------------------------- |
| `npm ci`               | Install project dependencies              |
| `npm run build`        | Generate the production website           |
| `npm run check`        | Verify generated website files            |
| `npm run format`       | Format project source files               |
| `npm run format:check` | Verify code formatting                    |
| `npm run validate`     | Check formatting, build and verify output |

### Maintenance checks

Run `npm run format` after editing, then `npm run validate` before handover.
Use `npm run preview` for browser checks after rebuilding. Check all four pages at
phone and desktop widths, including browser Back/Forward, dish enquiry links,
keyboard focus and quote form failure/success with intercepted requests.
Do not send real test enquiries without the owner's approval.

Button variants declare their colours in `src/styles/shared.css`. Shared interaction
rules read those colours; components can disable lift, press and shadow through the
`--button-lift`, `--button-press` and `--button-shadow` properties. Keep responsive
spacing in the component's breakpoint rules rather than repeating it in hover states.
The sticky mobile header provides the persistent quote link; no separate bottom bar
or reserved bottom-bar spacing is needed.

The website is configured for deployment through Vercel using the generated `dist/` directory.

## 🧠 Learning Outcomes

This project helped me develop and strengthen my skills in:

- Using vibe coding and AI-assisted development workflows to build and refine a real-business website
- Developing a consistent visual identity based on client requirements
- Building a lightweight website without relying on front-end frameworks
- Implementing reusable and modular website components
- Separating website content, presentation and functionality
- Developing a clearer and more maintainable project structure
- Managing centralised website and menu data
- Building automated static website generation processes using Node.js
- Optimising website performance through responsive images and asset bundling
- Considering accessibility, keyboard navigation and reduced-motion preferences
- Implementing consistent code formatting and build validation
- Preparing a real-business website for production deployment through Vercel
- Reviewing and improving AI-generated code rather than relying solely on its initial output

This project represents a progression from my previous website development work, with a greater emphasis on software development practices, maintainability, performance and long-term project sustainability.

## 🚧 Project Status

The core website functionality and design have been implemented.

Remaining development and business requirements include:

- Final approval of business content and cultural information
- Additional catering photography
- Confirmation of business and contact details
- Owner-approved verification of Formspree recipient delivery
- Final business review and approval

## 🔒 Usage & Content Notice

This website is being developed for a real business: Lily’s Catering.

The business name, branding, photography, menu descriptions, written content, cultural statements, contact details and related business information are not open-source and may not be copied, reused, republished or adapted without permission.

The code structure may be used as a personal learning reference only, but the business content and identity belong to Lily’s Catering.

Please respect the cultural identity, intellectual property and business information represented throughout this project.

## 📄 Licence

This repository is shared for learning and development purposes only.

All business content, branding, photography, menu information, cultural statements and related data are proprietary to Lily’s Catering or their respective rights holders and may not be reused without permission.
