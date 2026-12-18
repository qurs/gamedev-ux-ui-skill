import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const BATTLES_DIR = path.join(__dirname, 'battles');
const CALIBRATION_FILE = path.join(DATA_DIR, 'calibration-results.json');
const BATTLE_RESULTS_FILE = path.join(DATA_DIR, 'battle-results.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(BATTLES_DIR, { recursive: true });
}

async function readJsonSafe(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function writeJsonAtomic(filePath, data) {
  const tmp = `${filePath}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tmp, filePath);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf-8');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

async function listBattlePacks() {
  await ensureDirs();
  const entries = await fs.readdir(BATTLES_DIR, { withFileTypes: true });
  const packs = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const manifestPath = path.join(BATTLES_DIR, entry.name, 'manifest.json');
    const manifest = await readJsonSafe(manifestPath, null);
    if (manifest && Array.isArray(manifest.matches)) {
      packs.push({ id: entry.name, ...manifest });
    }
  }
  packs.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  return packs;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, { ok: true, time: new Date().toISOString() });
    }

    if (pathname === '/api/calibration/state' && req.method === 'GET') {
      await ensureDirs();
      const state = await readJsonSafe(CALIBRATION_FILE, null);
      return sendJson(res, 200, { exists: Boolean(state), state });
    }

    if (pathname === '/api/calibration/save' && req.method === 'POST') {
      await ensureDirs();
      const raw = await readBody(req);
      const payload = JSON.parse(raw);
      payload.updatedAt = new Date().toISOString();
      await writeJsonAtomic(CALIBRATION_FILE, payload);
      return sendJson(res, 200, { ok: true, savedAt: payload.updatedAt });
    }

    if (pathname === '/api/calibration/reset' && req.method === 'POST') {
      await ensureDirs();
      try {
        const archiveName = `calibration-archive-${Date.now()}.json`;
        const existing = await readJsonSafe(CALIBRATION_FILE, null);
        if (existing) {
          await writeJsonAtomic(path.join(DATA_DIR, archiveName), existing);
          await fs.unlink(CALIBRATION_FILE);
        }
      } catch {
        // ignore if nothing to reset
      }
      return sendJson(res, 200, { ok: true });
    }

    if (pathname === '/api/battles' && req.method === 'GET') {
      const packs = await listBattlePacks();
      const results = await readJsonSafe(BATTLE_RESULTS_FILE, {});
      return sendJson(res, 200, { packs, results });
    }

    if (pathname === '/api/battles/save' && req.method === 'POST') {
      await ensureDirs();
      const raw = await readBody(req);
      const payload = JSON.parse(raw);
      const existing = await readJsonSafe(BATTLE_RESULTS_FILE, {});
      existing[payload.packId] = {
        ...payload,
        updatedAt: new Date().toISOString(),
      };
      await writeJsonAtomic(BATTLE_RESULTS_FILE, existing);
      return sendJson(res, 200, { ok: true, savedAt: existing[payload.packId].updatedAt });
    }

    if (pathname === '/api/battles/reset' && req.method === 'POST') {
      await ensureDirs();
      const raw = await readBody(req);
      const payload = JSON.parse(raw || '{}');
      const packId = typeof payload.packId === 'string' ? payload.packId.trim() : '';
      if (!packId) {
        return sendJson(res, 400, { ok: false, error: 'Missing packId' });
      }
      const existing = await readJsonSafe(BATTLE_RESULTS_FILE, {});
      if (existing[packId]) {
        const safeSlug = packId.replace(/[^a-zA-Z0-9_-]/g, '_');
        const archiveName = `battle-archive-${safeSlug}-${Date.now()}.json`;
        await writeJsonAtomic(path.join(DATA_DIR, archiveName), existing[packId]);
        delete existing[packId];
        await writeJsonAtomic(BATTLE_RESULTS_FILE, existing);
      }
      return sendJson(res, 200, { ok: true });
    }

    // Static file serving confined strictly to arena/
    const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const safePath = path.resolve(__dirname, relPath);
    if (!safePath.startsWith(__dirname)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }

    let filePath = safePath;
    try {
      const st = await fs.stat(filePath);
      if (st.isDirectory()) filePath = path.join(filePath, 'index.html');
    } catch {
      res.writeHead(404);
      return res.end('Not found');
    }

    const ext = path.extname(filePath).toLowerCase();
    const content = await fs.readFile(filePath);
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(content);
  } catch (err) {
    console.error('[arena server error]', err);
    sendJson(res, 500, { ok: false, error: err.message });
  }
});

const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';

await ensureDirs();
server.listen(PORT, HOST, () => {
  console.log(`ARENA_READY http://${HOST}:${PORT}`);
});
