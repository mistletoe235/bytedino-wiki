// Temporarily unpublished sensor/LED add-on lessons (kept in source for future release).
// Remove a key from this set to re-publish that lesson immediately.
const hidden = new Set(['lights', 'distance', 'light', 'tracker', 'voice']);
module.exports = {
  hidden,
  isPublished: (key) => !hidden.has(key),
};
