import { parseVerseOrKeyword } from './verseParser';
import type { CompanionLanguage } from './storage';

export type TranslationCode = 'bbe' | 'web' | 'kjv';

export const TRANSLATION_META: Record<
  TranslationCode,
  { code: TranslationCode; shortLabel: string; name: string; badge: string }
> = {
  bbe: {
    code: 'bbe',
    shortLabel: 'Simple English',
    name: 'Bible in Basic English (BBE)',
    badge: 'ESL Easy-Read (1,000-word vocab)',
  },
  web: {
    code: 'web',
    shortLabel: 'Modern (WEB)',
    name: 'World English Bible (WEB)',
    badge: 'Modern Public Domain',
  },
  kjv: {
    code: 'kjv',
    shortLabel: 'Classic (KJV)',
    name: 'King James Version (KJV)',
    badge: 'Classic 1611 English',
  },
};

/**
 * Verified Free Use Bible API (bible.helloao.org) 66-book public-domain translation IDs.
 * All 66 internal book IDs map 1:1 to uppercase USFM 3-letter codes (GEN..REV).
 */
export const COMPANION_LANG_META: Record<
  Exclude<CompanionLanguage, 'off'>,
  {
    code: Exclude<CompanionLanguage, 'off'>;
    label: string;
    shortLabel: string;
    primaryTranslationId: string;
    fallbackTranslationId?: string;
    translationName: string;
  }
> = {
  zh: {
    code: 'zh',
    label: '简体中文',
    shortLabel: '中文',
    primaryTranslationId: 'cmn_cu1', // 新标点和合本 (Chinese Union Version Simplified, 66 books)
    fallbackTranslationId: 'cmn_cbs', // 圣经当代译本 (Mandarin Contemporary Simplified, 66 books)
    translationName: '新标点和合本 (CUV 简体中文)',
  },
  ms: {
    code: 'ms',
    label: 'Bahasa Melayu',
    shortLabel: 'BM',
    primaryTranslationId: 'ind_ayt', // Alkitab Yang Terbuka (Modern Malay/Indonesian, 66 books)
    translationName: 'Alkitab Yang Terbuka (BM / Alkitab)',
  },
};

export interface ScriptureVerse {
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface ScripturePassage {
  reference: string;
  translationCode: string;
  translationName: string;
  verses: ScriptureVerse[];
  text: string;
  isOfflineFallback?: boolean;
  fellBackFrom?: TranslationCode;
  cachedAt?: number;
}

const CACHE_STORAGE_KEY = 'chronos-scripture-cache-v3';
const MAX_CACHE_ENTRIES = 140;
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

async function fetchSingleTranslation(
  ref: string,
  translation: TranslationCode,
): Promise<ScripturePassage | null> {
  const normalizedKey = `${translation}:${ref.trim().toLowerCase()}`;

  const memHit = memoryCache.get(normalizedKey);
  if (memHit) return memHit;

  const diskCache = loadDiskCache();
  if (diskCache[normalizedKey]) {
    memoryCache.set(normalizedKey, diskCache[normalizedKey]);
    return diskCache[normalizedKey];
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 8000);

  try {
    const url = `https://bible-api.com/${encodeURIComponent(ref)}?translation=${translation}`;
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) return null;

    const data = (await response.json()) as {
      reference?: string;
      translation_name?: string;
      verses?: ScriptureVerse[];
      text?: string;
    };

    if (!data.text && (!data.verses || data.verses.length === 0)) {
      return null;
    }

    const passage: ScripturePassage = {
      reference: data.reference ?? ref,
      translationCode: translation,
      translationName: data.translation_name ?? TRANSLATION_META[translation].name,
      verses: Array.isArray(data.verses) ? data.verses : [],
      text: data.text ?? '',
      isOfflineFallback: false,
      cachedAt: Date.now(),
    };

    memoryCache.set(normalizedKey, passage);
    saveDiskCache(normalizedKey, passage);
    return passage;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

interface HelloAoVerseItem {
  type?: string;
  number?: number;
  content?: Array<string | { text?: string; lineBreak?: boolean; noteId?: number }>;
}

async function fetchHelloAoChapter(
  translationId: string,
  usfmBook: string,
  chapter: number,
): Promise<ScriptureVerse[] | null> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 8500);

  try {
    const url = `https://bible.helloao.org/api/${encodeURIComponent(translationId)}/${encodeURIComponent(usfmBook)}/${chapter}.json`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      book?: { commonName?: string; name?: string };
      chapter?: { content?: HelloAoVerseItem[] };
    };
    const items = data.chapter?.content;
    if (!Array.isArray(items)) return null;

    const bookName = data.book?.commonName ?? data.book?.name ?? usfmBook;
    const verses: ScriptureVerse[] = [];

    for (const item of items) {
      if (item.type !== 'verse' || typeof item.number !== 'number' || !Array.isArray(item.content)) {
        continue;
      }
      const text = item.content
        .map((part) => {
          if (typeof part === 'string') return part;
          if (typeof part?.text === 'string') return part.text;
          if (part?.lineBreak) return ' ';
          return '';
        })
        .join('')
        .replace(/\s+/g, ' ')
        .trim();

      if (text) {
        verses.push({
          book_name: bookName,
          chapter,
          verse: item.number,
          text,
        });
      }
    }

    return verses.length > 0 ? verses : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

/**
 * Fetches Simplified Chinese (cmn_cu1 / cmn_cbs) or Bahasa Melayu (ind_ayt) scripture
 * from the free, zero-API-key, CORS-enabled Free Use Bible API (bible.helloao.org).
 */
export async function fetchCompanionPassage(
  ref: string,
  lang: Exclude<CompanionLanguage, 'off'>,
): Promise<ScripturePassage> {
  const meta = COMPANION_LANG_META[lang];
  const normalizedKey = `companion:${lang}:${ref.trim().toLowerCase()}`;

  const memHit = memoryCache.get(normalizedKey);
  if (memHit) return memHit;

  const diskCache = loadDiskCache();
  if (diskCache[normalizedKey]) {
    memoryCache.set(normalizedKey, diskCache[normalizedKey]);
    return diskCache[normalizedKey];
  }

  const parsed = parseVerseOrKeyword(ref);
  if (parsed.kind !== 'verse') {
    return {
      reference: ref,
      translationCode: lang,
      translationName: meta.translationName,
      verses: [],
      text:
        lang === 'zh'
          ? '离线或暂无法解析此经文范围。'
          : 'Teks bahasa pendamping tidak tersedia untuk rujukan ini buat sementara waktu.',
      isOfflineFallback: true,
    };
  }

  const usfm = parsed.bookId.toUpperCase();
  const chapter = parsed.chapter ?? 1;

  let allChapterVerses = await fetchHelloAoChapter(meta.primaryTranslationId, usfm, chapter);
  if (!allChapterVerses && meta.fallbackTranslationId) {
    allChapterVerses = await fetchHelloAoChapter(meta.fallbackTranslationId, usfm, chapter);
  }

  if (!allChapterVerses) {
    return {
      reference: parsed.canonicalRef,
      translationCode: lang,
      translationName: meta.translationName,
      verses: [],
      text:
        lang === 'zh'
          ? '当前处于离线状态或该章节暂不可用。您仍可点击英文经文中的高亮词汇查看离线中文解释。'
          : 'Teks luar talian atau belum tersedia buat masa ini. Anda masih boleh mengetik perkataan bertanda untuk maksud BM luar talian.',
      isOfflineFallback: true,
    };
  }

  const filtered =
    parsed.verseStart !== undefined
      ? allChapterVerses.filter((v) => {
          const end = parsed.verseEnd ?? parsed.verseStart!;
          return v.verse >= parsed.verseStart! && v.verse <= end;
        })
      : allChapterVerses;

  const finalVerses = filtered.length > 0 ? filtered : allChapterVerses;
  const passage: ScripturePassage = {
    reference: `${finalVerses[0].book_name} ${chapter}${
      parsed.verseStart !== undefined
        ? `:${parsed.verseStart}${parsed.verseEnd ? `-${parsed.verseEnd}` : ''}`
        : ''
    }`,
    translationCode: lang,
    translationName: meta.translationName,
    verses: finalVerses,
    text: finalVerses.map((v) => v.text).join(' '),
    isOfflineFallback: false,
    cachedAt: Date.now(),
  };

  memoryCache.set(normalizedKey, passage);
  saveDiskCache(normalizedKey, passage);
  return passage;
}

/**
 * Fetches English Bible passages from bible-api.com (BBE / WEB / KJV) with caching & fallback.
 */
export async function fetchScripturePassage(
  ref: string,
  fallbackExcerpt: string,
  translation: TranslationCode = 'web',
): Promise<ScripturePassage> {
  const primary = await fetchSingleTranslation(ref, translation);
  if (primary) return primary;

  if (translation !== 'web') {
    const webFallback = await fetchSingleTranslation(ref, 'web');
    if (webFallback) {
      return {
        ...webFallback,
        fellBackFrom: translation,
      };
    }
  }

  return {
    reference: ref,
    translationCode: translation,
    translationName: 'Offline Study Summary',
    verses: [],
    text: fallbackExcerpt,
    isOfflineFallback: true,
  };
}

/**
 * Fetches WEB (Modern) and BBE (Simple English) in parallel for verse-aligned comparison.
 */
export async function fetchSideBySidePassages(
  ref: string,
  fallbackExcerpt: string,
): Promise<{ web: ScripturePassage; bbe: ScripturePassage }> {
  const [web, bbe] = await Promise.all([
    fetchScripturePassage(ref, fallbackExcerpt, 'web'),
    fetchScripturePassage(ref, fallbackExcerpt, 'bbe'),
  ]);
  return { web, bbe };
}
