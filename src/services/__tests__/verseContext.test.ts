import { describe, expect, it } from 'vitest';
import { parseVerseOrKeyword } from '../verseParser';
import { resolveVerseContext, searchGlobalEntities } from '../verseContext';
import { sanitizeStudyState } from '../storage';

describe('verseContext & storage sanitization', () => {
  it('resolves Genesis 12:1-3 to Patriarchs era with matched event and locations', () => {
    const parsed = parseVerseOrKeyword('Gen 12:1-3');
    expect(parsed.kind).toBe('verse');
    if (parsed.kind !== 'verse') return;

    const ctx = resolveVerseContext(parsed);
    expect(ctx.book.id).toBe('gen');
    expect(ctx.primaryEra.id).toBe('era-patriarchs');
    expect(ctx.matchedEvents.length).toBeGreaterThan(0);
    expect(ctx.matchedEvents[0].matchReason).toBe('Exact Chapter/Verse Match');
    expect(ctx.locations.length).toBeGreaterThan(0);
    expect(ctx.plainInsight.plainEnglishSummary.length).toBeGreaterThan(20);
  });

  it('places Job 1:1 chronologically in the Patriarchal era rather than after Esther', () => {
    const parsed = parseVerseOrKeyword('Job 1:1');
    expect(parsed.kind).toBe('verse');
    if (parsed.kind !== 'verse') return;

    const ctx = resolveVerseContext(parsed);
    expect(ctx.book.canonicalOrder).toBe(18);
    expect(ctx.book.chronologicalOrder).toBe(2);
    expect(ctx.primaryEra.id).toBe('era-patriarchs');
  });

  it('resolves Exodus 14:21 and Romans 8:28 to their accurate eras', () => {
    const exoParsed = parseVerseOrKeyword('Exo 14:21');
    expect(exoParsed.kind).toBe('verse');
    if (exoParsed.kind === 'verse') {
      const ctx = resolveVerseContext(exoParsed);
      expect(ctx.primaryEra.id).toBe('era-exodus');
      expect(ctx.chronologicalPercent).toBeGreaterThan(10);
    }

    const romParsed = parseVerseOrKeyword('Rom 8:28');
    expect(romParsed.kind).toBe('verse');
    if (romParsed.kind === 'verse') {
      const ctx = resolveVerseContext(romParsed);
      expect(ctx.book.id).toBe('rom');
      expect(ctx.primaryEra.id).toBe('era-early-church');
      expect(ctx.chronologicalPercent).toBeGreaterThan(80);
    }
  });

  it('returns multi-entity hits for keyword searches', () => {
    const hits = searchGlobalEntities('covenant');
    expect(hits.glossary.some((g) => g.id === 'gl-covenant')).toBe(true);
    expect(hits.events.length).toBeGreaterThan(0);
  });

  it('migrates legacy Bahasa Melayu ("ms") companionLanguage cleanly to "off"', () => {
    const migrated = sanitizeStudyState(
      {
        companionLanguage: 'ms',
        preferredTranslation: 'bbe',
        fontScaleIdx: 2,
        speechRate: 0.75,
        wordHelperOn: false,
        completedEventIds: ['evt-creation'],
      },
      'light',
    );
    expect(migrated.companionLanguage).toBe('off');
    expect(migrated.preferredTranslation).toBe('bbe');
    expect(migrated.fontScaleIdx).toBe(2);
    expect(migrated.speechRate).toBe(0.75);
    expect(migrated.wordHelperOn).toBe(false);
    expect(migrated.completedEventIds).toEqual(['evt-creation']);

    const zhKept = sanitizeStudyState({ companionLanguage: 'zh' }, 'dark');
    expect(zhKept.companionLanguage).toBe('zh');
    expect(zhKept.theme).toBe('dark');
  });
});
