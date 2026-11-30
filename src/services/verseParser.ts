import { BOOKS, BOOK_MAP } from '../data';

export interface ParsedVerseReference {
  kind: 'verse';
  raw: string;
  bookId: string;
  bookName: string;
  chapter?: number;
  verseStart?: number;
  verseEnd?: number;
  /** Human-readable normalized label (e.g. "Genesis 12:1-3") */
  canonicalRef: string;
  /** Safe reference string formatted for bible-api.com (e.g. "Genesis 12:1-3" or "Psalm 23") */
  apiRef: string;
}

export interface ParsedKeywordQuery {
  kind: 'keyword';
  raw: string;
  normalized: string;
}

export type ParsedQuery = ParsedVerseReference | ParsedKeywordQuery;

const BOOK_ALIASES: Record<string, string[]> = {
  gen: ['genesis', 'gen', 'ge', 'gn'],
  exo: ['exodus', 'exod', 'exo', 'ex'],
  lev: ['leviticus', 'lev', 'le', 'lv'],
  num: ['numbers', 'num', 'nu', 'nm', 'nb'],
  deu: ['deuteronomy', 'deut', 'deu', 'dt'],
  jos: ['joshua', 'josh', 'jos', 'jsh'],
  jdg: ['judges', 'judg', 'jdg', 'jg', 'jdgs'],
  rut: ['ruth', 'rut', 'rth', 'ru'],
  '1sa': ['1 samuel', '1samuel', '1 sam', '1sam', '1 sa', '1sa', 'i samuel', 'i sam', 'first samuel'],
  '2sa': ['2 samuel', '2samuel', '2 sam', '2sam', '2 sa', '2sa', 'ii samuel', 'ii sam', 'second samuel'],
  '1ki': ['1 kings', '1kings', '1 kgs', '1kgs', '1 ki', '1ki', '1 kg', '1kg', 'i kings', 'i kgs'],
  '2ki': ['2 kings', '2kings', '2 kgs', '2kgs', '2 ki', '2ki', '2 kg', '2kg', 'ii kings', 'ii kgs'],
  '1ch': ['1 chronicles', '1chronicles', '1 chron', '1chron', '1 chr', '1chr', '1 ch', '1ch', 'i chronicles', 'i chr'],
  '2ch': ['2 chronicles', '2chronicles', '2 chron', '2chron', '2 chr', '2chr', '2 ch', '2ch', 'ii chronicles', 'ii chr'],
  ezr: ['ezra', 'ezr', 'ez'],
  neh: ['nehemiah', 'neh', 'ne'],
  est: ['esther', 'esth', 'est', 'es'],
  job: ['job', 'jb'],
  psa: ['psalms', 'psalm', 'psa', 'ps', 'pslm', 'psm'],
  pro: ['proverbs', 'prov', 'pro', 'prv', 'pr'],
  ecc: ['ecclesiastes', 'eccles', 'eccl', 'ecc', 'ec', 'qoh'],
  sng: ['song of solomon', 'song of songs', 'songs', 'song', 'sos', 'sng', 'so', 'canticles'],
  isa: ['isaiah', 'isa', 'is'],
  jer: ['jeremiah', 'jer', 'je', 'jr'],
  lam: ['lamentations', 'lam', 'la'],
  ezk: ['ezekiel', 'ezek', 'ezk', 'eze'],
  dan: ['daniel', 'dan', 'da', 'dn'],
  hos: ['hosea', 'hos', 'ho'],
  jol: ['joel', 'jol', 'jl'],
  amo: ['amos', 'amo', 'am'],
  oba: ['obadiah', 'obad', 'oba', 'ob'],
  jon: ['jonah', 'jon', 'jnh'],
  mic: ['micah', 'mic', 'mc'],
  nah: ['nahum', 'nah', 'na'],
  hab: ['habakkuk', 'hab', 'hb'],
  zep: ['zephaniah', 'zeph', 'zep', 'zp'],
  hag: ['haggai', 'hag', 'hg'],
  zec: ['zechariah', 'zech', 'zec', 'zc'],
  mal: ['malachi', 'mal', 'ml'],
  mat: ['matthew', 'matt', 'mat', 'mt'],
  mrk: ['mark', 'mrk', 'mk', 'mr'],
  luk: ['luke', 'luk', 'lk'],
  jhn: ['john', 'jhn', 'jn', 'joh'],
  act: ['acts', 'act', 'ac', 'acts of the apostles'],
  rom: ['romans', 'rom', 'ro', 'rm'],
  '1co': ['1 corinthians', '1corinthians', '1 cor', '1cor', '1 co', '1co', 'i corinthians', 'i cor'],
  '2co': ['2 corinthians', '2corinthians', '2 cor', '2cor', '2 co', '2co', 'ii corinthians', 'ii cor'],
  gal: ['galatians', 'gal', 'ga'],
  eph: ['ephesians', 'eph', 'ep'],
  php: ['philippians', 'phil', 'php', 'pp'],
  col: ['colossians', 'col', 'co'],
  '1th': ['1 thessalonians', '1thessalonians', '1 thess', '1thess', '1 thes', '1thes', '1 th', '1th', 'i thessalonians', 'i thess'],
  '2th': ['2 thessalonians', '2thessalonians', '2 thess', '2thess', '2 thes', '2thes', '2 th', '2th', 'ii thessalonians', 'ii thess'],
  '1ti': ['1 timothy', '1timothy', '1 tim', '1tim', '1 ti', '1ti', 'i timothy', 'i tim'],
  '2ti': ['2 timothy', '2timothy', '2 tim', '2tim', '2 ti', '2ti', 'ii timothy', 'ii tim'],
  tit: ['titus', 'tit', 'ti'],
  phm: ['philemon', 'philem', 'phlm', 'phm', 'pm'],
  heb: ['hebrews', 'heb', 'he'],
  jas: ['james', 'jas', 'jam', 'jm'],
  '1pe': ['1 peter', '1peter', '1 pet', '1pet', '1 pe', '1pe', '1 pt', '1pt', 'i peter', 'i pet'],
  '2pe': ['2 peter', '2peter', '2 pet', '2pet', '2 pe', '2pe', '2 pt', '2pt', 'ii peter', 'ii pet'],
  '1jn': ['1 john', '1john', '1 jn', '1jn', '1 jhn', '1jhn', '1 joh', 'i john', 'i jn'],
  '2jn': ['2 john', '2john', '2 jn', '2jn', '2 jhn', '2jhn', '2 joh', 'ii john', 'ii jn'],
  '3jn': ['3 john', '3john', '3 jn', '3jn', '3 jhn', '3jhn', '3 joh', 'iii john', 'iii jn'],
  jud: ['jude', 'jud', 'jd'],
  rev: ['revelation', 'revelations', 'rev', 're', 'rv', 'apocalypse'],
};

const ALIAS_TO_BOOK_ID = new Map<string, string>();
const SORTED_ALIASES: string[] = [];

for (const [bookId, aliases] of Object.entries(BOOK_ALIASES)) {
  for (const alias of aliases) {
    const clean = alias.toLowerCase().replace(/\s+/g, ' ').trim();
    if (!ALIAS_TO_BOOK_ID.has(clean)) {
      ALIAS_TO_BOOK_ID.set(clean, bookId);
      SORTED_ALIASES.push(clean);
    }
  }
}
// Ensure every book's exact name is also indexed
for (const b of BOOKS) {
  const clean = b.name.toLowerCase();
  if (!ALIAS_TO_BOOK_ID.has(clean)) {
    ALIAS_TO_BOOK_ID.set(clean, b.id);
    SORTED_ALIASES.push(clean);
  }
}

// Match longest alias first so "1 john" beats "john", "song of solomon" beats "song"
SORTED_ALIASES.sort((a, b) => b.length - a.length);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const BOOK_PREFIX_PATTERN = SORTED_ALIASES.map(escapeRegex).join('|');
// Matches: "<book> <chapter>[:<verseStart>[-<verseEnd>]]" OR "<book>" when standalone exact book name with optional chapter
const VERSE_REGEX = new RegExp(
  `^(${BOOK_PREFIX_PATTERN})\\.?\\s*(?:(\\d{1,3})(?:\\s*[:v.]\\s*(\\d{1,3})(?:\\s*[-–—]\\s*(\\d{1,3}))?)?)?$`,
  'i',
);

// Single-chapter books so "Jude 1-5" or "Philemon 8" resolves cleanly
const SINGLE_CHAPTER_BOOKS = new Set(['oba', 'phm', '2jn', '3jn', 'jud']);

/**
 * Parses messy user input into either a structured Bible verse reference
 * (supporting all 66 books & common abbreviations) or a keyword search query.
 */
export function parseVerseOrKeyword(input: string): ParsedQuery {
  const raw = input.trim();
  if (!raw) {
    return { kind: 'keyword', raw: '', normalized: '' };
  }

  // Normalize punctuation/spacing: "1cor 13:4-7", "gen12:1-3", "ps. 23"
  const cleaned = raw
    .replace(/\s+/g, ' ')
    .replace(/\.(\s)/g, '$1')
    .replace(/\.$/, '')
    // Insert space between trailing letters of book name and chapter digits (e.g., "gen12:1" -> "gen 12:1")
    .replace(/^((?:[1-3i]+\s*)?[a-z]+(?:\s+of\s+[a-z]+)?)\s*(\d)/i, '$1 $2')
    .trim();

  const match = VERSE_REGEX.exec(cleaned);
  if (match) {
    const matchedAlias = match[1].toLowerCase().replace(/\s+/g, ' ').trim();
    const bookId = ALIAS_TO_BOOK_ID.get(matchedAlias);
    const book = bookId ? BOOK_MAP.get(bookId) : undefined;

    if (book) {
      let chapter = match[2] ? parseInt(match[2], 10) : undefined;
      let verseStart = match[3] ? parseInt(match[3], 10) : undefined;
      let verseEnd = match[4] ? parseInt(match[4], 10) : undefined;

      // Avoid hijacking single-word character/topic searches unless it includes a chapter OR exact unambiguous book name
      // e.g. "Job" or "Ruth" or "Daniel" or "Mark" alone without a chapter is often a character lookup,
      // UNLESS user specifically queries with a chapter (e.g., "job 1", "ruth 1:16", "ps 23").
      const AMBIGUOUS_PERSON_BOOKS = new Set([
        'job', 'rut', 'ezr', 'neh', 'est', 'isa', 'jer', 'ezk', 'dan',
        'hos', 'jol', 'amo', 'oba', 'jon', 'mic', 'nah', 'hab', 'zep',
        'hag', 'zec', 'mal', 'mat', 'mrk', 'luk', 'jhn', 'tit', 'phm',
        'jas', 'jud',
      ]);

      if (chapter === undefined && AMBIGUOUS_PERSON_BOOKS.has(book.id)) {
        return {
          kind: 'keyword',
          raw,
          normalized: raw.toLowerCase(),
        };
      }

      // Clamp chapter to valid range for the book (or handle single-chapter shorthand like "Philemon 8")
      if (chapter !== undefined) {
        if (SINGLE_CHAPTER_BOOKS.has(book.id) && verseStart === undefined && chapter > 1) {
          verseStart = chapter;
          chapter = 1;
        } else {
          chapter = Math.max(1, Math.min(chapter, book.chapters));
        }
      }

      if (verseStart !== undefined && verseEnd !== undefined && verseEnd < verseStart) {
        [verseStart, verseEnd] = [verseEnd, verseStart];
      }

      const apiBookName = book.id === 'psa' ? 'Psalm' : book.name;
      const effectiveChapter = chapter ?? 1;

      let refSuffix = '';
      if (chapter !== undefined) {
        refSuffix = ` ${chapter}`;
        if (verseStart !== undefined) {
          refSuffix += `:${verseStart}`;
          if (verseEnd !== undefined) {
            refSuffix += `-${verseEnd}`;
          }
        }
      } else {
        // Whole book queried (e.g., "Genesis" or "Romans") -> load Chapter 1 as opening passage
        refSuffix = ` ${effectiveChapter}`;
      }

      const canonicalRef = `${book.name}${refSuffix}`;
      const apiRef = `${apiBookName}${refSuffix}`;

      return {
        kind: 'verse',
        raw,
        bookId: book.id,
        bookName: book.name,
        chapter: effectiveChapter,
        verseStart,
        verseEnd,
        canonicalRef,
        apiRef,
      };
    }
  }

  return {
    kind: 'keyword',
    raw,
    normalized: raw.toLowerCase(),
  };
}

/**
 * Parses an event's scriptureRef string (like "Genesis 12:1-9" or "Exodus 14:1-31")
 * so the cross-reference engine can score exact chapter/verse overlap.
 */
export function parseEventScriptureRef(ref: string): ParsedVerseReference | null {
  const parsed = parseVerseOrKeyword(ref);
  return parsed.kind === 'verse' ? parsed : null;
}
