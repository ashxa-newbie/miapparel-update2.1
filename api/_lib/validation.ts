import type { ProductCategory } from '../../backend/types.js';
import type { ApiRequest } from './cors.js';
import { ApiError } from './errors.js';

export const ALLOWED_PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  'Sublim & Jersey',
  'Sablon & Kaos',
  'Cetak DTF & Polyflex',
  'Seragam & Kemeja',
  'Banner & Promosi',
  'Merchandise & Souvenir',
];

export const ALLOWED_SORT_FIELDS = ['id', 'name', 'category', 'featured'] as const;
export type ProductSortField = (typeof ALLOWED_SORT_FIELDS)[number];

export const ALLOWED_SORT_ORDERS = ['asc', 'desc'] as const;
export type SortOrder = (typeof ALLOWED_SORT_ORDERS)[number];

export interface ProductQueryParams {
  category?: ProductCategory;
  search?: string;
  featured?: boolean;
  sort: ProductSortField;
  order: SortOrder;
  page: number;
  limit: number;
}

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;
const MAX_SEARCH_LENGTH = 100;
const MAX_ORDER_ID_LENGTH = 32;

const CONTROL_CHAR_REGEX = /[\u0000-\u001F\u007F]/g;

export function sanitizeTextInput(raw: string): string {
  return raw.replace(CONTROL_CHAR_REGEX, '').trim();
}

export function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    throw new ApiError(400, 'BAD_REQUEST', 'Format parameter URL tidak valid.');
  }
}

export function getSearchParams(req: ApiRequest): URLSearchParams {
  const rawUrl = req.url || '/';
  const queryIndex = rawUrl.indexOf('?');
  const params = new URLSearchParams(queryIndex >= 0 ? rawUrl.slice(queryIndex + 1) : '');

  // Fallback for runtimes that strip query string from req.url and pass via req.query
  if (queryIndex < 0 && req.query && typeof req.query === 'object') {
    for (const [key, value] of Object.entries(req.query)) {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        continue;
      }
      if (typeof value === 'string') {
        params.append(key, value);
      } else if (Array.isArray(value)) {
        for (const item of value) {
          if (typeof item === 'string') {
            params.append(key, item);
          }
        }
      }
    }
  }

  return params;
}

function getSingleQueryParam(params: URLSearchParams, keys: string[]): string | undefined {
  for (const key of keys) {
    if (params.has(key)) {
      const value = params.get(key);
      if (value !== null) {
        return value;
      }
    }
  }
  return undefined;
}

export function extractDynamicParam(
  req: ApiRequest,
  paramName: string,
  routePrefix: string
): string | null {
  if (req.params && typeof req.params[paramName] === 'string') {
    return safeDecodeURIComponent(req.params[paramName]!);
  }

  if (req.query && req.query[paramName] !== undefined) {
    const value = req.query[paramName];
    if (Array.isArray(value)) {
      if (value.length !== 1 || typeof value[0] !== 'string') {
        throw new ApiError(400, 'BAD_REQUEST', `Parameter "${paramName}" tidak valid.`);
      }
      return safeDecodeURIComponent(value[0]);
    }
    if (typeof value === 'string') {
      return safeDecodeURIComponent(value);
    }
  }

  const rawUrl = req.url || '';
  const pathname = rawUrl.split('?')[0] || '';
  const normalizedPrefix = routePrefix.endsWith('/') ? routePrefix : `${routePrefix}/`;

  if (pathname.startsWith(normalizedPrefix)) {
    const rest = pathname.slice(normalizedPrefix.length).replace(/\/+$/, '');
    if (!rest) {
      return null;
    }
    if (rest.includes('/')) {
      throw new ApiError(400, 'BAD_REQUEST', `Parameter "${paramName}" tidak valid.`);
    }
    return safeDecodeURIComponent(rest);
  }

  return null;
}

function parsePositiveInt(
  raw: string | undefined,
  fieldName: string,
  defaultValue: number,
  maxValue?: number
): number {
  if (raw === undefined || raw.trim() === '') {
    return defaultValue;
  }
  const clean = sanitizeTextInput(raw);
  if (!/^\d+$/.test(clean)) {
    throw new ApiError(
      400,
      'VALIDATION_ERROR',
      `Parameter "${fieldName}" harus berupa bilangan bulat positif.`
    );
  }
  const parsed = Number.parseInt(clean, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    throw new ApiError(
      400,
      'VALIDATION_ERROR',
      `Parameter "${fieldName}" harus bernilai minimal 1.`
    );
  }
  if (maxValue !== undefined && parsed > maxValue) {
    throw new ApiError(
      400,
      'VALIDATION_ERROR',
      `Parameter "${fieldName}" tidak boleh melebihi ${maxValue}.`
    );
  }
  return parsed;
}

function parseCategory(raw: string | undefined): ProductCategory | undefined {
  if (raw === undefined) {
    return undefined;
  }
  const clean = sanitizeTextInput(raw);
  if (!clean || clean.toLowerCase() === 'semua' || clean.toLowerCase() === 'all') {
    return undefined;
  }

  const matched = ALLOWED_PRODUCT_CATEGORIES.find(
    (category) => category.toLowerCase() === clean.toLowerCase()
  );
  if (!matched) {
    throw new ApiError(
      400,
      'VALIDATION_ERROR',
      `Kategori "${clean}" tidak valid.`,
      { allowedCategories: ALLOWED_PRODUCT_CATEGORIES }
    );
  }
  return matched;
}

function parseBooleanParam(raw: string | undefined, fieldName: string): boolean | undefined {
  if (raw === undefined || raw.trim() === '') {
    return undefined;
  }
  const clean = sanitizeTextInput(raw).toLowerCase();
  if (clean === 'true' || clean === '1') {
    return true;
  }
  if (clean === 'false' || clean === '0') {
    return false;
  }
  throw new ApiError(
    400,
    'VALIDATION_ERROR',
    `Parameter "${fieldName}" harus bernilai "true" atau "false".`
  );
}

export function validateProductQuery(req: ApiRequest): ProductQueryParams {
  const params = getSearchParams(req);

  const category = parseCategory(getSingleQueryParam(params, ['category']));

  const rawSearch = getSingleQueryParam(params, ['q', 'search']);
  let search: string | undefined;
  if (rawSearch !== undefined) {
    const cleanSearch = sanitizeTextInput(rawSearch);
    if (cleanSearch.length > MAX_SEARCH_LENGTH) {
      throw new ApiError(
        400,
        'VALIDATION_ERROR',
        `Kata kunci pencarian maksimal ${MAX_SEARCH_LENGTH} karakter.`
      );
    }
    if (cleanSearch.length > 0) {
      search = cleanSearch;
    }
  }

  const featured = parseBooleanParam(getSingleQueryParam(params, ['featured']), 'featured');

  const rawSort = getSingleQueryParam(params, ['sort']);
  let sort: ProductSortField = 'id';
  if (rawSort !== undefined && rawSort.trim() !== '') {
    const cleanSort = sanitizeTextInput(rawSort).toLowerCase();
    if (!ALLOWED_SORT_FIELDS.includes(cleanSort as ProductSortField)) {
      throw new ApiError(
        400,
        'VALIDATION_ERROR',
        `Parameter "sort" tidak valid.`,
        { allowedSortFields: ALLOWED_SORT_FIELDS }
      );
    }
    sort = cleanSort as ProductSortField;
  }

  const rawOrder = getSingleQueryParam(params, ['order']);
  let order: SortOrder = 'asc';
  if (rawOrder !== undefined && rawOrder.trim() !== '') {
    const cleanOrder = sanitizeTextInput(rawOrder).toLowerCase();
    if (!ALLOWED_SORT_ORDERS.includes(cleanOrder as SortOrder)) {
      throw new ApiError(
        400,
        'VALIDATION_ERROR',
        `Parameter "order" harus bernilai "asc" atau "desc".`
      );
    }
    order = cleanOrder as SortOrder;
  }

  const page = parsePositiveInt(getSingleQueryParam(params, ['page']), 'page', DEFAULT_PAGE);
  const limit = parsePositiveInt(
    getSingleQueryParam(params, ['limit']),
    'limit',
    DEFAULT_LIMIT,
    MAX_LIMIT
  );

  return {
    category,
    search,
    featured,
    sort,
    order,
    page,
    limit,
  };
}

export function validateProductId(rawId: string | null): number {
  if (rawId === null) {
    throw new ApiError(400, 'BAD_REQUEST', 'ID produk wajib diisi.');
  }
  const clean = sanitizeTextInput(rawId);
  if (!/^\d{1,9}$/.test(clean)) {
    throw new ApiError(
      400,
      'VALIDATION_ERROR',
      'ID produk harus berupa bilangan bulat positif.'
    );
  }
  const id = Number.parseInt(clean, 10);
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new ApiError(
      400,
      'VALIDATION_ERROR',
      'ID produk harus bernilai minimal 1.'
    );
  }
  return id;
}

export function validateOrderId(rawId: string | null): string {
  if (rawId === null) {
    throw new ApiError(400, 'BAD_REQUEST', 'Nomor pesanan wajib diisi.');
  }
  const clean = sanitizeTextInput(rawId).toUpperCase();
  if (!clean) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Nomor pesanan tidak boleh kosong.');
  }
  if (clean.length > MAX_ORDER_ID_LENGTH) {
    throw new ApiError(
      400,
      'VALIDATION_ERROR',
      `Nomor pesanan maksimal ${MAX_ORDER_ID_LENGTH} karakter.`
    );
  }
  if (!/^[A-Z0-9-]+$/.test(clean)) {
    throw new ApiError(
      400,
      'VALIDATION_ERROR',
      'Format nomor pesanan hanya boleh berisi huruf, angka, dan tanda hubung (-).'
    );
  }
  return clean;
}
