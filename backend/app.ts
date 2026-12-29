import express from 'express';
import {
  handleGetCategories,
  handleGetConfig,
  handleGetOrderById,
  handleGetOrderSamples,
  handleGetProductById,
  handleGetProducts,
  handleHealth,
} from '../api/_lib/handlers.js';
import handleAdminMe from '../api/admin/me.js';
import handleSitemap from '../api/sitemap.js';
import { applySecurityHeaders } from '../api/_lib/cors.js';
import { sendError } from '../api/_lib/response.js';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));

// Delegate every API route to the exact same framework-agnostic handlers
// deployed as Vercel Serverless Functions under /api.
// Using app.all() ensures unsupported HTTP methods return 405 JSON consistently.
app.all(['/sitemap.xml', '/api/sitemap'], (req, res) => {
  void handleSitemap(req, res);
});

app.all('/api/admin/me', (req, res) => {
  void handleAdminMe(req, res);
});

app.all('/api/health', (req, res) => {
  void handleHealth(req, res);
});

app.all('/api/config', (req, res) => {
  void handleGetConfig(req, res);
});

app.all('/api/categories', (req, res) => {
  void handleGetCategories(req, res);
});

app.all('/api/products', (req, res) => {
  void handleGetProducts(req, res);
});

app.all('/api/products/:id', (req, res) => {
  void handleGetProductById(req, res);
});

app.all('/api/orders/samples', (req, res) => {
  void handleGetOrderSamples(req, res);
});

app.all('/api/orders/:id', (req, res) => {
  void handleGetOrderById(req, res);
});

// Ensure bare /api and unknown /api/* routes always return JSON 404 instead of SPA index.html
app.all(['/api', '/api/*'], (req, res) => {
  applySecurityHeaders(res);
  sendError(
    res,
    404,
    'NOT_FOUND',
    `Endpoint API "${req.path}" tidak ditemukan.`
  );
});

// Catch invalid JSON payloads gracefully
app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    if (err && typeof err === 'object' && 'status' in err && (err as { status?: number }).status === 400) {
      applySecurityHeaders(res);
      sendError(res, 400, 'BAD_REQUEST', 'Format payload JSON tidak valid.');
      return;
    }
    next(err);
  }
);

export default app;
