// Exercise actual Wiki links against the local build of the deployed editor.
// No remote code, physical robot or editor preferences from the user's profile.
const { chromium } = require('playwright'),
  fs = require('fs'),
  assert = require('assert/strict');
const examples = require('../data/examples');
const serve = require('../tools/http'),
  manifest = require('../data/manifest.json');
(async () => {
  fs.mkdirSync('.qa', { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const wiki = await serve('dist'),
    ide = await serve(process.env.DINO_IDE || '../../electron/CoCube-Azure-Gzip-Preview/dist/azure-web');
  try {
    await Promise.all(
      Object.entries({ cn: 'zh-chs', en: 'en', es: 'es' }).map(async ([lang, locale]) => {
        const context = await browser.newContext({
          serviceWorkers: 'block',
          locale: lang === 'cn' ? 'zh-CN' : lang,
        });
        await context.addInitScript((locale) => {
          if (location.origin === 'https://cocube.fun' && window === top)
            localStorage.setItem('user-prefs', JSON.stringify({ locale, versionCheckOnStartup: false }));
        }, locale);
        await context.route('**/*', async (r) => {
          const u = new URL(r.request().url());
          if (u.origin === wiki.url) return r.continue();
          if (u.origin !== 'https://cocube.fun') return r.abort();
          const res = await r.fetch({ url: ide.url + u.pathname + u.search });
          await r.fulfill({ response: res });
        });
        const page = await context.newPage();
        const errors = [];
        context.on('page', (p) => p.on('pageerror', (e) => errors.push(e.message)));
        for (const [key, lesson] of Object.entries({ blank: { blocks: [] }, ...manifest })) {
          const slug = Object.keys(examples).find((k) => examples[k][key]) || key;
          await page.goto(
            wiki.url + '/' + lang + '/activities/' + (key === 'blank' ? 'connect' : slug) + '/index.html',
          );
          const next = context.waitForEvent('page');
          await page
            .locator(
              key === 'blank'
                ? 'header .open'
                : examples[slug]
                  ? '[data-project="' + key + '"]'
                  : '.actions .open',
            )
            .click();
          const p = await next;
          // An earlier test tab can leave an autosave. Only dismiss known
          // example prompts in this disposable test context, never in user data.
          await p.waitForFunction(() => window.CoCubeMB3Ready || document.querySelector('win-.--confirm'));
          const prompt = p.locator('win-.--confirm');
          if (await prompt.count()) {
            assert.match(await prompt.innerText(), /ByteDino/);
            await prompt.locator('.window__buttons button').last().click();
            console.log('RESTORE prompt declined', lang, key);
          }
          await p
            .waitForFunction((l) => window.CoCubeMB3Ready && GetText.currentLocale === l, locale, {
              timeout: 12000,
            })
            .catch(async (e) => {
              console.error(
                lang,
                key,
                errors,
                await p.evaluate(() => [
                  location.pathname,
                  location.hash.length,
                  window.CoCubeMB3Ready,
                  typeof GetText === 'object' ? GetText.currentLocale : '?',
                  document.body.innerText.slice(-420),
                ]),
              );
              throw e;
            });
          const result = await p.evaluate(() => {
            const e = MB_editor;
            return {
              name: e.projectName,
              bounds: e.project.allScripts().map((b) => {
                const r = b.fullBounds();
                return [r.left(), r.top(), r.right(), r.bottom()];
              }),
              libs: [...e.project.libraries.keys()].sort(),
              blocks: e.project.allScripts().map((b) => b.selector),
              notifications: [...document.querySelectorAll('win-')].map((w) => w.innerText.slice(0, 100)),
              es: GetText.localize('show pixel eyes _'),
              modules: GetText.localize('Dino Modules'),
            };
          });
          assert.equal(result.name, key === 'blank' ? 'ByteDino' : 'ByteDino-' + key);
          if (examples[slug]) {
            for (const [i, a] of result.bounds.entries()) {
              for (const b of result.bounds.slice(i + 1))
                assert(
                  a[2] <= b[0] || b[2] <= a[0] || a[3] <= b[1] || b[3] <= a[1],
                  [lang, key, 'overlapping stacks', a, b].join(' '),
                );
            }
          }
          assert.deepEqual(result.libs, [
            'Dino',
            'Dino Modules',
            'Gesture (PAJ7620)',
            'LED Display',
            ...(key.startsWith('lights-') ? ['NeoPixel'] : []),
            'TFT',
            'Tone',
          ]);
          assert.deepEqual(
            result.blocks,
            lesson.blocks.map((b) => b.selector),
            key,
          );
          assert.deepEqual(result.notifications, []);
          if (lang === 'es') {
            assert.equal(result.es, 'muestra ojos de píxeles _');
            assert.equal(result.modules, 'Módulos ByteDino');
          }
          if (['welcome', 'blank'].includes(key)) {
            await p.waitForFunction(() => {
              const el = document.querySelector('.app-preloader');
              return !el || getComputedStyle(el).opacity === '0' || el.hidden;
            });
            if (key === 'blank') await p.locator('.top-bar__controls-connect').click();
            if (key === 'blank') await p.locator('#menu-connection').waitFor();
            await p.waitForTimeout(300);
            const imageKey = key === 'blank' ? 'connect' : key;
            const capture = await p.screenshot({ path: '.qa/ide-' + lang + '-' + imageKey + '.png' });
            if (process.argv.includes('--screens'))
              fs.writeFileSync('data/activities/' + imageKey + '/locales/' + lang + '/files/editor.png', capture);
          }
          console.log('PASS', lang, key, result.blocks.length);
          await p.close();
        }
        assert.deepEqual(errors, []);
        await context.close();
      }),
    );
  } finally {
    await browser.close();
    wiki.server.close();
    ide.server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
