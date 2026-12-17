const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const examples = require('./data/examples');
const renderLesson = require('./lesson-markdown');
const ui = require('./data/ui'),
  programs = require('./data/scripts'),
  manifest = require('./data/manifest.json'),
  { isPublished } = require('./data/publish');
const { buildRelativeRootPath } = require('./build-utils');
const guide = require('./data/guide');
const allKeys = ['start', 'connect', 'welcome', ...Object.keys(programs).slice(2)],
  langs = { cn: '简体中文', en: 'English', es: 'Español' };
const langTag = { cn: 'zh-CN', en: 'en', es: 'es' };
const allTimes = [5, 12, 10, 12, 20, 20, 25, 30, 15, 20, 20, 25, 20, 15, 30, 25, 25, 15];
const allIcons = [
  'M4 3h12l4 4v14H4zM8 9h5M8 13h8M8 17h6',
  'M6 6l12 12-6 4V2l6 4L6 18',
  'M3 3h18v18H3zM7 9h2m6 0h2m-9 5 2 2h4l2-2',
  'M2 12Q12 -1 22 12Q12 25 2 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  'M4 4h6v6H4zM14 14h6v6h-6zM4 14h6v6H4zM14 4h6v6h-6z',
  'M8 17V6l12-3v12M8 17a3 3 0 1 1-3-3h3m12 1a3 3 0 1 1-3-3h3',
  'M3 8h15l-4-4m4 4-4 4M21 16H6l4 4m-4-4 4-4',
  'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15M15 6v15',
  'M3 5h18v14H3zM9 5v14m6-14v14M6 5v7M12 5v7M18 5v7',
  'M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0M8 7q-5 5 0 10m8-10q5 5 0 10M5 4q-8 8 0 16M19 4q8 8 0 16',
  'M4 3v7l5 5h6l5-5V3l-5 4m-11-4 5 4m3 8v6m-3 0h6',
  'M3 4h18v16H3zM7 8h2m6 0h2M7 12h2m6 0h2M7 16h2m6 0h2',
  'M3 4v16M21 4v16M6 12h12m-9-3-3 3 3 3m6-6 3 3-3 3',
  'M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  'M2 5h20v7H2zM6 7v3m4-3v3m4-3v3m4-3v3M12 12v5q0 4 8 3',
  'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8',
  'M3 12h1m4 0h8m4 0h1M3 7h1m4 0h1m4 0h1M3 17h8m5 0h5',
  'M3 8l4-3h10l4 3 2 10-3 2-4-5H8l-4 5-3-2zM6 10h4m-2-2v4m8-1h.4m2-2h.4',
];
const keys = allKeys.filter(isPublished);
const times = allTimes.filter((_, idx) => isPublished(allKeys[idx]));
const icons = allIcons.filter((_, idx) => isPublished(allKeys[idx]));
const groupOf = (key) =>
  ['start', 'connect', 'welcome', 'eyes'].includes(key)
    ? 0
    : ['pixels', 'music'].includes(key)
      ? 1
      : ['motion', 'map', 'music-map', 'broadcast'].includes(key)
        ? 2
        : ['gripper', 'lights', 'distance', 'light', 'tracker', 'voice'].includes(key)
          ? 3
          : 4;
const group = (i) => groupOf(keys[i]);
const partMap = {
  map: 0,
  'music-map': 1,
  gripper: 2,
  lights: 3,
  distance: 4,
  light: 5,
  tracker: 6,
  voice: 7,
};
const pad = (i) => String(i).padStart(2, '0');
const svg = (d) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const arrow = svg('M4 12h16m-7-7 7 7-7 7'),
  go = svg('M5 19 19 5M6 5h13v13');
const escape = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const write = (f, s) => {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, s);
};
const output = 'dist';
const encode = (s) =>
  encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
function lessonURL(l, i) {
  return l + '/activities/' + keys[i] + '/index.html';
}
function pageLink(l, i) {
  return i === null ? l + '/index.html' : lessonURL(l, i);
}
const baseProject = fs.readFileSync('data/projects/welcome.ubp', 'utf8');
const blank =
  "projectName 'ByteDino'\n\nmodule main\nauthor ByteDino\nversion 1 0\ndescription ''\n\n" +
  baseProject.slice(baseProject.indexOf('\nmodule Dino\n'));
assert(!blank.includes('script 60 ') && blank.includes('module Dino\n'));
const blankURL = manifest.welcome.prefix + '#project=' + encode(blank);
function projectURL(k) {
  if (k === 'start') return blankURL;
  const code = fs.readFileSync('data/projects/' + k + '.ubp', 'utf8');
  assert(
    !/^module ['"]?(CoCube|NL_)/m.test(code) &&
      code.includes('module Dino\n') &&
      code.includes("module 'Dino Modules'"),
  );
  return manifest[k].prefix + '#project=' + encode(code);
}
const lessonLinks = keys.map(projectURL);
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output + '/projects', { recursive: true });
fs.cpSync('src', output, { recursive: true });
const activeProjects = keys.flatMap((k) => (k === 'start' ? [] : examples[k] ? Object.keys(examples[k]) : [k]));
for (const id of activeProjects) fs.cpSync('data/projects/' + id + '.ubp', output + '/projects/' + id + '.ubp');
write(
  output + '/index.html',
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ByteDino Wiki</title>
<script>const l=navigator.language.toLowerCase();location.replace((l.startsWith('zh')?'cn':l.startsWith('es')?'es':'en')+'/index.html'+location.search+location.hash)</script>
<main>ByteDino Wiki　${Object.entries(langs)
    .map(([l, n]) => `<a href="${l}/index.html">${n}</a>`)
    .join(' · ')}</main></html>`,
);
for (const [l, u] of Object.entries(ui)) {
  const g = guide[l];
  const tables = require('./data/tables')(l);
  const rows = fs
    .readFileSync('data/lessons/' + l + '.txt', 'utf8')
    .trim()
    .split(/\r?\n/)
    .map((line) => line.split('|').map(escape));
  assert.deepEqual(
    rows.map((r) => r[0]),
    Object.keys(programs),
  );
  const first = rows.shift();
  rows.splice(1, 0, first);
  rows.unshift(['start', ...g.intro]);
  const activeRows = rows.filter(([slug]) => isPublished(slug));
  const title = (i) => activeRows[i][1],
    part = (i) => (partMap[keys[i]] !== undefined ? u.parts[partMap[keys[i]]] : null);
  const no = (i) => u.sec + pad(i) + u.end;
  function frame(i, contents) {
    const root = i === null ? '../' : buildRelativeRootPath('activities/' + keys[i]);
    const link = (idx) => root + pageLink(l, idx);
    const href = pageLink(l, i),
      head = i === null ? u.brand : title(i);
    const open = (j, txt) =>
      `<a class="btn open" target="_blank" rel="noopener noreferrer" href="${lessonLinks[j]}">${txt} ${go}</a>`;
    const nav = `<nav aria-label="${u.menu}">${activeRows.map(([k, t], j) => `${group(j) !== group(j - 1) || !j ? `<h3>${u.groups[group(j)]}</h3>` : ''}<a href="${link(j)}" ${j === i ? 'aria-current="page"' : ''}><b>${pad(j)}</b> ${t}</a>`).join('')}</nav>`;
    const locale = `<details class="language"><summary aria-label="${u.language}">${svg('M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M2 12h20M12 2q-9 10 0 20q9-10 0-20')}${langs[l]}⌄</summary><div>${Object.entries(
      langs,
    )
      .map(
        ([code, name]) =>
          `<a hreflang="${langTag[code]}" href="${root + pageLink(code, i)}">${name} ${l === code ? '✓' : ''}</a>`,
      )
      .join('')}</div></details>`;
    write(
      output + '/' + href,
      `<!doctype html><html lang="${langTag[l]}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${head} · ByteDino Wiki</title><meta name="description" content="${i === null ? g.sub : activeRows[i][2]}">
  <link rel="icon" href="${root}dino.svg"><link rel="stylesheet" href="${root}theme.css"><script defer src="${root}page.js"></script></head>
  <body><a class="skip" href="#main">${u.jump}</a>
  <header><div class="wrap bar"><a class="brand" href="${link(null)}"><img src="${root}dino.svg" alt="">ByteDino <span>Wiki</span></a>
  <div class="tools">${locale}${open(0, 'MicroBlocks')}</div></div></header>
  <main class="wrap" id="main">${contents({ link, open, nav, root })}</main>
  <footer class="wrap"><span>${u.from} <a href="https://wiki.cocube.fun/${l}/">CoCube Wiki</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">${u.license}</a></span></footer>
  </body></html>`,
    );
  }
  frame(
    null,
    ({
      open,
      link,
      root,
    }) => `<section class="hero"><div><small>MICROBLOCKS　 /　 ${keys.length} ${u.count}</small>
 <h1>${g.lead}</h1><p>${g.sub}</p><a class="btn" href="${link(0)}">${g.first} ${arrow}</a><a class="connect" href="${link(1)}">${u.more} ↗</a></div>
 <img src="${root}hero-dino.webp" alt="ByteDino"></section>
 <div class="intro"><h2>${g.catalog}</h2><div class="filters">${[u.all, ...u.groups].map((s, j) => `<button data-filter="${j - 1}" aria-pressed="${!j}">${s}</button>`).join('')}</div></div>
 <section class="cards">${activeRows
   .map(
     ([k, t, summary], j) => `<a class="card g${group(j)}" href="${link(j)}" data-group="${group(j)}">
 <div class="cap"><span class="ico">${svg(icons[j])}</span><small>${u.groups[group(j)]}</small><strong>${pad(j)}</strong></div><h3>${t}</h3><p>${summary}</p>
 <div class="meta"><span>${times[j]} ${u.minutes}${part(j) ? ' · ' + part(j) : ''}</span>${arrow}</div></a>`,
   )
   .join('')}</section>
 <section class="guide"><div><h3>${u.title}</h3><p>${u.text}</p></div><a href="${link(1)}">${u.more} →</a></section>`,
  );
  activeRows.forEach(([key, t, summary, ...rest], i) => {
    assert.equal(rest.length, 0, key);
    frame(i, ({ open, link, nav, root }) => {
      const sourceDir = 'data/activities/' + key + '/locales/' + l + '/files/';
      const screen = fs.existsSync(sourceDir + 'editor.png');
      if (screen)
        write(output + '/' + l + '/activities/' + key + '/editor.png', fs.readFileSync(sourceDir + 'editor.png'));
      const prerequisite = `<p class="prereq">${g.need} <a href="${link(1)}">${g.guide} →</a></p>`;
      const custom =
        examples[key] &&
        (i === 1 ? '' : prerequisite) +
          renderLesson({
            key,
            locale: l,
            lesson(slug) {
              assert(keys.includes(slug));
              return link(keys.indexOf(slug));
            },
            image(id, index, alt) {
              const { file, script } = manifest[id].blocks[index];
              const png = fs.readFileSync('data/activities/' + id + '/locales/' + l + '/files/' + file);
              const name = id + '-' + file;
              write(output + '/' + l + '/activities/' + key + '/' + name, png);
              const w = png.readUInt32BE(16),
                h = png.readUInt32BE(20);
              return `<figure class="script"><img class="scriptImg" data-script="${encode(script)}" src="${name}" draggable="true" width="${w}" height="${h}" style="width:${Math.ceil(w * 0.35)}px" alt="${alt}"></figure>`;
            },
            reference(id, label, last) {
              return `<p class="actions" id="${last ? 'reference' : 'ref-' + id}">${g.ref}${l === 'cn' ? '：' : ': '}<a class="open" data-project="${id}" target="_blank" rel="noopener noreferrer" href="${projectURL(id)}">MicroBlocks — ${label}</a></p>`;
            },
          });
      const shot = screen
        ? `<figure class="capture"><img src="editor.png" width="1280" height="720" alt="${i === 1 ? g.connpic : g.fmt}" draggable="false"><figcaption>${i === 1 ? g.connpic : g.fmt}</figcaption></figure>`
        : '';
      const track =
        key === 'tracker'
          ? `<p class="sheet"><a href="${root}print/A4_track.pdf" download>${g.track} · PDF ↓</a>　${['circle', 'curve', 'rect'].map((f, n) => `<a href="${root}print/A4_track_${f}.png" download>${g.shapes[n]} ↓</a>`).join('　')}</p>`
          : '';
      const lesson = (
        i ? custom : require('marked').marked.parse(fs.readFileSync('data/lessons/' + l + '/start.md', 'utf8'))
      )
        .replace(/<p>\{\{(notes|morse|gestures|steer)\}\}<\/p>/g, (_, id) => tables[id])
        .replace('<p>{{blank}}</p>', () => `<p class="inline">${open(0, g.tools)}</p>`)
        .replace('<p>{{screen}}</p>', () => shot)
        .replace(
          '<p>{{maze}}</p>',
          () =>
            `<figure class="maze"><img src="${root}materials/comap.webp" width="1280" height="886" alt="ByteDino · ${u.parts[0]}" draggable="false"></figure>`,
        )
        .replace(
          '<p>{{modules}}</p>',
          () =>
            `<div class="modules">${[
              ['gripper', 'gripper', 2],
              ['lights', 'NeoPixel', 3],
              ['distance', 'ToF', 4],
              ['light', 'dlight', 5],
              ['tracker', 'line_tracker', 6],
              ['voice', 'ASR', 7],
            ]
              .filter(([slug]) => isPublished(slug))
              .map(
                ([slug, id, pIdx]) =>
                  `<a href="${link(keys.indexOf(slug))}"><img src="${root}materials/${id}.png" width="112" height="112" alt="" draggable="false">${u.parts[pIdx]}</a>`,
              )
              .join('')}</div>`,
        )
        .replace('<p>{{tracks}}</p>', () => track)
        .replace(
          '<p>{{apps}}</p>',
          () =>
            `<div class="apps">${['cocube-android', 'cocube-ios', 'cocube-harmonyos'].map((id, idx) => `<figure><img src="${root}materials/${id}.png" width="180" height="180" alt="${g.apps[idx]}" draggable="false"><figcaption>${g.apps[idx]}</figcaption></figure>`).join('')}</div>`,
        )
        .replace(
          /<p>\{\{photo:([a-z0-9._-]+)\|([^<]+)\}\}<\/p>/g,
          (_, file, cap) => {
            assert(fs.existsSync('src/materials/' + file), 'Missing photo: ' + file);
            return `<figure class="photo"><img src="${root}materials/${file}" alt="${escape(cap)}" draggable="false"><figcaption>${cap}</figcaption></figure>`;
          },
        )
        .replace(
          /<p>\{\{video:([a-z0-9._-]+)\|([^<]+)\}\}<\/p>/g,
          (_, file, cap) => {
            assert(fs.existsSync('src/media/' + file), 'Missing video: ' + file);
            const poster = file.replace(/\.mp4$/, '.webp');
            assert(fs.existsSync('src/media/' + poster), 'Missing video poster: ' + poster);
            return `<figure class="demo-video"><video src="${root}media/${file}" poster="${root}media/${poster}" controls playsinline preload="none"></video><figcaption>${cap}</figcaption></figure>`;
          },
        )
        .replace(
          '<p>{{commands}}</p>',
          () =>
            `<details class="commands"><summary>${g.commands}</summary>${require('marked').marked.parse(fs.readFileSync(l === 'cn' ? 'data/asr.md' : 'data/asr-' + l + '.md', 'utf8'))}</details>`,
        );
      return `<div class="layout"><details class="mobile"><summary>☰　${u.menu} · ${no(i)}</summary>${nav}</details><aside>${nav}</aside>
   <article class="g${group(i)}"><div class="crumb"><a href="${link(null)}">${u.home}</a>　/　${u.groups[group(i)]}　/　${pad(i)}${i ? `<button hidden data-copy-lesson="${g.copy}" data-copied="${g.copied}">${g.copy}</button>` : ''}</div>
   <div class="title"><span class="ico">${svg(icons[i])}</span><h1>${t}</h1></div>
   <p class="summary">${summary}</p><div class="needs" aria-label="${g.gear}"><span>◷　${times[i]} ${u.minutes}</span><span>${u.device}</span>${part(i) ? `<span>+ ${part(i)}</span>` : ''}${g.materials[key] ? `<span>+ ${g.materials[key]}</span>` : ''}</div>
   ${group(i) === 3 && key !== 'gripper' ? `<p class="warning">${g.extra}</p>` : ''}
   ${i ? lesson : `<div class="tutorial">${lesson}</div>`}
   <div class="pager"><a href="${link(i ? i - 1 : null)}"><small>← ${u.prev}</small>${i ? title(i - 1) : u.home}</a>
   <a href="${link(i === keys.length - 1 ? null : i + 1)}"><small>${i === keys.length - 1 ? u.home : u.next} →</small>${i === keys.length - 1 ? u.gallery : title(i + 1)}</a></div>
   </article></div>`;
    });
  });
}
console.log('Generated', Object.keys(manifest).length, 'projects,', Object.keys(ui).length, 'locales.');
