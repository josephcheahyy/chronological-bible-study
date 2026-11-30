import {
  BIBLE_GLOSSARY,
  BOOKS,
  BOOK_MAP,
  CHARACTERS,
  CHARACTER_MAP,
  ERAS,
  ERA_MAP,
  EVENTS,
  JOURNEYS,
  LOCATIONS,
  LOCATION_MAP,
  getPlainInsightForBook,
  getPlainInsightForEvent,
  getWorldHistoryForEra,
  type BibleEvent,
  type Book,
  type Character,
  type Era,
  type GlossaryEntry,
  type Journey,
  type Location,
  type PlainEnglishInsight,
  type ResearchNote,
  type WorldHistoryAnchor,
} from '../data';
import {
  parseEventScriptureRef,
  type ParsedVerseReference,
} from './verseParser';

export interface RankedEventMatch {
  event: BibleEvent;
  matchReason: 'Exact Chapter/Verse Match' | 'Same Bible Book' | 'Same Historical Era';
  score: number;
}

export interface VerseContextResult {
  parsed: ParsedVerseReference;
  book: Book;
  eras: Era[];
  primaryEra: Era;
  chronologicalPercent: number;
  matchedEvents: RankedEventMatch[];
  characters: Character[];
  locations: Location[];
  journeys: Journey[];
  researchNotes: ResearchNote[];
  worldHistory: WorldHistoryAnchor[];
  plainInsight: PlainEnglishInsight;
  fallbackExcerpt: string;
}

/**
 * Cross-references ANY parsed Bible verse against the entire Chronos Scripture graph:
 * Book metadata -> Historical Era(s) -> Ranked Timeline Events -> Characters ->
 * Atlas Locations & Journeys -> Archaeology Notes -> Plain-English Insights.
 */
export function resolveVerseContext(parsed: ParsedVerseReference): VerseContextResult {
  const book = BOOK_MAP.get(parsed.bookId) ?? BOOKS[0];

  // Score every event for exact verse overlap, same chapter, same book, or same era
  const scored: RankedEventMatch[] = [];

  for (const evt of EVENTS) {
    let bestScore = 0;
    let reason: RankedEventMatch['matchReason'] | null = null;

    // 1. Check exact chapter/verse overlap across evt.scriptureRefs
    for (const refStr of evt.scriptureRefs) {
      const refParsed = parseEventScriptureRef(refStr);
      if (!refParsed || refParsed.bookId !== book.id) continue;

      if (parsed.chapter !== undefined && refParsed.chapter === parsed.chapter) {
        // Exact chapter match! Check verse overlap if both specify verses
        if (parsed.verseStart !== undefined && refParsed.verseStart !== undefined) {
          const pStart = parsed.verseStart;
          const pEnd = parsed.verseEnd ?? parsed.verseStart;
          const eStart = refParsed.verseStart;
          const eEnd = refParsed.verseEnd ?? refParsed.verseStart;
          if (Math.max(pStart, eStart) <= Math.min(pEnd, eEnd)) {
            bestScore = Math.max(bestScore, 100);
            reason = 'Exact Chapter/Verse Match';
          } else {
            bestScore = Math.max(bestScore, 80);
            reason = 'Exact Chapter/Verse Match';
          }
        } else {
          bestScore = Math.max(bestScore, 90);
          reason = 'Exact Chapter/Verse Match';
        }
      }
    }

    // 2. Same book fallback
    if (bestScore === 0 && evt.bookIds.includes(book.id)) {
      bestScore = 50;
      reason = 'Same Bible Book';
    }

    // 3. Same era fallback
    if (bestScore === 0 && book.eraIds.includes(evt.eraId)) {
      bestScore = 20;
      reason = 'Same Historical Era';
    }

    if (reason) {
      scored.push({ event: evt, matchReason: reason, score: bestScore });
    }
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      a.event.chronologicalOrder - b.event.chronologicalOrder,
  );

  // Keep the most relevant events (all exact matches, or up to 6 same-book/same-era events)
  const exactMatches = scored.filter((s) => s.score >= 80);
  const matchedEvents =
    exactMatches.length > 0
      ? scored.slice(0, Math.max(4, exactMatches.length))
      : scored.slice(0, 6);

  // Resolve Eras (prioritize exact-matched event's era if present, otherwise book's eras)
  const eraIdsOrdered: string[] = [];
  if (exactMatches[0]) {
    eraIdsOrdered.push(exactMatches[0].event.eraId);
  }
  for (const eid of book.eraIds) {
    if (!eraIdsOrdered.includes(eid)) eraIdsOrdered.push(eid);
  }
  const eras = eraIdsOrdered
    .map((id) => ERA_MAP.get(id))
    .filter((e): e is Era => Boolean(e));
  const primaryEra = eras[0] ?? ERAS[0];

  const chronologicalPercent = Math.round(
    ((primaryEra.order - 1) / (ERAS.length - 1)) * 100,
  );

  // Aggregate linked Characters
  const charIdSet = new Set<string>();
  for (const m of matchedEvents) {
    for (const cid of m.event.characterIds) charIdSet.add(cid);
  }
  if (charIdSet.size === 0) {
    for (const ch of CHARACTERS) {
      if (ch.eraIds.includes(primaryEra.id)) charIdSet.add(ch.id);
    }
  }
  const characters = Array.from(charIdSet)
    .map((id) => CHARACTER_MAP.get(id))
    .filter((c): c is Character => Boolean(c))
    .sort((a, b) => a.firstAppearanceOrder - b.firstAppearanceOrder)
    .slice(0, 8);

  // Aggregate linked Locations
  const locIdSet = new Set<string>();
  for (const m of matchedEvents) {
    for (const lid of m.event.locationIds) locIdSet.add(lid);
  }
  const locations = Array.from(locIdSet)
    .map((id) => LOCATION_MAP.get(id))
    .filter((l): l is Location => Boolean(l));

  // Linked Journeys matching this era or any matched location
  const journeys = JOURNEYS.filter(
    (j) =>
      eraIdsOrdered.includes(j.eraId) ||
      j.waypoints.some((wp) => locIdSet.has(wp.locationId)),
  ).slice(0, 2);

  // Aggregate Archaeology & Research Notes
  const researchNotes: ResearchNote[] = [];
  const seenNoteTitles = new Set<string>();
  for (const m of matchedEvents) {
    for (const note of m.event.researchNotes) {
      if (!seenNoteTitles.has(note.title)) {
        seenNoteTitles.add(note.title);
        researchNotes.push(note);
      }
    }
    if (researchNotes.length >= 4) break;
  }

  // World History Sync anchors for primary era
  const worldHistory = getWorldHistoryForEra(primaryEra.id);

  // Plain-English Insight (exact event insight if chapter/verse overlapped, else book insight)
  const plainInsight = exactMatches[0]
    ? getPlainInsightForEvent(exactMatches[0].event.id)
    : getPlainInsightForBook(book.id);

  const fallbackExcerpt =
    exactMatches[0]?.event.fallbackExcerpt ??
    `${parsed.canonicalRef} — ${plainInsight.plainEnglishSummary}`;

  return {
    parsed,
    book,
    eras,
    primaryEra,
    chronologicalPercent,
    matchedEvents,
    characters,
    locations,
    journeys,
    researchNotes,
    worldHistory,
    plainInsight,
    fallbackExcerpt,
  };
}

export interface GlobalSearchResults {
  events: BibleEvent[];
  characters: Character[];
  locations: Location[];
  books: Book[];
  glossary: GlossaryEntry[];
}

/**
 * Instant multi-entity keyword search powering the Global Ctrl+K Search Modal.
 */
export function searchGlobalEntities(query: string): GlobalSearchResults {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      events: EVENTS.slice(0, 4),
      characters: CHARACTERS.slice(0, 4),
      locations: LOCATIONS.slice(0, 4),
      books: BOOKS.slice(0, 4),
      glossary: BIBLE_GLOSSARY.slice(0, 4),
    };
  }

  const events = EVENTS.filter((e) =>
    `${e.title} ${e.summary} ${e.dateLabel} ${e.scriptureRefs.join(' ')} ${e.researchNotes
      .map((n) => n.title)
      .join(' ')}`
      .toLowerCase()
      .includes(q),
  ).slice(0, 6);

  const characters = CHARACTERS.filter((c) =>
    `${c.name} ${c.alsoKnownAs.join(' ')} ${c.role} ${c.shortBio}`
      .toLowerCase()
      .includes(q),
  ).slice(0, 6);

  const locations = LOCATIONS.filter((l) =>
    `${l.ancientName} ${l.modernName} ${l.region} ${l.significance}`
      .toLowerCase()
      .includes(q),
  ).slice(0, 5);

  const books = BOOKS.filter((b) =>
    `${b.name} ${b.category} ${b.coversPeriod} ${b.whyOutOfOrderNote}`
      .toLowerCase()
      .includes(q),
  ).slice(0, 6);

  const glossary = BIBLE_GLOSSARY.filter((g) =>
    `${g.term} ${g.aliases.join(' ')} ${g.simpleMeaning} ${g.originalWord ?? ''}`
      .toLowerCase()
      .includes(q),
  ).slice(0, 6);

  return { events, characters, locations, books, glossary };
}
