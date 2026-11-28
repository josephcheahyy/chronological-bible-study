export interface ScriptureVerse {
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface ScripturePassage {
  reference: string;
  translationName: string;
  verses: ScriptureVerse[];
  text: string;
  isOfflineFallback?: boolean;
  cachedAt?: number;
}

const CACHE_STORAGE_KEY = 'chronos-scripture-cache-v1';
const MAX_CACHE_ENTRIES = 60;
const memoryCache = new Map<string, ScripturePassage>();

function loadDiskCache(): Record<string, ScripturePassage> {
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ScripturePassage>;
  } catch {
    return {};
  }
}

function saveDiskCache(key: string, passage: ScripturePassage): void {
  try {
    const cache = loadDiskCache();
    cache[key] = passage;
    const entries = Object.entries(cache);
    if (entries.length > MAX_CACHE_ENTRIES) {
      entries.sort((a, b) => (a[1].cachedAt ?? 0) - (b[1].cachedAt ?? 0));
      const trimmed = Object.fromEntries(entries.slice(entries.length - MAX_CACHE_ENTRIES));
      window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(trimmed));
    } else {
      window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(cache));
    }
  } catch {
    // Ignore localStorage quota issues
  }
}

/**
 * Fetches World English Bible (public domain) passage from bible-api.com
 * with memory + localStorage caching and automatic offline fallback.
 */
export async function fetchScripturePassage(
  ref: string,
  fallbackExcerpt: string,
): Promise<ScripturePassage> {
  const normalizedKey = ref.trim().toLowerCase();

  const memHit = memoryCache.get(normalizedKey);
  if (memHit) return memHit;

  const diskCache = loadDiskCache();
  if (diskCache[normalizedKey]) {
    memoryCache.set(normalizedKey, diskCache[normalizedKey]);
    return diskCache[normalizedKey];
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 7000);

  try {
    const url = `https://bible-api.com/${encodeURIComponent(ref)}?translation=web`;
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = (await response.json()) as {
      reference?: string;
      translation_name?: string;
      verses?: ScriptureVerse[];
      text?: string;
    };

    if (!data.text && (!data.verses || data.verses.length === 0)) {
      throw new Error('Empty scripture payload');
    }

    const passage: ScripturePassage = {
      reference: data.reference ?? ref,
      translationName: data.translation_name ?? 'World English Bible (WEB)',
      verses: Array.isArray(data.verses) ? data.verses : [],
      text: data.text ?? '',
      isOfflineFallback: false,
      cachedAt: Date.now(),
    };

    memoryCache.set(normalizedKey, passage);
    saveDiskCache(normalizedKey, passage);
    return passage;
  } catch {
    return {
      reference: ref,
      translationName: 'Offline Study Summary (WEB)',
      verses: [],
      text: fallbackExcerpt,
      isOfflineFallback: true,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
