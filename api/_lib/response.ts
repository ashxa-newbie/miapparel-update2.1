import type { ApiResponse } from './cors.js';
import type { ApiErrorCode } from './errors.js';

export interface SuccessEnvelope<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ErrorEnvelope {
  success: false;
  error: {
    code: ApiErrorCode;
    message: string;
    details?: unknown;
  };
}

export function sendJson(
  res: ApiResponse,
  statusCode: number,
  body: SuccessEnvelope<unknown> | ErrorEnvelope,
  cacheControl = 'no-store'
): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cacheControl);
  res.end(JSON.stringify(body));
}

export function sendOk<T>(
  res: ApiResponse,
  data: T,
  options?: {
    statusCode?: number;
    meta?: Record<string, unknown>;
    cacheControl?: string;
  }
): void {
  const payload: SuccessEnvelope<T> = {
    success: true,
    data,
    ...(options?.meta ? { meta: options.meta } : {}),
  };

  sendJson(
    res,
    options?.statusCode ?? 200,
    payload,
    options?.cacheControl ?? 'public, s-maxage=60, stale-while-revalidate=300'
  );
}

export function sendError(
  res: ApiResponse,
  statusCode: number,
  code: ApiErrorCode,
  message: string,
  details?: unknown
): void {
  const payload: ErrorEnvelope = {
    success: false,
    error: {
      code,
      message,
      ...(details !== undefined ? { details } : {}),
    },
  };

  sendJson(res, statusCode, payload, 'no-store');
}

export function sendMethodNotAllowed(
  res: ApiResponse,
  allowedMethods: readonly string[],
  receivedMethod: string | undefined
): void {
  res.setHeader('Allow', allowedMethods.join(', '));
  sendError(
    res,
    405,
    'METHOD_NOT_ALLOWED',
    `Metode HTTP ${receivedMethod || 'UNKNOWN'} tidak diizinkan. Gunakan: ${allowedMethods.join(', ')}.`
  );
}
