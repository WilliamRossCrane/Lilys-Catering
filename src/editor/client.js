import { assignDishIds, validateEditorPhoto } from './content.js';

/* The editor runs locally or in a separate test build, never in the public dist/ output. */
async function startEditor() {
  const response = await fetch('/editor/config.json');
  if (!response.ok) throw new Error('Could not load the menu editor configuration.');
  const config = await response.json();
  const local = Boolean(config.local_backend);
  if (!local) {
    if (
      config.backend.name !== 'turbo-github' ||
      config.backend.branch !== 'feature/content-editor'
    ) {
      throw new Error(
        'This editor must be connected to the test branch. Contact your website developer.',
      );
    }
    document.querySelector('#save-guidance').textContent =
      'Save a draft, check the preview, then publish to the test branch. Publishing does not update the live website.';
    document.querySelector('#editor-environment').textContent =
      'Test editor — sign in with your invited email account. Changes stay on the test branch.';
  }
  window.CMS.registerLocale('en-local', {
    auth: { login: 'Open editor' },
    collection: { sidebar: { collections: 'Website pages' } },
    editor: {
      editor: {
        onLeavePage:
          'You have unsaved changes. Leave without saving? Choose Cancel to keep editing.',
        confirmLoadBackup:
          'Restore your unfinished edits? Choose Cancel to use the last saved version.',
      },
      editorToolbar: {
        backCollection: 'Editing %{collectionLabel}',
        publish: local ? 'Save changes' : 'Publish to test branch',
        publishNow: local ? 'Confirm save' : 'Confirm publish to test branch',
        publishing: local ? 'Saving…' : 'Publishing to test branch…',
        published: local ? 'Saved locally' : 'Published to test branch',
        save: local ? 'Save' : 'Save draft',
        deployButtonLabel: 'View preview',
      },
      editorWidgets: {
        image: {
          choose: 'Choose or upload photo',
          chooseDifferent: 'Replace photo',
          remove: 'Remove photo',
        },
      },
    },
    toast: {
      entryPublished: local ? 'Saved locally' : 'Published to test branch',
      onFailToPublishEntry: 'Could not save: %{details}',
    },
  });
  window.CMS.init({ config: { ...config, locale: 'en-local', load_config_file: false } });
  window.CMS.registerPreviewStyle('/css/site.css');
  window.CMS.registerPreviewStyle(
    'body { padding: 24px; } .dish-grid { grid-template-columns: 1fr; }',
    { raw: true },
  );
  window.CMS.registerPreviewTemplate('home', ({ entry, getAsset }) => {
    const h = window.h;
    const home = entry.get('data').toJS();
    return h(
      'article',
      {},
      h('h1', { className: 'section-title' }, 'Home'),
      h('h2', {}, 'Welcome text'),
      h('p', {}, home.introduction),
      home.photo?.src &&
        h('img', { src: getAsset(home.photo.src).toString(), alt: home.photo.alt || '' }),
      h('h2', {}, 'Meet Hilary'),
      h('p', {}, home.story),
    );
  });
  window.CMS.registerPreviewTemplate('menu', ({ entry, getAsset }) => {
    const h = window.h;
    const categories = entry.getIn(['data', 'categories'])?.toJS() || [];
    return h(
      'div',
      {},
      categories.map((category) =>
        h(
          'section',
          { className: 'menu-section', key: category.id },
          h('h2', { className: 'menu-section-title' }, category.name),
          h('p', { className: 'menu-section-note' }, category.note),
          h(
            'ul',
            { className: 'dish-grid' },
            (category.dishes || []).map((dish) =>
              h(
                'li',
                { className: 'dish', key: dish.id },
                dish.photo?.src
                  ? h('img', {
                      className: 'dish-photo',
                      src: getAsset(dish.photo.src).toString(),
                      alt: dish.photo.alt || '',
                    })
                  : h('div', { className: 'dish-placeholder' }, 'Photo coming soon'),
                h(
                  'div',
                  { className: 'dish-body' },
                  h('h3', { className: 'dish-title' }, dish.name),
                  h('p', {}, dish.description),
                  h(
                    'ul',
                    { className: 'dish-tags' },
                    (dish.tags || []).map((tag, index) => h('li', { key: index }, tag)),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  });
  window.CMS.registerPreviewTemplate('about', ({ entry, getAsset }) => {
    const h = window.h;
    const about = entry.get('data').toJS();
    return h(
      'article',
      {},
      h('h1', { className: 'section-title' }, 'About us'),
      h('p', { className: 'lead' }, about.lead),
      h('p', { className: 'about-greeting' }, about.greeting),
      ...(about.paragraphs || []).map((paragraph, index) => h('p', { key: index }, paragraph)),
      about.photo?.src &&
        h('img', {
          className: 'about-photo',
          src: getAsset(about.photo.src).toString(),
          alt: about.photo.alt || '',
        }),
    );
  });

  window.CMS.registerEventListener({
    name: 'preSave',
    handler: ({ entry }) => {
      let data = entry.get('data');
      if (!data.has('categories')) {
        validateEditorPhoto(
          data.get('photo')?.toJS(),
          data.has('introduction') ? 'Home' : 'About us',
        );
        return data;
      }
      const categories = assignDishIds(data.get('categories').toJS());
      categories.forEach((category, categoryIndex) => {
        category.dishes.forEach((dish, dishIndex) => {
          validateEditorPhoto(dish.photo, dish.name);
          data = data.setIn(['categories', categoryIndex, 'dishes', dishIndex, 'id'], dish.id);
        });
      });
      return data;
    },
  });

  const status = document.querySelector('#build-status');
  const preview = document.querySelector('#website-preview');
  const guidance = document.querySelector('#editing-guidance');
  function updateNavigation() {
    const section = location.hash.match(/\/collections\/(home|menu|about)(?:\/|$)/)?.[1] || 'home';
    const sections = {
      home: {
        label: 'Home',
        path: 'index.html',
        hint: 'Home: change the welcome paragraph, main photo or short Meet Hilary story. To change the moving menu cards, choose Menu above.',
      },
      menu: {
        label: 'Menu',
        path: 'menu.html',
        hint: 'Menu: open Sandwiches, Platters or Baking, then choose a dish. To add one, select Add dish. Its name, description and photo appear on the website; its name is also added to the quote form.',
      },
      about: {
        label: 'About us',
        path: 'about.html',
        hint: 'About us: edit the introduction, open a story paragraph, or replace the page photo. This does not change the shorter Home story.',
      },
    };
    preview.href = `/${sections[section].path}`;
    preview.textContent = `View ${sections[section].label} on website ↗`;
    guidance.textContent = sections[section].hint;
    document.querySelectorAll('[data-editor-section]').forEach((link) => {
      if (link.dataset.editorSection === section) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', updateNavigation);
  updateNavigation();
  async function updateBuildStatus() {
    try {
      const result = await fetch('/editor/status').then((response) => response.json());
      status.textContent = ` ${result.message}`;
    } catch {
      status.textContent =
        'The editor is disconnected. Ask your website developer to restart it. Your entered text is still here.';
    }
  }
  if (local) {
    await updateBuildStatus();
    setInterval(updateBuildStatus, 2000);
  } else {
    status.textContent =
      'The side preview shows your edits. Website previews require a successful test deployment; saved drafts do not change the website.';
  }
}

startEditor().catch((error) => {
  document.querySelector('#build-status').textContent = error.message;
});
