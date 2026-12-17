const { marked } = require('marked');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const examples = require('./data/examples');

// A figure or a project link occupies its own Markdown paragraph.
// Every locale uses the same ordered, independently runnable projects.
module.exports = function renderLesson({ key, locale, image, reference, lesson }) {
  const source = fs.readFileSync('data/lessons/' + locale + '/' + key + '.md', 'utf8');
  const stacks = [],
    links = [];
  const html = marked
    .parse(source)
    .replace(/<p><img src="block:([\w-]+)\/(\d+)" alt="([^"]+)"><\/p>/g, (_, id, n, alt) => {
      assert(examples[key][id]?.[n - 1], id + '/' + n);
      stacks.push(id + '/' + n);
      return image(id, n - 1, alt);
    })
    .replace(/<p><a href="project:([\w-]+)">([^<]+)<\/a><\/p>/g, (_, id, label) => {
      assert(examples[key][id]);
      links.push(id);
      return reference(id, label, links.length === Object.keys(examples[key]).length);
    })
    .replace(/href="lesson:([\w-]+)"/g, (_, slug) => 'href="' + lesson(slug) + '"');
  assert.deepEqual(links, Object.keys(examples[key]));
  assert.deepEqual(
    stacks,
    Object.entries(examples[key]).flatMap(([id, list]) => list.map((_, i) => id + '/' + (i + 1))),
  );
  assert(!/(src|href)="(block|project|lesson):/.test(html));
  return '<div class="tutorial">' + html + '</div>';
};
