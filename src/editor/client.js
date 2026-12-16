import { assignDishIds, validateEditorPhoto } from './content.js';

/* This interface is served only by the local editor server, never by the public build. */
async function startEditor() {
  const response = await fetch('/editor/config.json');
  if (!response.ok) throw new Error('Could not load the menu editor configuration.');
  const config = await response.json();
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
        publish: 'Save changes',
        publishNow: 'Confirm save',
        publishing: 'Saving…',
        published: 'Saved locally',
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
    toast: { entryPublished: 'Saved locally', onFailToPublishEntry: 'Could not save: %{details}' },
  });
  window.CMS.init({ config: { ...config, locale: 'en-local', load_config_file: false } });
  window.CMS.registerPreviewStyle('/css/site.css');
  window.CMS.registerPreviewStyle(
    'body { padding: 24px; } .dish-grid { grid-template-columns: 1fr; }',
    { raw: true },
  );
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
        validateEditorPhoto(data.get('photo')?.toJS(), 'About us');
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
    const section = location.hash.includes('/collections/about') ? 'about' : 'menu';
    preview.href = `/${section}.html`;
    preview.textContent = `View ${section === 'about' ? 'About us' : 'Menu'} preview ↗`;
    guidance.textContent =
      section === 'about'
        ? 'Update the About us story and photo. The Home introduction and business facts are separate.'
        : 'Add or edit dishes below. These appear on Home, Menu and the quote form.';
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
  await updateBuildStatus();
  setInterval(updateBuildStatus, 2000);
}

startEditor().catch((error) => {
  document.querySelector('#build-status').textContent = error.message;
});
