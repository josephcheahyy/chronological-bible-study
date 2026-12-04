import { describe, expect, it } from 'vitest';
import { parseVerseOrKeyword } from '../verseParser';

describe('verseParser', () => {
  it('parses standard book + chapter + verse ranges', () => {
    const res = parseVerseOrKeyword('Gen 12:1-3');
    expect(res.kind).toBe('verse');
    if (res.kind === 'verse') {
      expect(res.bookId).toBe('gen');
      expect(res.bookName).toBe('Genesis');
      expect(res.chapter).toBe(12);
      expect(res.verseStart).toBe(1);
      expect(res.verseEnd).toBe(3);
      expect(res.canonicalRef).toBe('Genesis 12:1-3');
    }
  });

  it('parses numbered books with and without spaces', () => {
    const compact = parseVerseOrKeyword('1cor 13');
    expect(compact.kind).toBe('verse');
    if (compact.kind === 'verse') {
      expect(compact.bookId).toBe('1co');
      expect(compact.chapter).toBe(13);
      expect(compact.verseStart).toBeUndefined();
    }

    const spaced = parseVerseOrKeyword('1 cor 13:4-7');
    expect(spaced.kind).toBe('verse');
    if (spaced.kind === 'verse') {
      expect(spaced.bookId).toBe('1co');
      expect(spaced.chapter).toBe(13);
      expect(spaced.verseStart).toBe(4);
      expect(spaced.verseEnd).toBe(7);
    }
  });

  it('parses common short abbreviations across OT and NT', () => {
    const cases: Array<[string, string, number, number | undefined]> = [
      ['ps 23', 'psa', 23, undefined],
      ['jn 3:16', 'jhn', 3, 16],
      ['exo 14:21', 'exo', 14, 21],
      ['rom 8:28', 'rom', 8, 28],
      ['job 1:1', 'job', 1, 1],
      ['rev 21:1-4', 'rev', 21, 1],
    ];

    for (const [input, bookId, chapter, verseStart] of cases) {
      const parsed = parseVerseOrKeyword(input);
      expect(parsed.kind).toBe('verse');
      if (parsed.kind === 'verse') {
        expect(parsed.bookId).toBe(bookId);
        expect(parsed.chapter).toBe(chapter);
        expect(parsed.verseStart).toBe(verseStart);
      }
    }
  });

  it('falls back to keyword query for topics and names', () => {
    for (const topic of ['david', 'burning bush', 'covenant', 'Babylon']) {
      const parsed = parseVerseOrKeyword(topic);
      expect(parsed.kind).toBe('keyword');
      if (parsed.kind === 'keyword') {
        expect(parsed.normalized).toBe(topic.toLowerCase());
      }
    }
  });
});
