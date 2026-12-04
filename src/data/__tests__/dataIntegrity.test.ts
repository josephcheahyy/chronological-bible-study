import { describe, expect, it } from 'vitest';
import {
  BOOKS,
  BOOK_MAP,
  CHARACTERS,
  CHARACTER_MAP,
  ERAS,
  ERA_MAP,
  EVENTS,
  EVENT_MAP,
  JOURNEYS,
  LOCATIONS,
  LOCATION_MAP,
} from '../index';

describe('Chronos Scripture relational dataset integrity', () => {
  it('has exactly 14 chronological eras ordered 1..14', () => {
    expect(ERAS).toHaveLength(14);
    const orders = ERAS.map((e) => e.order).sort((a, b) => a - b);
    expect(orders).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
  });

  it('has exactly 66 books with unique 1..66 canonical and chronological orders', () => {
    expect(BOOKS).toHaveLength(66);

    const canonicalOrders = BOOKS.map((b) => b.canonicalOrder).sort((a, b) => a - b);
    const chronoOrders = BOOKS.map((b) => b.chronologicalOrder).sort((a, b) => a - b);
    const expected = Array.from({ length: 66 }, (_, i) => i + 1);

    expect(canonicalOrders).toEqual(expected);
    expect(chronoOrders).toEqual(expected);

    for (const book of BOOKS) {
      expect(book.chapters).toBeGreaterThanOrEqual(1);
      for (const eraId of book.eraIds) {
        expect(ERA_MAP.has(eraId), `Book ${book.id} references missing era ${eraId}`).toBe(true);
      }
    }
  });

  it('has zero broken foreign keys or duplicate chronological orders across events', () => {
    const seenOrders = new Set<number>();
    for (const evt of EVENTS) {
      expect(seenOrders.has(evt.chronologicalOrder), `Duplicate order ${evt.chronologicalOrder}`).toBe(
        false,
      );
      seenOrders.add(evt.chronologicalOrder);

      expect(ERA_MAP.has(evt.eraId), `Event ${evt.id} missing era ${evt.eraId}`).toBe(true);
      for (const bookId of evt.bookIds) {
        expect(BOOK_MAP.has(bookId), `Event ${evt.id} missing book ${bookId}`).toBe(true);
      }
      for (const charId of evt.characterIds) {
        expect(CHARACTER_MAP.has(charId), `Event ${evt.id} missing character ${charId}`).toBe(true);
      }
      for (const locId of evt.locationIds) {
        expect(LOCATION_MAP.has(locId), `Event ${evt.id} missing location ${locId}`).toBe(true);
      }
    }
  });

  it('has valid character references (eras, parents, children, events)', () => {
    expect(CHARACTERS.length).toBeGreaterThanOrEqual(30);
    for (const ch of CHARACTERS) {
      expect(
        EVENT_MAP.has(ch.firstAppearanceEventId),
        `Character ${ch.id} missing firstAppearanceEventId ${ch.firstAppearanceEventId}`,
      ).toBe(true);

      for (const eraId of ch.eraIds) {
        expect(ERA_MAP.has(eraId), `Character ${ch.id} missing era ${eraId}`).toBe(true);
      }
      for (const evtId of ch.keyEvents) {
        expect(EVENT_MAP.has(evtId), `Character ${ch.id} missing keyEvent ${evtId}`).toBe(true);
      }
      for (const pId of ch.parents ?? []) {
        expect(CHARACTER_MAP.has(pId), `Character ${ch.id} missing parent ${pId}`).toBe(true);
      }
      for (const cId of ch.children ?? []) {
        expect(CHARACTER_MAP.has(cId), `Character ${ch.id} missing child ${cId}`).toBe(true);
      }
    }
  });

  it('has valid journey references and coordinates on all locations', () => {
    expect(LOCATIONS.length).toBeGreaterThanOrEqual(25);
    for (const loc of LOCATIONS) {
      expect(loc.lat).toBeGreaterThan(-90);
      expect(loc.lat).toBeLessThan(90);
      expect(loc.lng).toBeGreaterThan(-180);
      expect(loc.lng).toBeLessThan(180);
    }

    for (const j of JOURNEYS) {
      expect(ERA_MAP.has(j.eraId), `Journey ${j.id} missing era ${j.eraId}`).toBe(true);
      expect(CHARACTER_MAP.has(j.characterId), `Journey ${j.id} missing character ${j.characterId}`).toBe(
        true,
      );
      expect(j.waypoints.length).toBeGreaterThanOrEqual(2);
      for (const wp of j.waypoints) {
        expect(LOCATION_MAP.has(wp.locationId), `Journey ${j.id} missing waypoint ${wp.locationId}`).toBe(
          true,
        );
      }
    }
  });
});
