import type { ApiRequest, ApiResponse } from './cors.js';

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitConfig {
  windowMs: number;
  max: number;
  keyPrefix: string;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

const MAX_BUCKETS = 5000;
const buckets = new Map<string, RateLimitBucket>();

function pruneExpired(now: number): void {
  if (buckets.size < MAX_BUCKETS) {
    return;
  }
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
  if (buckets.size >= MAX_BUCKETS) {
    const oldestKey = buckets.keys().next().value;
    if (typeof oldestKey === 'string') {
      buckets.delete(oldestKey);
    }
  }
}

export function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0 && forwarded[0].trim()) {
    return forwarded[0].split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function parseEnvPositiveInt(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function getRateLimitConfig(
  keyPrefix: string,
  defaultMax: number,
  defaultWindowMs = 60_000
): RateLimitConfig {
  return {
    keyPrefix,
    max: parseEnvPositiveInt(process.env.RATE_LIMIT_MAX, defaultMax),
    windowMs: parseEnvPositiveInt(process.env.RATE_LIMIT_WINDOW_MS, defaultWindowMs),
  };
}

/**
 * Best-effort in-memory sliding/fixed-window rate limiter.
 * Note: On serverless platforms, state is scoped per warm instance.
 * For distributed global enforcement at high scale, pair with Vercel WAF or Redis/Upstash.
 */
export function checkRateLimit(
  req: ApiRequest,
  res: ApiResponse,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now();
  pruneExpired(now);

  const clientIp = getClientIp(req);
  const key = `${config.keyPrefix}:${clientIp}`;

  let bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = {
      count: 0,
      resetAt: now + config.windowMs,
    };
  }

  bucket.count += 1;
  buckets.set(key, bucket);

  const remaining = Math.max(0, config.max - bucket.count);
  const retryAfterSeconds = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
  const allowed = bucket.count <= config.max;

  res.setHeader('X-RateLimit-Limit', String(config.max));
  res.setHeader('X-RateLimit-Remaining', String(remaining));
  res.setHeader('X-RateLimit-Reset', String(Math.ceil(bucket.resetAt / 1000)));

  if (!allowed) {
    res.setHeader('Retry-After', String(retryAfterSeconds));
  }

  return {
    allowed,
    limit: config.max,
    remaining,
    resetAt: bucket.resetAt,
    retryAfterSeconds,
  };
}
