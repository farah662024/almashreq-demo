#!/usr/bin/env node
/*
 * Al Mashreq Trading — sales & orders system.
 * Zero-dependency Node server: serves the app and stores its data in data.json.
 *
 *   node server.js                 → http://localhost:3000
 *   PORT=8080 node server.js
 *   APP_PASSWORD=secret node server.js   → asks for that password (HTTP Basic auth)
 *   DATA_FILE=/var/lib/almashreq/data.json node server.js
 */
const http = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, 'data.json');
const PASSWORD = process.env.APP_PASSWORD || '';
const MAX_BODY = 4 * 1024 * 1024;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
};

function authorized(req) {
  if (!PASSWORD) return true;
  const header = req.headers.authorization || '';
  if (!header.startsWith('Basic ')) return false;
  const [, supplied] = Buffer.from(header.slice(6), 'base64').toString('utf8').split(':');
  const a = Buffer.from(String(supplied || ''));
  const b = Buffer.from(PASSWORD);
  return a.length === b.length && require('node:crypto').timingSafeEqual(a, b);
}

async function readData() {
  try {
    const raw = await fsp.readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

async function writeData(obj) {
  const tmp = `${DATA_FILE}.${process.pid}.tmp`;
  await fsp.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fsp.writeFile(tmp, JSON.stringify(obj, null, 1), 'utf8');
  await fsp.rename(tmp, DATA_FILE);
}

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

function serveStatic(req, res, urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  const rel = clean === '/' ? '/index.html' : clean;
  const filePath = path.join(PUBLIC_DIR, rel);
  if (!filePath.startsWith(PUBLIC_DIR)) return send(res, 403, 'Forbidden', 'text/plain');
  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) {
      // single-page app: unknown paths fall back to index.html
      const index = path.join(PUBLIC_DIR, 'index.html');
      return fs.readFile(index, (e2, buf) => (e2 ? send(res, 404, 'Not found', 'text/plain') : send(res, 200, buf, MIME['.html'])));
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-store' : 'public, max-age=3600',
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (!authorized(req)) {
      res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Al Mashreq", charset="UTF-8"' });
      return res.end('Authentication required');
    }
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (url.pathname === '/api/state') {
      if (req.method === 'GET') {
        const data = await readData();
        if (!data) return send(res, 404, JSON.stringify({ error: 'no-data' }));
        return send(res, 200, JSON.stringify(data));
      }
      if (req.method === 'POST') {
        let size = 0;
        const chunks = [];
        for await (const chunk of req) {
          size += chunk.length;
          if (size > MAX_BODY) { res.writeHead(413); return res.end('Payload too large'); }
          chunks.push(chunk);
        }
        let parsed;
        try { parsed = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
        catch (e) { return send(res, 400, JSON.stringify({ error: 'bad-json' })); }
        if (!parsed || !Array.isArray(parsed.orders) || !Array.isArray(parsed.customers)) {
          return send(res, 400, JSON.stringify({ error: 'bad-shape' }));
        }
        await writeData(parsed);
        return send(res, 200, JSON.stringify({ ok: true }));
      }
      res.writeHead(405, { Allow: 'GET, POST' });
      return res.end();
    }

    if (url.pathname === '/api/health') return send(res, 200, JSON.stringify({ ok: true }));
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed', 'text/plain');
    return serveStatic(req, res, url.pathname);
  } catch (err) {
    console.error(err);
    return send(res, 500, JSON.stringify({ error: 'server-error' }));
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Al Mashreq system running on http://${HOST}:${PORT}`);
  console.log(`Data file: ${DATA_FILE}${PASSWORD ? ' · password protection ON' : ''}`);
});
