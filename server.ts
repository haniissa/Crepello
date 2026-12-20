import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { getRequestListener } from '@hono/node-server';
import { Hono } from 'hono';
import {
  buildWhatsAppReservationUrl,
  computeOrderPreview,
  FREE_DELIVERY_THRESHOLD_JOD,
  maskPhone,
  MENU_ITEMS,
  orderPreviewSchema,
  reservationSchema,
  SERVICE_OPTIONS,
  type MenuCategory,
  type ReservationRecord,
} from './src/shared/catalog.ts';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const MAX_STORED_RESERVATIONS = 100;
const VALID_CATEGORIES = new Set<string>(['sweets', 'savory', 'cakes', 'drinks']);

const reservationsStore: ReservationRecord[] = [];

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function generateReferenceCode(): string {
  const randomDigits = crypto.randomInt(1000, 10000);
  return `CRP-${randomDigits}`;
}

const api = new Hono().basePath('/api');

api.use('*', async (c, next) => {
  await next();
  c.header('X-Content-Type-Options', 'nosniff');
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin');
});

api.onError((_err, c) => {
  return c.json({ error: 'Unable to process request right now.' }, 500);
});

api.get('/health', (c) => {
  return c.json({ ok: true, service: 'crepello-hono-api' });
});

api.get('/menu', (c) => {
  const category = c.req.query('category');
  const items =
    category && category !== 'all' && VALID_CATEGORIES.has(category)
      ? MENU_ITEMS.filter((item) => item.cat === (category as MenuCategory))
      : MENU_ITEMS;

  return c.json({
    items,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD_JOD,
    currency: 'JOD',
  });
});

api.get('/services', (c) => {
  return c.json({
    services: SERVICE_OPTIONS,
  });
});

api.post('/orders/preview', async (c) => {
  let rawBody: unknown;
  try {
    rawBody = await c.req.json();
  } catch {
    return c.json({ error: 'Invalid JSON payload.' }, 400);
  }

  const parsed = orderPreviewSchema.safeParse(rawBody);
  if (!parsed.success) {
    return c.json(
      { error: 'Please review your order items and try again.' },
      400,
    );
  }

  const preview = computeOrderPreview(parsed.data);
  return c.json(preview);
});

api.post('/reservations', async (c) => {
  let rawBody: unknown;
  try {
    rawBody = await c.req.json();
  } catch {
    return c.json({ error: 'Invalid JSON payload.' }, 400);
  }

  const parsed = reservationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return c.json(
      { error: 'Please fill in all required reservation fields accurately.' },
      400,
    );
  }

  const data = parsed.data;
  const reference = generateReferenceCode();
  const baseRecord: Omit<ReservationRecord, 'whatsappUrl'> = {
    reference,
    name: data.name,
    phone: data.phone,
    guests: data.guests,
    date: data.date,
    time: data.time,
    seatingArea: data.seatingArea,
    notes: data.notes,
    lang: data.lang,
    createdAt: new Date().toISOString(),
  };

  const record: ReservationRecord = {
    ...baseRecord,
    whatsappUrl: buildWhatsAppReservationUrl(baseRecord),
  };

  reservationsStore.unshift(record);
  if (reservationsStore.length > MAX_STORED_RESERVATIONS) {
    reservationsStore.pop();
  }

  return c.json(
    {
      reservation: record,
      totalStored: reservationsStore.length,
    },
    201,
  );
});

api.get('/reservations', (c) => {
  const sanitized = reservationsStore.slice(0, 20).map((r) => ({
    reference: r.reference,
    name: r.name,
    phoneMasked: maskPhone(r.phone),
    guests: r.guests,
    date: r.date,
    time: r.time,
    seatingArea: r.seatingArea,
    createdAt: r.createdAt,
  }));

  return c.json({
    count: reservationsStore.length,
    reservations: sanitized,
  });
});

api.notFound((c) => {
  return c.json({ error: 'API endpoint not found.' }, 404);
});

const apiListener = getRequestListener(api.fetch);

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    const server = http.createServer((req, res) => {
      const pathname = (req.url || '/').split('?')[0];
      if (pathname === '/api' || pathname.startsWith('/api/')) {
        apiListener(req, res);
        return;
      }
      vite.middlewares(req, res);
    });

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`Crepello HonoJS + Vite server listening on http://localhost:${PORT}`);
    });
    return;
  }

  const distDir = path.resolve(process.cwd(), 'dist');

  const server = http.createServer((req, res) => {
    const pathname = (req.url || '/').split('?')[0];

    if (pathname === '/api' || pathname.startsWith('/api/')) {
      apiListener(req, res);
      return;
    }

    let decodedPath: string;
    try {
      decodedPath = decodeURIComponent(pathname);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad Request');
      return;
    }

    const relativeTarget = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
    const candidatePath = path.resolve(distDir, relativeTarget);

    if (candidatePath !== distDir && !candidatePath.startsWith(distDir + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    let filePath = candidatePath;
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      if (path.extname(relativeTarget)) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }
      filePath = path.resolve(distDir, 'index.html');
    }

    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Build output not found. Run npm run build first.');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    fs.createReadStream(filePath).pipe(res);
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Crepello HonoJS production server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
