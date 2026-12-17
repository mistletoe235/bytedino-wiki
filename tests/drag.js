const { chromium } = require('playwright'),
  assert = require('assert/strict'),
  serve = require('../tools/http');
const source = require('../data/manifest.json');
const examples = require('../data/examples');
const { isPublished } = require('../data/publish');
const manifest = Object.fromEntries(
  Object.keys(require('../data/scripts'))
    .filter(isPublished)
    .map((key) => [
      key,
      {
        blocks: examples[key] ? Object.keys(examples[key]).flatMap((id) => source[id].blocks) : source[key].blocks,
      },
    ]),
);
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const w = await serve('dist'),
    ide = await serve(process.env.DINO_IDE || '../../electron/CoCube-Azure-Gzip-Preview/dist/azure-web');
  try {
    for (const [lang, locale] of Object.entries({ cn: 'zh-chs', en: 'en', es: 'es' })) {
      const context = await b.newContext({ viewport: { width: 1280, height: 880 }, serviceWorkers: 'block' });
      const p = await context.newPage(),
        target = await context.newPage();
      const errs = [];
      for (const tab of [p, target]) tab.on('pageerror', (e) => errs.push(e.message));
      await target.addInitScript(
        (l) => localStorage.setItem('user-prefs', JSON.stringify({ locale: l, versionCheckOnStartup: false })),
        locale,
      );
      await p.goto(w.url + '/' + lang + '/activities/connect/index.html');
      const blank = await p.locator('header .open').getAttribute('href');
      assert(!decodeURIComponent(blank).includes('\nscript '));
      await target.goto(ide.url + '/mb3-alpha/purejs.html#' + blank.split('#')[1]);
      await target.waitForFunction(
        () => window.CoCubeMB3Ready && document.elementFromPoint(800, 350) === world.worldCanvas,
        null,
        { timeout: 12000 },
      );
      assert.deepEqual(
        await target.evaluate(() => [
          MB_editor.project.allScripts().length,
          !!MB_editor.project.libraryNamed('Dino'),
          !!MB_editor.project.libraryNamed('CoCube'),
        ]),
        [0, true, false],
      );
      const src = await context.newCDPSession(p),
        dest = await context.newCDPSession(target);
      await src.send('Input.setInterceptDrags', { enabled: true });
      let count = 0;
      for (const key of Object.keys(manifest)) {
        for (const idx of manifest[key].blocks.keys()) {
          await p.bringToFront();
          await p.goto(w.url + '/' + lang + '/activities/' + key + '/index.html');
          const locator = p.locator('.scriptImg').nth(idx);
          // Tall programs extend past both viewport edges if centred.
          await locator.evaluate((e) => {
            e.scrollIntoView({ block: 'center' });
            if (e.getBoundingClientRect().top < 110) window.scrollBy(0, e.getBoundingClientRect().top - 110);
          });
          assert(
            await locator.evaluate((e) => {
              const r = e.getBoundingClientRect();
              return document.elementFromPoint(r.left + 16, r.top + 16) === e;
            }),
            [lang, key, idx, 'drag origin outside image'],
          );
          const box = await locator.boundingBox();
          const drag = new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error('Drag did not begin')), 4000);
            src.once('Input.dragIntercepted', (event) => {
              clearTimeout(timer);
              resolve(event.data);
            });
          });
          const mouse = (type, dx, pressed) =>
            src.send('Input.dispatchMouseEvent', {
              type,
              x: box.x + dx,
              y: box.y + 16,
              button: pressed ? 'left' : 'none',
              buttons: pressed ? 1 : 0,
              clickCount: 1,
            });
          await mouse('mouseMoved', 16, false);
          await mouse('mousePressed', 16, true);
          await mouse('mouseMoved', 30, true);
          await mouse('mouseMoved', 60, true);
          const data = await drag;
          await mouse('mouseReleased', 60, false);
          const uri = data.items.find((item) => item.mimeType === 'text/uri-list');
          assert.equal(
            decodeURIComponent(uri.data.trim().split('#scripts=')[1]),
            manifest[key].blocks[idx].script,
          );
          await target.bringToFront();
          for (const type of ['dragEnter', 'dragOver', 'drop'])
            await dest.send('Input.dispatchDragEvent', { type, x: 800, y: 350, data });
          await target.waitForFunction((n) => MB_editor.project.allScripts().length === n, ++count, {
            timeout: 6000,
          });
          assert.equal(
            await target.evaluate(() => MB_editor.project.allScripts().at(-1).selector),
            manifest[key].blocks[idx].selector,
          );
          assert.deepEqual(errs, []);
          console.log('PASS mouse drag', lang, key, idx + 1, count);
        }
      }
      await context.close();
    }
  } finally {
    await b.close();
    w.server.close();
    ide.server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
