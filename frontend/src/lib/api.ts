import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  CategoryInfo,
  HealthResponse,
  OrderSample,
  OrderTracking,
  PaginationMeta,
  Product,
  ProductCategory,
  SiteConfig,
} from '../types';

const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim();
const API_BASE_URL = RAW_BASE_URL ? RAW_BASE_URL.replace(/\/+$/, '') : '';

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

function buildUrl(
  path: string,
  query?: Record<string, string | number | boolean | undefined | null>
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const fullPath = `${API_BASE_URL}${normalizedPath}`;

  if (!query) {
    return fullPath;
  }

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      params.set(key, String(value));
    }
  }

  const qs = params.toString();
  return qs ? `${fullPath}?${qs}` : fullPath;
}

async function requestJson<T, M = Record<string, unknown>>(
  path: string,
  options?: {
    signal?: AbortSignal;
    query?: Record<string, string | number | boolean | undefined | null>;
  }
): Promise<ApiSuccessResponse<T, M>> {
  const url = buildUrl(path, options?.query);

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: options?.signal,
    });
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throw new ApiClientError(
      0,
      'NETWORK_ERROR',
      'Tidak dapat terhubung ke server API. Periksa koneksi internet Anda lalu coba lagi.'
    );
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new ApiClientError(
      response.status,
      'INVALID_RESPONSE',
      'Server mengembalikan respons non-JSON yang tidak terduga.'
    );
  }

  let payload: ApiSuccessResponse<T, M> | ApiErrorResponse;
  try {
    payload = await response.json();
  } catch {
    throw new ApiClientError(
      response.status,
      'INVALID_JSON',
      'Gagal membaca data JSON dari server.'
    );
  }

  if (!response.ok || payload.success === false) {
    const errorInfo = payload.success === false ? payload.error : undefined;
    throw new ApiClientError(
      response.status,
      errorInfo?.code || 'HTTP_ERROR',
      errorInfo?.message || `Permintaan gagal dengan status ${response.status}.`,
      errorInfo?.details
    );
  }

  return payload;
}

export interface ProductQueryOptions {
  category?: ProductCategory | 'Semua';
  q?: string;
  featured?: boolean;
  sort?: 'id' | 'name' | 'category' | 'featured';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export const apiClient = {
  getHealth(signal?: AbortSignal) {
    return requestJson<HealthResponse>('/api/health', { signal });
  },

  getConfig(signal?: AbortSignal) {
    return requestJson<SiteConfig>('/api/config', { signal });
  },

  getCategories(signal?: AbortSignal) {
    return requestJson<CategoryInfo[], { total: number; totalProducts: number }>(
      '/api/categories',
      { signal }
    );
  },

  getProducts(params?: ProductQueryOptions, signal?: AbortSignal) {
    return requestJson<Product[], PaginationMeta>('/api/products', {
      signal,
      query: {
        category:
          params?.category && params.category !== 'Semua'
            ? params.category
            : undefined,
        q: params?.q,
        featured: params?.featured,
        sort: params?.sort,
        order: params?.order,
        page: params?.page,
        limit: params?.limit,
      },
    });
  },

  getProductById(id: number, signal?: AbortSignal) {
    return requestJson<Product>(`/api/products/${encodeURIComponent(String(id))}`, {
      signal,
    });
  },

  getOrderSamples(signal?: AbortSignal) {
    return requestJson<OrderSample[], { total: number }>('/api/orders/samples', {
      signal,
    });
  },

  trackOrder(orderId: string, signal?: AbortSignal) {
    const cleanId = orderId.trim();
    return requestJson<{ found: true; order: OrderTracking }>(
      `/api/orders/${encodeURIComponent(cleanId)}`,
      { signal }
    );
  },
};
