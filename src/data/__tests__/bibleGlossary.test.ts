import { describe, expect, it } from 'vitest';
import {
  BIBLE_GLOSSARY,
  extractGlossaryMatches,
  tokenizeWithGlossary,
} from '../bibleGlossary';

describe('bibleGlossary', () => {
  it('contains 100+ terms with Simplified Chinese translations and zero BM remnants', () => {
    expect(BIBLE_GLOSSARY.length).toBeGreaterThanOrEqual(100);
    for (const entry of BIBLE_GLOSSARY) {
      expect(entry.zhTerm, `Missing zhTerm on ${entry.id}`).toBeTruthy();
      expect(entry.zhMeaning, `Missing zhMeaning on ${entry.id}`).toBeTruthy();
      expect('msTerm' in entry).toBe(false);
      expect('msMeaning' in entry).toBe(false);
    }
  });

  it('tokenizes text losslessly with longest-match-first idioms', () => {
    const sample =
      'Yea, though I walk through the valley of the shadow of death, I will fear no iniquity.';
    const segments = tokenizeWithGlossary(sample);
    const reconstructed = segments.map((s) => s.text).join('');
    expect(reconstructed).toBe(sample);

    const matchedIds = segments.filter((s) => s.entry).map((s) => s.entry!.id);
    expect(matchedIds).toContain('gl-shadow-of-death');
    expect(matchedIds).toContain('gl-iniquity');
  });

  it('respects word boundaries and extracts unique glossary matches', () => {
    const text = 'He made a covenant, yes an eternal covenant, with mercy and grace.';
    const matches = extractGlossaryMatches(text);
    const ids = matches.map((m) => m.id);
    expect(ids.filter((id) => id === 'gl-covenant')).toHaveLength(1);
    expect(ids).toContain('gl-grace');
  });
});
