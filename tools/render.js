// Run the shipped JS IDE's script exporter in isolated, offline browser contexts.
// Like tools/reference/renderLocalizedScriptImages.gp: same scripts, per-locale labels at 200%.
const { chromium } = require('playwright'),
  fs = require('node:fs'),
  assert = require('node:assert/strict');
const lessons = {
    ...require('../data/scripts'),
    ...Object.assign({}, ...Object.values(require('../data/examples'))),
  },
  serve = require('./http');
const root = process.env.DINO_IDE || '../../electron/CoCube-Azure-Gzip-Preview/dist/azure-web';
const locales = { cn: 'zh-chs', en: 'en', es: 'es' };
const save = (path, data) => {
  fs.mkdirSync(require('path').dirname(path), { recursive: true });
  fs.writeFileSync(path, data);
};
(async () => {
  const { server, url } = await serve(root);
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const manifest = {};
    for (const [lang, locale] of Object.entries(locales)) {
      const p = await browser.newPage({
        viewport: { width: 1500, height: 1000 },
        serviceWorkers: 'block',
        locale: lang === 'cn' ? 'zh-CN' : lang,
      });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.route('**/*', (r) =>
        r
          .request()
          .url()
          .startsWith(url + '/')
          ? r.continue()
          : r.abort(),
      );
      await p.addInitScript((locale) => {
        localStorage.setItem('user-prefs', JSON.stringify({ locale, versionCheckOnStartup: false }));
      }, locale);
      await p.goto(url + '/mb3-alpha/purejs.html');
      await p.waitForFunction((l) => window.CoCubeMB3Ready && GetText.currentLocale === l, locale);
      if (lang === 'es')
        await p.evaluate(() => {
          for (const key of [
            'show pixel eyes _',
            'sleepy',
            'Dino gesture',
            'Dino Modules',
            'Dino strip _ LEDs signal on _',
          ]) {
            const label = GetText.localize(key);
            if (!label || label === key || label === 'ByteDino Modules')
              throw Error('Missing IDE Spanish translation: ' + key);
          }
        });
      const templates = await p.evaluate(async () => {
        const e = MB_editor;
        e.confirm = async () => true;
        e.canReplaceCurrentProject = async () => true;
        e.inform = (t) => {
          throw Error('IDE: ' + t);
        };
        await e.importEmbeddedLibrary('Dino', []);
        const keep = ['Dino', 'Dino Modules', 'TFT', 'LED Display', 'Tone'];
        for (const name of [...e.project.libraries.keys()])
          if (!keep.includes(name)) e.project.removeLibraryNamed(name);
        if (!keep.every((name) => e.project.libraryNamed(name))) throw Error('Dino dependencies missing');
        await document.fonts.ready;
        const base = e.project.codeString().slice(e.project.codeString().indexOf('\nmodule Dino\n'));
        await e.importEmbeddedLibrary('NeoPixel', []);
        const neo = e.project.codeString().slice(e.project.codeString().indexOf('\nmodule Dino\n'));
        if (!neo.includes('module NeoPixel ')) throw Error('NeoPixel library missing');
        return { base, neo };
      });
      assert(templates.base.startsWith('\nmodule Dino'));
      for (const [key, stacks] of Object.entries(lessons)) {
        const template = key.startsWith('lights-') ? templates.neo : templates.base;
        let top = 30;
        const positions = {
          pixels: [
            [24, 24],
            [310, 40],
          ],
          'pixels-first': [
            [24, 24],
            [205, 35],
            [205, 95],
            [205, 155],
            [24, 230],
          ],
          motion: [
            [24, 18],
            [24, 98],
            [24, 160],
            [24, 305],
            [24, 450],
          ],
          broadcast: [
            [16, 12],
            [440, 22],
            [16, 356],
            [16, 500],
          ],
          'broadcast-truck': [
            [24, 24],
            [24, 155],
            [24, 300],
          ],
          'broadcast-keyboard': [
            [24, 24],
            [24, 140],
            [24, 256],
            [24, 372],
            [24, 488],
            [24, 604],
            [24, 720],
            [24, 836],
            [24, 952],
            [24, 1068],
          ],
          'map-replay': [
            [24, 24],
            [24, 420],
            [24, 620],
          ],
          'morse-read': [
            [24, 24],
            [24, 280],
            [24, 820],
          ],
        };
        const globals = {
          'map-replay': 'variables list_x list_y num\n\n',
          'morse-read': 'variables buff codes letters\n\n',
        };
        const gp = stacks
          .map((s, index) => {
            const [left, y] = positions[key]?.[index] || [60, top];
            top += 55 + s.split('\n').length * 44;
            return 'script ' + left + ' ' + y + ' ' + (s.startsWith('(') ? s : '{\n' + s + '\n}') + '\n';
          })
          .join('\n');
        const file =
          "projectName 'ByteDino-" +
          key +
          "'\n\nmodule main\nauthor ByteDino\nversion 1 0\ndescription ''\n" +
          (globals[key] || '\n') +
          gp +
          '\n' +
          template;
        const output = await p.evaluate(
          async ({ key, file, count }) => {
            const e = MB_editor;
            await e.openProjectFromString(file, 'ByteDino-' + key + '.ubp', false);
            e.updateProject();
            const blocks = e.project.allScripts();
            if (blocks.length !== count || e.project.libraryNamed('CoCube'))
              throw Error(key + ' bad project ' + blocks.length);
            e.exportedScriptScale = 2;
            const output = [];
            const serialize = (b) => b.codeString(0).trim();
            for (const b of blocks) {
              const compiler = new MB_Compiler(e.project, e.codeManager);
              if (!compiler.instructionsFor(b).length) throw Error('empty program ' + key);
              let bytes;
              e.saveDataAsFile = (data) => {
                bytes = data;
              };
              e.exportScriptImage(b);
              const script = MB_ScriptPicture.getScriptText(bytes);
              if (!script?.startsWith('GP Script') || /depends[^\n]*'CoCube/.test(script))
                throw Error('wrong metadata ' + key);
              let str = '';
              for (let n = 0; n < bytes.length; n += 8192) str += String.fromCharCode(...bytes.slice(n, n + 8192));
              output.push({ image: btoa(str), selector: b.selector, script, code: serialize(b) });
            }
            const link = e.projectURL('https://cocube.fun/blocks/');
            const project = MB_ScriptExchange.fromURL(link).text;
            if (!MB_ScriptExchange.isCompleteProject(project)) throw Error('bad link');
            await e.openProjectFromString(project, 'test.ubp', false);
            if (
              JSON.stringify(e.project.allScripts().map(serialize)) !== JSON.stringify(output.map((o) => o.code))
            )
              throw Error('roundtrip ' + key);
            e.removeAllScripts();
            e.updateProject();
            for (const o of output) {
              await e.importFromPNG(Uint8Array.from(atob(o.image), (v) => v.charCodeAt(0)));
              if (!e.project.allScripts().some((b) => serialize(b) === o.code))
                throw Error(key + ' PNG mismatch ' + o.script);
            }
            return { output, project, link };
          },
          { key, file, count: stacks.length },
        );
        if (lang === 'cn') {
          save('data/projects/' + key + '.ubp', output.project);
          manifest[key] = { prefix: output.link.split('#')[0], blocks: [] };
        } else
          assert.equal(
            output.project,
            fs.readFileSync('data/projects/' + key + '.ubp', 'utf8'),
            key + ' language altered program',
          );
        output.output.forEach(({ image, selector, script }, i) => {
          const bytes = Buffer.from(image, 'base64'),
            file = 'scriptImage' + (i + 1) + '.png';
          save('data/activities/' + key + '/locales/' + lang + '/files/' + file, bytes);
          if (lang === 'cn') manifest[key].blocks.push({ file, selector, script });
          else assert.equal(script, manifest[key].blocks[i].script);
        });
        console.log(lang, key, output.output.map((x) => x.selector).join(' / '));
      }
      assert.deepEqual(errors, []);
      await p.close();
    }
    save('data/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
