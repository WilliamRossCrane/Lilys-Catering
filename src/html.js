const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escape text and quoted attribute values; this does not validate URLs or allow raw HTML. */
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}
