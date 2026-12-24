// Batch Plant Trainer - standalone installable training app (PWA).
// Single page, zero dependencies. Serves index.html plus the PWA shell
// (manifest, service worker, icons); all logic is client-side.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const ASSETS = {
  '/manifest.webmanifest': 'application/manifest+json',
  '/sw.js': 'text/javascript; charset=utf-8',
  '/icon-192.png': 'image/png',
  '/icon-512.png': 'image/png',
  '/icon-maskable-512.png': 'image/png',
  '/apple-touch-icon.png': 'image/png'
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, app: 'batch-plant-trainer' }));
    return;
  }
  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8'));
    return;
  }
  if (req.method === 'GET' && ASSETS[url.pathname]) {
    const file = path.join(__dirname, url.pathname.slice(1));
    if (fs.existsSync(file)) {
      res.writeHead(200, { 'Content-Type': ASSETS[url.pathname], 'Cache-Control': 'no-cache' });
      res.end(fs.readFileSync(file));
      return;
    }
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found.');
});

server.listen(PORT, () => console.log('Batch Plant Trainer listening on ' + PORT));
