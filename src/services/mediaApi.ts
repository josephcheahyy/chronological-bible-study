export interface WikiMediaSummary {
  title: string;
  description?: string;
  extract?: string;
  thumbnailUrl: string;
  originalUrl?: string;
  pageUrl: string;
  cachedAt: number;
}

const MEDIA_CACHE_KEY = 'chronos-wiki-media-v1';
const CACHE_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const MAX_CACHE_ENTRIES = 120;

const memoryCache = new Map<string, WikiMediaSummary | null>();
const inFlight = new Map<string, Promise<WikiMediaSummary | null>>();

function readDiskCache(): Record<string, WikiMediaSummary> {
  try {
    const raw = window.localStorage.getItem(MEDIA_CACHE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, WikiMediaSummary>;
  } catch {
    return {};
  }
}

function writeDiskCache(slug: string, entry: WikiMediaSummary): void {
  try {
    const cache = readDiskCache();
    cache[slug] = entry;
    const pairs = Object.entries(cache);
    if (pairs.length > MAX_CACHE_ENTRIES) {
      pairs.sort((a, b) => (a[1].cachedAt ?? 0) - (b[1].cachedAt ?? 0));
      const trimmed = Object.fromEntries(pairs.slice(pairs.length - MAX_CACHE_ENTRIES));
      window.localStorage.setItem(MEDIA_CACHE_KEY, JSON.stringify(trimmed));
    } else {
      window.localStorage.setItem(MEDIA_CACHE_KEY, JSON.stringify(cache));
    }
  } catch {
    // Ignore localStorage quota errors
  }
}

/**
 * Fetches verified public-domain / museum photography & classical artwork thumbnails
 * dynamically from Wikipedia's free CORS-enabled REST API with deduping and caching.
 */
export async function fetchWikiMedia(wikiTitle: string): Promise<WikiMediaSummary | null> {
  const key = wikiTitle.trim();
  if (!key) return null;

  if (memoryCache.has(key)) {
    return memoryCache.get(key) ?? null;
  }

  const disk = readDiskCache();
  const cached = disk[key];
  if (cached && Date.now() - cached.cachedAt < CACHE_TTL_MS && cached.thumbnailUrl) {
    memoryCache.set(key, cached);
    return cached;
  }

  const existingPromise = inFlight.get(key);
  if (existingPromise) return existingPromise;

  const request = (async () => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6500);
    try {
      const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(key)}`;
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        memoryCache.set(key, null);
        return null;
      }

      const data = (await res.json()) as {
        title?: string;
        description?: string;
        extract?: string;
        thumbnail?: { source?: string; width?: number; height?: number };
        originalimage?: { source?: string };
        content_urls?: { desktop?: { page?: string } };
      };

      const thumb = data.thumbnail?.source;
      if (!thumb) {
        memoryCache.set(key, null);
        return null;
      }

      // Upscale Wikimedia thumbnail cleanly to ~720px wide when standard thumb URL format matches
      const highResThumb = thumb.replace(/\/\d+px-/, '/720px-');

      const summary: WikiMediaSummary = {
        title: data.title ?? key.replaceAll('_', ' '),
        description: data.description,
        extract: data.extract,
        thumbnailUrl: highResThumb,
        originalUrl: data.originalimage?.source,
        pageUrl:
          data.content_urls?.desktop?.page ??
          `https://en.wikipedia.org/wiki/${encodeURIComponent(key)}`,
        cachedAt: Date.now(),
      };

      memoryCache.set(key, summary);
      writeDiskCache(key, summary);
      return summary;
    } catch {
      return null;
    } finally {
      window.clearTimeout(timer);
      inFlight.delete(key);
    }
  })();

  inFlight.set(key, request);
  return request;
}
