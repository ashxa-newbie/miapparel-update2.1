import { applyCorsHeaders, applySecurityHeaders, type ApiRequest, type ApiResponse } from './_lib/cors.js';
import { checkRateLimit, getRateLimitConfig } from './_lib/rateLimit.js';
import { sendMethodNotAllowed } from './_lib/response.js';

const DEFAULT_SITE_URL = 'https://www.miapparel.web.id';
const FIRESTORE_PROJECT_ID = 'gen-lang-client-06582729-268bb';
const FIRESTORE_QUERY_URL = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT_ID}/databases/(default)/documents:runQuery`;
const ALLOWED_METHODS = ['GET', 'HEAD', 'OPTIONS'] as const;

interface FirestoreFieldValue {
  booleanValue?: boolean;
  integerValue?: string;
  doubleValue?: number;
  timestampValue?: string;
}

interface FirestoreQueryRow {
  document?: {
    name?: string;
    updateTime?: string;
    fields?: Record<string, FirestoreFieldValue | undefined>;
  };
}

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: string;
}

function getSiteUrl(): string {
  const raw = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\/[^/\s]+$/i.test(raw)) {
    return raw;
  }
  return DEFAULT_SITE_URL;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseMillis(field?: FirestoreFieldValue): number | null {
  if (!field) return null;
  if (typeof field.integerValue === 'string') {
    const num = Number(field.integerValue);
    if (Number.isFinite(num) && num > 0) return num;
  }
  if (typeof field.doubleValue === 'number' && Number.isFinite(field.doubleValue) && field.doubleValue > 0) {
    return field.doubleValue;
  }
  if (typeof field.timestampValue === 'string') {
    const parsed = Date.parse(field.timestampValue);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return null;
}

function formatLastMod(ms: number | null, fallbackIso?: string): string | undefined {
  if (ms !== null) {
    const date = new Date(ms);
    if (Number.isFinite(date.getTime())) {
      return date.toISOString().slice(0, 10);
    }
  }
  if (fallbackIso) {
    const parsed = Date.parse(fallbackIso);
    if (Number.isFinite(parsed)) {
      return new Date(parsed).toISOString().slice(0, 10);
    }
  }
  return undefined;
}

async function fetchPublishedArticles(siteUrl: string): Promise<SitemapEntry[]> {
  const response = await fetch(FIRESTORE_QUERY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'artikel' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'terbit' },
            op: 'EQUAL',
            value: { booleanValue: true },
          },
        },
        select: {
          fields: [
            { fieldPath: 'terbit' },
            { fieldPath: 'arsip' },
            { fieldPath: 'tanggal' },
            { fieldPath: 'diubah' },
          ],
        },
      },
    }),
    signal: AbortSignal.timeout(4500),
  });

  if (!response.ok) {
    throw new Error(`Firestore query failed with HTTP ${response.status}`);
  }

  const rows = (await response.json()) as FirestoreQueryRow[];
  const articles: { slug: string; sortMs: number; lastmod?: string }[] = [];

  for (const row of rows) {
    const doc = row.document;
    if (!doc?.name) continue;

    const fields = doc.fields ?? {};
    if (fields.arsip?.booleanValue === true) continue;
    if (fields.terbit?.booleanValue === false) continue;

    const segments = doc.name.split('/');
    const slug = segments[segments.length - 1];
    if (!slug) continue;

    const updatedMs = parseMillis(fields.diubah) ?? parseMillis(fields.tanggal);
    const lastmod = formatLastMod(updatedMs, doc.updateTime);

    articles.push({
      slug,
      sortMs: updatedMs ?? 0,
      lastmod,
    });
  }

  articles.sort((a, b) => b.sortMs - a.sortMs);

  return articles.map((article) => ({
    loc: `${siteUrl}/artikel/${encodeURIComponent(article.slug)}`,
    lastmod: article.lastmod,
    changefreq: 'monthly',
    priority: '0.7',
  }));
}

function buildSitemapXml(entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const parts = [`    <loc>${escapeXml(entry.loc)}</loc>`];
      if (entry.lastmod) parts.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
      if (entry.changefreq) parts.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      if (entry.priority) parts.push(`    <priority>${entry.priority}</priority>`);
      return `  <url>\n${parts.join('\n')}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export default async function handleSitemap(req: ApiRequest, res: ApiResponse): Promise<void> {
  applySecurityHeaders(res);
  const corsAllowed = applyCorsHeaders(req, res, ALLOWED_METHODS);

  if (req.method === 'OPTIONS') {
    if (!corsAllowed) {
      res.statusCode = 403;
      res.end();
      return;
    }
    res.statusCode = 204;
    res.end();
    return;
  }

  if (!req.method || !ALLOWED_METHODS.includes(req.method.toUpperCase() as (typeof ALLOWED_METHODS)[number])) {
    sendMethodNotAllowed(res, ALLOWED_METHODS, req.method);
    return;
  }

  const rateLimit = checkRateLimit(req, res, getRateLimitConfig('sitemap', 60));
  if (!rateLimit.allowed) {
    res.statusCode = 429;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Too Many Requests');
    return;
  }

  const siteUrl = getSiteUrl();
  let articleEntries: SitemapEntry[] = [];
  let fetchedSuccessfully = true;

  try {
    articleEntries = await fetchPublishedArticles(siteUrl);
  } catch (err) {
    fetchedSuccessfully = false;
    console.error('[Sitemap] Failed to load articles from Firestore:', err);
  }

  const latestArticleMod = articleEntries.reduce<string | undefined>((latest, entry) => {
    if (!entry.lastmod) return latest;
    if (!latest || entry.lastmod > latest) return entry.lastmod;
    return latest;
  }, undefined);

  const entries: SitemapEntry[] = [
    {
      loc: `${siteUrl}/`,
      changefreq: 'weekly',
      priority: '1.0',
    },
    {
      loc: `${siteUrl}/tentang-kami`,
      changefreq: 'monthly',
      priority: '0.8',
    },
    {
      loc: `${siteUrl}/artikel`,
      lastmod: latestArticleMod,
      changefreq: 'weekly',
      priority: '0.8',
    },
    ...articleEntries,
  ];

  const xml = buildSitemapXml(entries);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader(
    'Cache-Control',
    fetchedSuccessfully ? 'public, s-maxage=3600, stale-while-revalidate=86400' : 'no-store'
  );

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  res.end(xml);
}
