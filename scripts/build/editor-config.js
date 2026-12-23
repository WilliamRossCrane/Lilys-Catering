/** Build the online test configuration without exposing the local file-writing proxy. */
export function createOnlineEditorConfig(localConfig, { siteId, previewUrl }) {
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(siteId || '')) {
    throw new Error('Set EDITOR_TURBO_SITE_ID to the public site ID from Decap Turbo.');
  }
  const url = new URL(previewUrl);
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== '/'
  ) {
    throw new Error('EDITOR_PREVIEW_URL must be the HTTPS origin of the separate test website.');
  }
  const config = structuredClone(localConfig);
  delete config.local_backend;
  config.backend = {
    name: 'turbo-github',
    turbo_site_id: siteId,
    branch: 'feature/content-editor',
  };
  config.publish_mode = 'editorial_workflow';
  config.site_url = url.origin;
  config.display_url = url.origin;
  config.collections.find((collection) => collection.name === 'menu').description =
    'Edit dishes or add a new one. Save a draft, review it, then publish to the test branch.';
  return config;
}
