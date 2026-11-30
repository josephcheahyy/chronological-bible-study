import { ERAS } from './eras';
import { BOOKS } from './books';
import { LOCATIONS } from './locations';
import { CHARACTERS } from './characters';
import { EVENTS } from './events';
import { JOURNEYS } from './journeys';
import type { BibleEvent, Book, Character, Era, Journey, Location } from './schema';

export * from './schema';
export * from './mediaCatalog';
export * from './worldHistory';
export * from './bibleGlossary';
export * from './plainInsights';
export { ERAS, BOOKS, LOCATIONS, CHARACTERS, EVENTS, JOURNEYS };

export const ERA_MAP = new Map<string, Era>(ERAS.map((e) => [e.id, e]));
export const BOOK_MAP = new Map<string, Book>(BOOKS.map((b) => [b.id, b]));
export const LOCATION_MAP = new Map<string, Location>(LOCATIONS.map((l) => [l.id, l]));
export const CHARACTER_MAP = new Map<string, Character>(CHARACTERS.map((c) => [c.id, c]));
export const EVENT_MAP = new Map<string, BibleEvent>(EVENTS.map((e) => [e.id, e]));
export const JOURNEY_MAP = new Map<string, Journey>(JOURNEYS.map((j) => [j.id, j]));

export function getEventsForEra(eraId: string): BibleEvent[] {
  return EVENTS.filter((e) => e.eraId === eraId).sort(
    (a, b) => a.chronologicalOrder - b.chronologicalOrder,
  );
}

export function getEventsForLocation(locationId: string): BibleEvent[] {
  return EVENTS.filter((e) => e.locationIds.includes(locationId)).sort(
    (a, b) => a.chronologicalOrder - b.chronologicalOrder,
  );
}

export function getEventsForCharacter(characterId: string): BibleEvent[] {
  return EVENTS.filter((e) => e.characterIds.includes(characterId)).sort(
    (a, b) => a.chronologicalOrder - b.chronologicalOrder,
  );
}

export function getEventsForBook(bookId: string): BibleEvent[] {
  return EVENTS.filter((e) => e.bookIds.includes(bookId)).sort(
    (a, b) => a.chronologicalOrder - b.chronologicalOrder,
  );
}

export function getBooksForEra(eraId: string): Book[] {
  return BOOKS.filter((b) => b.eraIds.includes(eraId)).sort(
    (a, b) => a.chronologicalOrder - b.chronologicalOrder,
  );
}

/**
 * Returns characters whose active chronological windows overlap with the target character.
 * Powers the "Who Lived at the Same Time?" explorer feature.
 */
export function getContemporaries(character: Character): Character[] {
  return CHARACTERS.filter((other) => {
    if (other.id === character.id) return false;
    const start = Math.max(character.activeStartYear, other.activeStartYear);
    const end = Math.min(character.activeEndYear, other.activeEndYear);
    return start <= end;
  }).sort((a, b) => a.firstAppearanceOrder - b.firstAppearanceOrder);
}

export function formatYear(year: number): string {
  if (year < 0) return `${Math.abs(year)} BC`;
  if (year === 0) return '1 BC';
  return `AD ${year}`;
}

export function getBooksSorted(mode: 'canonical' | 'chronological'): Book[] {
  return [...BOOKS].sort((a, b) =>
    mode === 'canonical'
      ? a.canonicalOrder - b.canonicalOrder
      : a.chronologicalOrder - b.chronologicalOrder,
  );
}

export function getAdjacentEvents(eventId: string): {
  prev: BibleEvent | null;
  next: BibleEvent | null;
} {
  const sorted = [...EVENTS].sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
  const idx = sorted.findIndex((e) => e.id === eventId);
  return {
    prev: idx > 0 ? sorted[idx - 1] : null,
    next: idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null,
  };
}
