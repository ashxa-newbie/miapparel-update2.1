import type { IncomingMessage, ServerResponse } from 'node:http';

export type ApiRequest = IncomingMessage & {
  query?: Record<string, unknown>;
  params?: Record<string, string | undefined>;
};

export type ApiResponse = ServerResponse;

function normalizeOrigin(origin: string): string | null {
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.origin.toLowerCase();
  } catch {
    return null;
  }
}

function getAllowedOrigins(req: ApiRequest): Set<string> {
  const allowed = new Set<string>();

  const envOrigins = process.env.ALLOWED_ORIGINS;
  if (envOrigins) {
    for (const raw of envOrigins.split(',')) {
      const normalized = normalizeOrigin(raw.trim());
      if (normalized) {
        allowed.add(normalized);
      }
    }
  }

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) {
    const normalized = normalizeOrigin(`https://${vercelUrl}`);
    if (normalized) {
      allowed.add(normalized);
    }
  }

  const prodUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (prodUrl) {
    const normalized = normalizeOrigin(`https://${prodUrl}`);
    if (normalized) {
      allowed.add(normalized);
    }
  }

  const hostHeader = req.headers.host;
  if (typeof hostHeader === 'string' && hostHeader.trim()) {
    const forwardedProto = req.headers['x-forwarded-proto'];
    const proto =
      typeof forwardedProto === 'string'
        ? forwardedProto.split(',')[0].trim()
        : process.env.NODE_ENV === 'production'
          ? 'https'
          : 'http';
    const normalized = normalizeOrigin(`${proto}://${hostHeader.trim()}`);
    if (normalized) {
      allowed.add(normalized);
    }
  }

  return allowed;
}

function isLocalDevOrigin(origin: string): boolean {
  if (process.env.NODE_ENV === 'production') {
    return false;
  }
  try {
    const parsed = new URL(origin);
    return (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    );
  } catch {
    return false;
  }
}

export function applySecurityHeaders(res: ApiResponse): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-XSS-Protection', '0');
  res.setHeader('Vary', 'Origin');
}

export function applyCorsHeaders(
  req: ApiRequest,
  res: ApiResponse,
  allowedMethods: readonly string[]
): boolean {
  const originHeader = req.headers.origin;
  if (typeof originHeader !== 'string' || !originHeader.trim()) {
    return true;
  }

  const normalized = normalizeOrigin(originHeader.trim());
  if (!normalized) {
    return false;
  }

  const allowedOrigins = getAllowedOrigins(req);
  const isAllowed = allowedOrigins.has(normalized) || isLocalDevOrigin(normalized);

  if (!isAllowed) {
    return false;
  }

  res.setHeader('Access-Control-Allow-Origin', normalized);
  res.setHeader('Access-Control-Allow-Methods', allowedMethods.join(', '));
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('Access-Control-Max-Age', '86400');
  return true;
}
