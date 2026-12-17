const fs = require('fs'),
  path = require('path'),
  assert = require('assert/strict'),
  crypto = require('crypto');
const examples = require('../data/examples');
const courses = require('../data/scripts'),
  manifest = require('../data/manifest.json'),
  { isPublished } = require('../data/publish');
const activeCourses = Object.keys(courses).filter(isPublished);
const activeProjects = activeCourses.flatMap((k) => (examples[k] ? Object.keys(examples[k]) : [k]));
const links = new Set(),
  hashes = new Map();
let png = 0,
  docs = 0;
const hash = (data) => crypto.createHash('sha256').update(data).digest('hex');
for (const locale of ['cn', 'en', 'es']) {
  for (const key of [null, 'start', ...activeCourses]) {
    const dir = key ? `dist/${locale}/activities/${key}` : 'dist/' + locale;
    const html = fs.readFileSync(dir + '/index.html', 'utf8');
    const projects = examples[key] ? Object.keys(examples[key]) : [key];
    const opened = [];
    docs++;
    assert(!/undefined|MicroPython|cocube-latest|#scripts=|wiki\\.microblocks/i.test(html), dir);
    for (const [, href] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (href.startsWith('https://cocube.fun/blocks/#project=')) {
        const project = decodeURIComponent(href.split('#project=')[1]);
        if (project.startsWith("projectName 'ByteDino'")) {
          assert(
            project.includes('module Dino\n') &&
              !project.includes('\nscript ') &&
              !project.includes('module CoCube'),
          );
          continue;
        }
        assert(key && key !== 'start');
        const projectId = projects[opened.length];
        opened.push(projectId);
        assert.equal(project, fs.readFileSync('data/projects/' + projectId + '.ubp', 'utf8'));
        assert(!/^module ['"]?(?:CoCube|NL_)/m.test(project));
        links.add(href);
      } else if (!/^(https:|#)/.test(href))
        assert(fs.statSync(path.resolve(dir, href)).isFile(), dir + ' ' + href);
    }
    assert.equal((html.match(/hreflang=/g) || []).length, 3);
    assert(!html.includes('href="editor.png"') && !html.includes('undefined'));
    if (!key || key === 'start') {
      assert(!html.includes('class="actions"'));
      continue;
    }
    assert(!/download="ByteDino|href="[^"]*\.ubp"/.test(html), dir);
    assert.equal((html.match(/id="reference"/g) || []).length, 1);
    assert(html.indexOf('id="reference"') > html.lastIndexOf('class="step"'));
    assert.deepEqual(opened, projects);
    const blocks = projects.flatMap((id) =>
      manifest[id].blocks.map((b) => ({ ...b, file: examples[key] ? id + '-' + b.file : b.file })),
    );
    assert.equal((html.match(/data-script=/g) || []).length, blocks.length);
    if (examples[key]) {
      assert(html.indexOf('id="reference"') > html.lastIndexOf('class="scriptImg"'));
      assert(!html.includes('class="step"'));
    } else assert.equal((html.match(/class="step"/g) || []).length, courses[key].length);
    for (const { file, script } of blocks) {
      const data = fs.readFileSync(dir + '/' + file);
      png++;
      assert.equal(data.toString('hex', 0, 8), '89504e470d0a1a0a');
      let code;
      for (let i = 8; i + 12 <= data.length; ) {
        const len = data.readUInt32BE(i);
        if (data.toString('ascii', i + 4, i + 8) === 'tEXt' && data.toString('utf8', i + 8, i + 15) === 'script\0')
          code = data.toString('utf8', i + 15, i + 8 + len);
        i += len + 12;
      }
      assert.equal(code, script);
      assert(!/CoCube|ccmodule_|_cocube/i.test(code.replaceAll('cocube;', '')));
      const id = key + '/' + file;
      if (!hashes.has(id)) hashes.set(id, new Set());
      hashes.get(id).add(hash(data));
    }
  }
}
assert.equal(links.size, activeProjects.length);
for (const [id, set] of hashes) assert(set.size >= 2, 'Not localized: ' + id);
console.log('PASS', docs, 'pages,', png, 'PNG payloads,', links.size, 'full project links and local routes.');
