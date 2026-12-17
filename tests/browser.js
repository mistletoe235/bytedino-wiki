const { chromium } = require('playwright'),
  assert = require('assert/strict'),
  serve = require('../tools/http'),
  fs = require('fs');
const { isPublished } = require('../data/publish');
const keys = ['start', ...Object.keys(require('../data/scripts'))].filter(isPublished);
const addonCount = ['gripper', 'lights', 'distance', 'light', 'tracker', 'voice'].filter(isPublished).length;
(async () => {
  const { url, server } = await serve('dist');
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    fs.mkdirSync('.qa', { recursive: true });
    const errors = [];
    for (const [width, height] of [
      [1440, 960],
      [390, 844],
      [844, 390],
      [320, 640],
    ]) {
      const p = await b.newPage({ viewport: { width, height }, locale: 'zh-CN', hasTouch: width < 1000 });
      p.on('pageerror', (e) => errors.push(e.message));
      p.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url().slice(0, 90));
      });
      await p.goto(url + '/');
      await p.waitForURL('**/cn/index.html');
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: '.qa/home-' + width + '.png' });
      for (const lang of ['cn', 'en', 'es']) {
        await p.goto(url + '/' + lang + '/index.html');
        assert.deepEqual(
          await p
            .locator('.card')
            .evaluateAll((nodes) => nodes.slice(0, 3).map((el) => el.getAttribute('href').split('/').at(-2))),
          ['start', 'connect', 'welcome'],
        );
        await p.locator('[data-filter="3"]').click();
        assert.equal(await p.locator('.card:visible').count(), addonCount);
        await p.locator('[data-filter="-1"]').click();
        assert.equal(await p.locator('.card:visible').count(), keys.length);
        const subset = keys;
        for (const key of subset) {
          await p.goto(url + '/' + lang + '/activities/' + key + '/index.html');
          if (key === 'voice') {
            await p.locator('.commands summary').click();
            assert.equal(await p.locator('.commands tbody tr').count(), 138);
          }
          if (key === 'connect') {
            assert.equal(await p.locator('.inline .open').count(), 1);
            assert.equal(await p.locator('.capture img').count(), 1);
          }
          if (key === 'start') assert.equal(await p.locator('.modules a').count(), addonCount);
          const good = await p.evaluate(async () => {
            await document.fonts.ready;
            await Promise.all([...document.images].map((im) => im.decode()));
            return (
              document.documentElement.scrollWidth <= innerWidth + 1 &&
              [...document.images].every(
                (im) => im.naturalWidth && im.getBoundingClientRect().right <= innerWidth + 1,
              )
            );
          });
          assert(good, [width, lang, key].join(' '));
          if (['music', 'map', 'voice', 'start'].includes(key) && lang === 'cn' && width === 390) {
            const target = { music: 'table', map: '.maze', voice: '.commands', start: '.modules' }[key];
            await p.locator(target).evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - 150));
            await p.screenshot({ path: '.qa/lesson-review-' + key + '.png' });
          }
          if (key === 'distance' && lang === 'cn')
            await p.screenshot({ path: '.qa/lesson-' + width + '.png', fullPage: width === 390 });
        }
        const small = width <= 780 || height <= 500;
        if (small) {
          const toggle = p.locator('.mobile summary');
          await toggle.click();
          await p.locator('.mobile nav a').last().scrollIntoViewIfNeeded();
          assert(
            await toggle.evaluate(
              (el) =>
                el.getBoundingClientRect().top >=
                document.querySelector('header').getBoundingClientRect().bottom - 1,
            ),
          );
          await toggle.click();
          assert.equal(await p.locator('.mobile nav').isVisible(), false);
        }
        await p.locator('.language summary').click();
        await p.locator('[hreflang="en"]').click();
        await p.waitForURL('**/en/activities/' + subset.at(-1) + '/index.html');
        const reference = p.locator('#reference a.open');
        assert(await reference.isVisible());
        assert((await reference.getAttribute('href')).includes('#project='));
        assert.equal(await p.locator('#reference button, #reference [download], .step [download]').count(), 0);
        assert(await reference.evaluate((el) => el.parentElement.scrollWidth <= el.parentElement.clientWidth));
      }
      console.log('PASS layout, locale routing, menus and reference links', width, height);
      await p.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
