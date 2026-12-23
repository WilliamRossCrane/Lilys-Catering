import test from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/editor/config.json' with { type: 'json' };
import { createOnlineEditorConfig } from '../scripts/build/editor-config.js';

const settings = {
  siteId: '12345678-1234-1234-1234-123456789abc',
  previewUrl: 'https://editor-test.example.com/',
};

test('online editor uses email authentication and drafts on the test branch without a local proxy', () => {
  const online = createOnlineEditorConfig(config, settings);
  assert.equal(online.backend.name, 'turbo-github');
  assert.equal(online.backend.branch, 'feature/content-editor');
  assert.equal(online.publish_mode, 'editorial_workflow');
  assert.equal(online.local_backend, undefined);
  assert.ok(config.local_backend);
  assert.deepEqual(
    online.collections.find((c) => c.name === 'home'),
    config.collections.find((c) => c.name === 'home'),
  );
  assert.deepEqual(
    online.collections.find((c) => c.name === 'about'),
    config.collections.find((c) => c.name === 'about'),
  );
});

test('online configuration rejects missing account setup and unsafe preview addresses', () => {
  assert.throws(() => createOnlineEditorConfig(config, { ...settings, siteId: '' }));
  for (const previewUrl of [
    'http://example.com/',
    'https://user:password@example.com/',
    'https://example.com/path',
    'https://example.com/?token=secret',
  ]) {
    assert.throws(() => createOnlineEditorConfig(config, { ...settings, previewUrl }));
  }
});
