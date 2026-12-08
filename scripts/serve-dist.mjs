// static server for the production build, so service worker and offline checks run without nginx
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const root = path.join(import.meta.dirname, '../dist/web/browser');
const port = Number(process.argv[2] ?? 4401);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
};

http
  .createServer((req, res) => {
    let file = root;
    try {
      file = path.join(root, decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname));
    } catch {
      // a malformed URL falls back to index.html instead of stopping the server
    }
    const found = file.startsWith(root + path.sep) && fs.statSync(file, { throwIfNoEntry: false })?.isFile();
    const target = found ? file : path.join(root, 'index.html');
    res.writeHead(200, { 'Content-Type': types[path.extname(target)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(target).pipe(res);
  })
  .listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
