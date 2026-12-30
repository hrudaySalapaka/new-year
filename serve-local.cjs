const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const page = path.join(__dirname, '3D Cake Cut (1).html');
const assets = new Map([
  ['/public/new-year-cover.jpeg', {
    file: path.join(__dirname, 'public', 'new-year-cover.jpeg'),
    contentType: 'image/jpeg',
  }],
  ['/public/new-year-family.jpeg', {
    file: path.join(__dirname, 'public', 'new-year-family.jpeg'),
    contentType: 'image/jpeg',
  }],
  ['/public/WhatsApp Video 2026-12-30 at 6.59.06 PM.mp4', {
    file: path.join(__dirname, 'public', 'WhatsApp Video 2026-12-30 at 6.59.06 PM.mp4'),
    contentType: 'video/mp4',
  }],
]);

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
  const asset = assets.get(pathname);

  if (pathname === '/' || pathname === '/index.html') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(page).pipe(response);
    return;
  }

  if (asset) {
    response.writeHead(200, { 'Content-Type': asset.contentType });
    fs.createReadStream(asset.file).pipe(response);
    return;
  }

  response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end('Not found');
});

server.listen(8000, '127.0.0.1', () => {
  console.log('Serving the app at http://127.0.0.1:8000');
});
