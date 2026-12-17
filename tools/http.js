const http = require('node:http'),
  fs = require('node:fs'),
  path = require('node:path');
const types = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript',
  css: 'text/css',
  svg: 'image/svg+xml',
  png: 'image/png',
  woff2: 'font/woff2',
  json: 'application/json',
  ubp: 'application/octet-stream',
  wasm: 'application/wasm',
};
module.exports = function serve(root, port = 0) {
  root = fs.realpathSync(root);
  const server = http.createServer((req, res) => {
    try {
      const u = new URL(req.url, 'http://localhost'),
        item = path.resolve(root, '.' + decodeURIComponent(u.pathname));
      if (item !== root && !item.startsWith(root + path.sep)) throw Error();
      let f = fs.realpathSync(item);
      if (f !== root && !f.startsWith(root + path.sep)) throw Error();
      if (fs.statSync(f).isDirectory()) {
        if (!u.pathname.endsWith('/')) {
          res.writeHead(301, { Location: u.pathname + '/' + u.search });
          return res.end();
        }
        f = path.join(f, 'index.html');
      }
      if (!fs.statSync(f).isFile()) throw Error();
      res.writeHead(200, {
        'Content-Type': types[f.split('.').pop()] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      fs.createReadStream(f).pipe(res);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });
  return new Promise((resolve, reject) =>
    server
      .once('error', reject)
      .listen(port, '127.0.0.1', () => resolve({ server, url: 'http://127.0.0.1:' + server.address().port })),
  );
};
