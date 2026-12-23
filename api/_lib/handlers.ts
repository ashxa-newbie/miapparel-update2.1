import { categories, orders, products, siteConfig } from '../../backend/data.js';
import type { CategoryInfo, Product } from '../../backend/types.js';
import {
  applyCorsHeaders,
  applySecurityHeaders,
  type ApiRequest,
  type ApiResponse,
} from './cors.js';
import { ApiError, isApiError } from './errors.js';
import { checkRateLimit, getRateLimitConfig } from './rateLimit.js';
import { sendError, sendMethodNotAllowed, sendOk } from './response.js';
import {
  extractDynamicParam,
  validateOrderId,
  validateProductId,
  validateProductQuery,
} from './validation.js';

const READ_METHODS = ['GET', 'OPTIONS'] as const;

interface HandlerOptions {
  allowedMethods?: readonly string[];
  rateLimitPrefix: string;
  rateLimitMax?: number;
}

export function withApiGuard(
  options: HandlerOptions,
  handler: (req: ApiRequest, res: ApiResponse) => Promise<void> | void
) {
  const allowedMethods = options.allowedMethods ?? READ_METHODS;

  return async (req: ApiRequest, res: ApiResponse): Promise<void> => {
    try {
      applySecurityHeaders(res);

      const corsAllowed = applyCorsHeaders(req, res, allowedMethods);
      if (req.method === 'OPTIONS') {
        if (!corsAllowed) {
          sendError(res, 403, 'BAD_REQUEST', 'Origin tidak diizinkan untuk mengakses API ini.');
          return;
        }
        res.statusCode = 204;
        res.end();
        return;
      }

      if (!req.method || !allowedMethods.includes(req.method.toUpperCase())) {
        sendMethodNotAllowed(res, allowedMethods, req.method);
        return;
      }

      const rateLimitConfig = getRateLimitConfig(
        options.rateLimitPrefix,
        options.rateLimitMax ?? 120
      );
      const rateLimit = checkRateLimit(req, res, rateLimitConfig);
      if (!rateLimit.allowed) {
        sendError(
          res,
          429,
          'RATE_LIMITED',
          `Terlalu banyak permintaan. Silakan coba lagi dalam ${rateLimit.retryAfterSeconds} detik.`
        );
        return;
      }

      await handler(req, res);
    } catch (error) {
      if (isApiError(error)) {
        sendError(res, error.statusCode, error.code, error.message, error.details);
        return;
      }

      console.error(`[API Error][${options.rateLimitPrefix}]`, error);
      sendError(
        res,
        500,
        'INTERNAL_SERVER_ERROR',
        'Terjadi kesalahan internal pada server. Silakan coba beberapa saat lagi.'
      );
    }
  };
}

function sortProducts(
  items: Product[],
  sortField: 'id' | 'name' | 'category' | 'featured',
  order: 'asc' | 'desc'
): Product[] {
  const direction = order === 'desc' ? -1 : 1;
  return [...items].sort((a, b) => {
    switch (sortField) {
      case 'name':
        return a.name.localeCompare(b.name, 'id') * direction;
      case 'category':
        return (
          (a.category.localeCompare(b.category, 'id') || a.name.localeCompare(b.name, 'id')) *
          direction
        );
      case 'featured':
        return ((Number(Boolean(a.featured)) - Number(Boolean(b.featured))) || (a.id - b.id)) * direction;
      case 'id':
      default:
        return (a.id - b.id) * direction;
    }
  });
}

export const handleHealth = withApiGuard(
  { rateLimitPrefix: 'health', rateLimitMax: 120 },
  (_req, res) => {
    sendOk(
      res,
      {
        status: 'ok',
        service: 'mi-apparel-api',
        version: '1.0.0',
        environment: process.env.VERCEL_ENV || process.env.NODE_ENV || 'development',
        timestamp: new Date().toISOString(),
        uptimeSeconds: Math.floor(process.uptime()),
      },
      { cacheControl: 'no-store' }
    );
  }
);

export const handleGetConfig = withApiGuard(
  { rateLimitPrefix: 'config', rateLimitMax: 120 },
  (_req, res) => {
    sendOk(res, siteConfig, {
      meta: {
        timestamp: new Date().toISOString(),
      },
      cacheControl: 'public, s-maxage=300, stale-while-revalidate=600',
    });
  }
);

export const handleGetCategories = withApiGuard(
  { rateLimitPrefix: 'categories', rateLimitMax: 120 },
  (_req, res) => {
    const data: CategoryInfo[] = categories.map((category) => ({
      ...category,
      productCount: products.filter((product) => product.category === category.id).length,
    }));

    sendOk(res, data, {
      meta: {
        total: data.length,
        totalProducts: products.length,
      },
      cacheControl: 'public, s-maxage=300, stale-while-revalidate=600',
    });
  }
);

export const handleGetProducts = withApiGuard(
  { rateLimitPrefix: 'products-list', rateLimitMax: 120 },
  (req, res) => {
    const query = validateProductQuery(req);

    let filtered = products.filter((product) => {
      if (query.category && product.category !== query.category) {
        return false;
      }
      if (query.featured !== undefined && Boolean(product.featured) !== query.featured) {
        return false;
      }
      if (query.search) {
        const q = query.search.toLowerCase();
        const haystack = [
          product.name,
          product.description,
          product.category,
          ...product.materials,
          ...product.customOptions,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) {
          return false;
        }
      }
      return true;
    });

    filtered = sortProducts(filtered, query.sort, query.order);

    const total = filtered.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / query.limit);
    const startIndex = (query.page - 1) * query.limit;
    const paginated = filtered.slice(startIndex, startIndex + query.limit);

    sendOk(res, paginated, {
      meta: {
        total,
        page: query.page,
        limit: query.limit,
        totalPages,
        hasNext: query.page < totalPages,
        hasPrev: query.page > 1 && totalPages > 0,
        filters: {
          category: query.category ?? null,
          q: query.search ?? null,
          featured: query.featured ?? null,
          sort: query.sort,
          order: query.order,
        },
      },
      cacheControl: 'public, s-maxage=60, stale-while-revalidate=300',
    });
  }
);

export const handleGetProductById = withApiGuard(
  { rateLimitPrefix: 'product-detail', rateLimitMax: 120 },
  (req, res) => {
    const rawId = extractDynamicParam(req, 'id', '/api/products');
    const productId = validateProductId(rawId);

    const product = products.find((item) => item.id === productId);
    if (!product) {
      throw new ApiError(
        404,
        'NOT_FOUND',
        `Produk dengan ID ${productId} tidak ditemukan.`
      );
    }

    sendOk(res, product, {
      cacheControl: 'public, s-maxage=60, stale-while-revalidate=300',
    });
  }
);

export const handleGetOrderSamples = withApiGuard(
  { rateLimitPrefix: 'orders-samples', rateLimitMax: 60 },
  (_req, res) => {
    const samples = orders.map((order) => ({
      orderId: order.orderId,
      customerName: order.customerName,
      productName: order.productName,
      currentPhase: order.currentPhase,
      statusTitle: order.statusTitle,
    }));

    sendOk(res, samples, {
      meta: {
        total: samples.length,
      },
      cacheControl: 'no-store',
    });
  }
);

export const handleGetOrderById = withApiGuard(
  { rateLimitPrefix: 'order-tracking', rateLimitMax: 60 },
  (req, res) => {
    const rawId = extractDynamicParam(req, 'id', '/api/orders');
    const orderId = validateOrderId(rawId);
    const normalizedInput = orderId.replace(/[^A-Z0-9]/g, '');

    const order = orders.find(
      (item) =>
        item.orderId.toUpperCase() === orderId ||
        item.orderId.replace(/[^A-Z0-9]/g, '') === normalizedInput
    );

    if (!order) {
      throw new ApiError(
        404,
        'NOT_FOUND',
        `Nomor pesanan "${orderId}" tidak ditemukan dalam sistem produksi aktif. Silakan periksa kembali atau hubungi admin kami untuk pengecekan manual.`
      );
    }

    sendOk(
      res,
      {
        found: true,
        order,
      },
      { cacheControl: 'no-store' }
    );
  }
);
