import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { menu, categories, defaultInfo, getItemById } from '../shared/menu.js';

// Muat .env kalau ada (Node >= 20.12).
try {
  process.loadEnvFile?.();
} catch {
  /* .env bersifat opsional */
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ordersFile = path.join(rootDir, 'data', 'orders.json');
const port = Number(process.env.PORT) || 8787;

const whatsapp = (process.env.WHATSAPP_NUMBER || defaultInfo.whatsapp).replace(/\D/g, '');
const info = {
  ...defaultInfo,
  whatsapp,
  hours: process.env.SHOP_HOURS || defaultInfo.hours,
  locationNote: process.env.SHOP_LOCATION_NOTE || defaultInfo.locationNote,
};

const app = express();
app.disable('x-powered-by');

// Header keamanan dan kebijakan cache dasar.
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  next();
});

app.use('/api', (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

app.use(express.json({ limit: '40kb' }));

// ── API ────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'bubur-ayam-suka-rasa-pak-ji' });
});

app.get('/api/menu', (_req, res) => {
  res.json({ menu, categories, info });
});

app.get('/api/info', (_req, res) => {
  res.json(info);
});

const cleanText = (value, maxLength) =>
  typeof value === 'string'
    ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength)
    : '';

let orderQueue = Promise.resolve();

async function saveOrder(order) {
  orderQueue = orderQueue.then(async () => {
    await fs.mkdir(path.dirname(ordersFile), { recursive: true });
    let orders = [];
    try {
      const raw = await fs.readFile(ordersFile, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) orders = parsed;
    } catch {
      orders = [];
    }
    orders.push(order);
    await fs.writeFile(ordersFile, JSON.stringify(orders.slice(-500), null, 2), 'utf8');
  });
  return orderQueue;
}

app.post('/api/orders', async (req, res) => {
  try {
    const body = req.body ?? {};
    const customerName = cleanText(body.customerName, 60);
    const orderType = body.orderType === 'dine-in' ? 'dine-in' : 'bungkus';
    const tableNumber = orderType === 'dine-in' ? cleanText(body.tableNumber, 20) : '';
    const notes = cleanText(body.notes, 240);

    if (customerName.length < 2) {
      return res.status(400).json({ ok: false, message: 'Nama pemesan minimal 2 karakter.' });
    }
    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 40) {
      return res.status(400).json({ ok: false, message: 'Pesanan masih kosong.' });
    }

    const items = [];
    for (const rawItem of body.items) {
      const menuItem = getItemById(rawItem?.id);
      const qty = Number(rawItem?.qty);
      if (!menuItem) {
        return res.status(400).json({ ok: false, message: 'Ada menu yang tidak dikenal.' });
      }
      if (!Number.isInteger(qty) || qty < 1 || qty > 50) {
        return res.status(400).json({ ok: false, message: 'Jumlah item tidak valid.' });
      }
      items.push({
        id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        qty,
        subtotal: menuItem.price * qty,
      });
    }

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    const now = new Date();
    const order = {
      id: `SR-${now.getTime().toString(36).slice(-5).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`,
      createdAt: now.toISOString(),
      customerName,
      orderType,
      tableNumber,
      notes,
      items,
      total,
      status: 'menunggu-konfirmasi',
    };

    await saveOrder(order);
    return res.status(201).json({ ok: true, order: { id: order.id, total: order.total } });
  } catch (error) {
    console.error('[orders] gagal menyimpan pesanan:', error);
    return res.status(500).json({ ok: false, message: 'Pesanan belum bisa diproses. Coba lagi, ya.' });
  }
});

// ── FRONTEND (hasil build Vite) ───────────────────────────
if (existsSync(distDir)) {
  // Aset ber-hash di /assets boleh di-cache lama; gambar dan file publik lain cukup 1 hari.
  app.use(
    express.static(distDir, {
      index: false,
      setHeaders: (res, filePath) => {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=86400');
        }
      },
    }),
  );
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.setHeader('Cache-Control', 'no-cache');
    return res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res
      .status(200)
      .type('text/plain')
      .send('Server API berjalan. Jalankan "npm run dev" untuk membuka website, atau "npm run build" lalu "npm start".');
  });
}

app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, message: 'Endpoint tidak ditemukan.' });
});

app.listen(port, () => {
  console.log(`\n  Bubur Ayam Suka Rasa Pak Ji`);
  console.log(`  API   : http://localhost:${port}/api/menu`);
  if (existsSync(distDir)) console.log(`  Web   : http://localhost:${port}`);
  else console.log('  Web   : jalankan "npm run dev" (Vite di http://localhost:5173)');
  console.log(`  WA    : https://wa.me/${whatsapp}`);
  console.log('');
});
