import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUp,
  ArrowDown,
  Equal,
  ArrowRight,
  Sparkles,
  BookOpen,
  Layers,
  X,
} from 'lucide-react';
import { ERA_MAP, getEventsForBook, type Book } from '../data';
import { useStudy } from '../context/StudyContext';

interface BookshelfViewProps {
  books: Book[];
  orderMode: 'chronological' | 'canonical';
  initialSelectedId?: string | null;
}

export const BookshelfView: React.FC<BookshelfViewProps> = ({
  books,
  orderMode,
  initialSelectedId,
}) => {
  const { openEvent } = useStudy();
  const [selectedBookId, setSelectedBookId] = useState<string | null>(
    initialSelectedId ?? 'job',
  );

  useEffect(() => {
    if (initialSelectedId && books.some((b) => b.id === initialSelectedId)) {
      setSelectedBookId(initialSelectedId);
    }
  }, [initialSelectedId, books]);

  const selectedBook =
    books.find((b) => b.id === selectedBookId) ?? books[0] ?? null;

  const getSpineWidth = (chapters: number) => {
    if (chapters >= 60) return 44;
    if (chapters >= 30) return 38;
    if (chapters >= 14) return 33;
    if (chapters >= 5) return 29;
    return 25;
  };

  const getSpineHeight = (chapters: number) => {
    if (chapters >= 60) return 184;
    if (chapters >= 30) return 168;
    if (chapters >= 14) return 154;
    if (chapters >= 5) return 142;
    return 130;
  };

  return (
    <div className="space-y-5">
      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-parchment-100/70 px-4 py-2.5 text-xs text-stone-600 dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-400">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-stone-800 dark:text-stone-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            Toggle <strong>Standard Bible ↔ Chronological</strong> above to watch all 66 spines
            physically reshuffle!
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-amber-400/40" />
            Major Mover (±10+ spots)
          </span>
          <span className="hidden sm:inline">Spine height/width = book length</span>
        </div>
      </div>

      {/* Physical Museum Bookshelf Container (horizontal glide on phone, wrapping shelves on tablet/PC) */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-stone-300/80 bg-gradient-to-b from-parchment-200/70 via-parchment-100/80 to-stone-300/60 p-4 sm:p-6 shadow-inner dark:border-stone-800 dark:from-stone-950 dark:via-stone-925 dark:to-stone-900">
        <div className="mb-2 flex items-center justify-between text-[11px] text-stone-500 sm:hidden dark:text-stone-400">
          <span className="font-semibold">Tap any spine to inspect</span>
          <span>Swipe shelf →</span>
        </div>
        {books.length === 0 ? (
          <div className="py-12 text-center text-sm text-stone-500">
            No books match the active filter.
          </div>
        ) : (
          <motion.div
            layout
            className="flex flex-nowrap sm:flex-wrap items-end gap-x-1 gap-y-5 overflow-x-auto sm:overflow-visible snap-x pb-3 pt-3"
          >
            {books.map((book) => {
              const primaryEra = ERA_MAP.get(book.eraIds[0]);
              const shift = book.canonicalOrder - book.chronologicalOrder;
              const isBigMover = Math.abs(shift) >= 10;
              const isSelected = selectedBook?.id === book.id;
              const spineW = getSpineWidth(book.chapters);
              const spineH = getSpineHeight(book.chapters);
              const rank =
                orderMode === 'chronological'
                  ? book.chronologicalOrder
                  : book.canonicalOrder;

              return (
                <motion.button
                  key={book.id}
                  layout
                  transition={{
                    type: 'spring',
                    stiffness: 290,
                    damping: 26,
                  }}
                  type="button"
                  onClick={() => setSelectedBookId(book.id)}
                  style={{
                    width: spineW,
                    height: spineH,
                    background: `linear-gradient(90deg, rgba(0,0,0,0.28) 0%, ${
                      primaryEra?.color ?? '#8B6F47'
                    } 22%, ${primaryEra?.color ?? '#8B6F47'} 82%, rgba(0,0,0,0.34) 100%)`,
                  }}
                  className={`group relative shrink-0 snap-start flex flex-col items-center justify-between rounded-t-[5px] rounded-b-[2px] border px-0.5 py-2 text-white shadow-md transition-transform focus:outline-none ${
                    isSelected
                      ? '-translate-y-3 border-amber-300 ring-2 ring-amber-400 shadow-xl z-10'
                      : 'border-black/25 hover:-translate-y-2 hover:shadow-lg'
                  }`}
                  title={`${book.name} — Bible #${book.canonicalOrder} → Chron #${book.chronologicalOrder} (${book.chapters} chapters)`}
                >
                  {/* Gold horizontal spine foil lines */}
                  <span className="pointer-events-none absolute inset-x-1 top-6 h-px bg-amber-200/45" />
                  <span className="pointer-events-none absolute inset-x-1 bottom-6 h-px bg-amber-200/45" />

                  {/* Top rank number */}
                  <span className="font-mono text-[9px] font-bold text-amber-100/90">
                    {rank}
                  </span>

                  {/* Vertical Book Title */}
                  <span className="book-spine-text max-h-[112px] overflow-hidden text-ellipsis whitespace-nowrap font-serif text-[13px] font-bold tracking-wide text-white drop-shadow-sm">
                    {book.name}
                  </span>

                  {/* Big-Mover Glowing Badge */}
                  <span className="flex h-3.5 items-center justify-center">
                    {isBigMover ? (
                      <span
                        className="h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]"
                        title={`Moved ${Math.abs(shift)} spots`}
                      />
                    ) : (
                      <span className="h-1 w-2.5 rounded-full bg-white/30" />
                    )}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        )}

        {/* Tactile Wooden Shelf Ledge */}
        <div className="mt-1 h-3 w-full rounded-full bg-gradient-to-b from-amber-900/75 via-stone-800 to-stone-950 shadow-md dark:from-stone-800 dark:via-stone-900 dark:to-black" />
      </div>

      {/* Selected Book Popover / Inspector Card */}
      <AnimatePresence mode="wait">
        {selectedBook && (() => {
          const shift = selectedBook.canonicalOrder - selectedBook.chronologicalOrder;
          const primaryEra = ERA_MAP.get(selectedBook.eraIds[0]);
          const linkedEvents = getEventsForBook(selectedBook.id);

          return (
            <motion.div
              key={selectedBook.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-amber-400/60 bg-white/95 p-5 shadow-md dark:border-amber-700/60 dark:bg-stone-900/90"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl font-mono text-white shadow"
                    style={{ backgroundColor: primaryEra?.color ?? '#8B6F47' }}
                  >
                    <span className="text-[9px] uppercase opacity-80">
                      {orderMode === 'chronological' ? 'Chron' : 'Bible'}
                    </span>
                    <span className="text-base font-bold leading-none">
                      #
                      {orderMode === 'chronological'
                        ? selectedBook.chronologicalOrder
                        : selectedBook.canonicalOrder}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-serif text-3xl font-bold text-stone-900 dark:text-parchment-50">
                        {selectedBook.name}
                      </h2>
                      <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                        {selectedBook.chapters} chapters · {selectedBook.category}
                      </span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono text-stone-600 dark:text-stone-300">
                        Standard Bible #{selectedBook.canonicalOrder} → Chronological #
                        {selectedBook.chronologicalOrder}
                      </span>
                      {shift > 0 ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                          <ArrowUp className="h-3 w-3" /> {shift} spots earlier
                        </span>
                      ) : shift < 0 ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                          <ArrowDown className="h-3 w-3" /> {Math.abs(shift)} spots later
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-400">
                          <Equal className="h-3 w-3" /> Same position
                        </span>
                      )}
                      {selectedBook.eraIds.length > 1 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                          <Layers className="h-3 w-3" /> Spans {selectedBook.eraIds.length} Eras
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedBookId(null)}
                  aria-label="Hide book inspector"
                  className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-parchment-100/80 p-3 text-xs dark:bg-stone-950/70">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Covers Period
                  </div>
                  <div className="mt-0.5 font-semibold text-stone-900 dark:text-stone-100">
                    {selectedBook.coversPeriod}
                  </div>
                </div>
                <div className="rounded-xl bg-parchment-100/80 p-3 text-xs dark:bg-stone-950/70">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Written Approx.
                  </div>
                  <div className="mt-0.5 font-semibold text-stone-900 dark:text-stone-100">
                    {selectedBook.writtenApprox}
                  </div>
                </div>
                <div className="rounded-xl bg-parchment-100/80 p-3 text-xs dark:bg-stone-950/70">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Historical Era(s)
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {selectedBook.eraIds.map((eid) => {
                      const e = ERA_MAP.get(eid);
                      if (!e) return null;
                      return (
                        <span
                          key={eid}
                          className="inline-flex items-center gap-1 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-stone-800 dark:bg-stone-800 dark:text-stone-200"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: e.color }}
                          />
                          E{e.order}: {e.shortName}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                <strong>Why it sits here:</strong> {selectedBook.whyOutOfOrderNote}
              </p>

              {linkedEvents.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-200 pt-3.5 dark:border-stone-800">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    <BookOpen className="h-3.5 w-3.5" /> Study Anchored Events:
                  </span>
                  {linkedEvents.map((evt) => (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() => openEvent(evt.id)}
                      className="inline-flex max-w-[260px] items-center gap-1 rounded-lg bg-stone-900 px-2.5 py-1 text-xs font-semibold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950"
                    >
                      <span className="truncate">
                        #{evt.chronologicalOrder} {evt.title}
                      </span>
                      <ArrowRight className="h-3 w-3 shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
};
