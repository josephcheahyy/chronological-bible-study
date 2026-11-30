import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  ArrowUp,
  ArrowDown,
  Equal,
  Layers,
  BookOpen,
  HelpCircle,
  ArrowRight,
  Library,
  LayoutGrid,
} from 'lucide-react';
import {
  BOOKS,
  ERAS,
  ERA_MAP,
  getBooksSorted,
  getEventsForBook,
  type BookCategory,
} from '../data';
import { useStudy } from '../context/StudyContext';
import { BookshelfView } from '../components/BookshelfView';

const CATEGORIES: BookCategory[] = [
  'Law (Torah)',
  'History',
  'Wisdom & Poetry',
  'Major Prophets',
  'Minor Prophets',
  'Gospels',
  'Church History',
  'Pauline Epistles',
  'General Epistles',
  'Prophecy',
];

export const BooksPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { openEvent, openOrderModal } = useStudy();

  const highlightedBookId = searchParams.get('book');
  const [orderMode, setOrderMode] = useState<'chronological' | 'canonical'>('chronological');
  const [displayMode, setDisplayMode] = useState<'bookshelf' | 'cards'>('bookshelf');
  const [testament, setTestament] = useState<'all' | 'Old Testament' | 'New Testament'>('all');
  const [category, setCategory] = useState<'all' | BookCategory>('all');
  const [eraFilter, setEraFilter] = useState<string>('all');
  const [multiEraOnly, setMultiEraOnly] = useState(false);
  const [query, setQuery] = useState('');

  const sortedBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getBooksSorted(orderMode).filter((b) => {
      if (testament !== 'all' && b.testament !== testament) return false;
      if (category !== 'all' && b.category !== category) return false;
      if (eraFilter !== 'all' && !b.eraIds.includes(eraFilter)) return false;
      if (multiEraOnly && b.eraIds.length < 2) return false;
      if (q) {
        const hay = `${b.name} ${b.category} ${b.coversPeriod} ${b.whyOutOfOrderNote}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orderMode, testament, category, eraFilter, multiEraOnly, query]);

  const multiEraCount = useMemo(() => BOOKS.filter((b) => b.eraIds.length > 1).length, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
            All 66 Books Decoded
          </span>
          <h1 className="mt-1 font-serif text-4xl font-bold text-stone-900 dark:text-parchment-50">
            Canonical vs. Chronological Library
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Flip between Standard Bible Order and Chronological Order to watch all 66 books
            physically reshuffle into historical sequence.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-700 dark:bg-stone-900">
            <button
              type="button"
              onClick={() => setDisplayMode('bookshelf')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                displayMode === 'bookshelf'
                  ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <Library className="h-3.5 w-3.5" /> Visual Bookshelf
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('cards')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                displayMode === 'cards'
                  ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Detailed Cards
            </button>
          </div>

          <button
            type="button"
            onClick={openOrderModal}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-700/30 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700/50 dark:bg-amber-950/40 dark:text-amber-300"
          >
            <HelpCircle className="h-4 w-4" /> Why Different?
          </button>
        </div>
      </div>

      {/* Prominent Order Toggle + Filters */}
      <div className="rounded-2xl border border-stone-200 bg-white/85 p-4 space-y-3.5 shadow-sm dark:border-stone-800 dark:bg-stone-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Segmented Order Toggle */}
          <div className="inline-flex rounded-xl border border-stone-200 bg-parchment-100 p-1 dark:border-stone-700 dark:bg-stone-950">
            <button
              type="button"
              onClick={() => setOrderMode('chronological')}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                orderMode === 'chronological'
                  ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-600 dark:text-stone-950'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400'
              }`}
            >
              Chronological Order (1–66)
            </button>
            <button
              type="button"
              onClick={() => setOrderMode('canonical')}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                orderMode === 'canonical'
                  ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-600 dark:text-stone-950'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400'
              }`}
            >
              Standard Bible Order (1–66)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMultiEraOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                multiEraOnly
                  ? 'border-indigo-600 bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200'
                  : 'border-stone-200 bg-parchment-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300'
              }`}
            >
              <Layers className="h-3.5 w-3.5" /> Multi-Era Books ({multiEraCount})
            </button>
            <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
              Showing {sortedBooks.length}/66
            </span>
          </div>
        </div>

        {/* Search & Dropdowns */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search book name, period, or order note (e.g., Job, Romans, Ezra)..."
              className="w-full rounded-xl border border-stone-200 bg-parchment-50 py-2 pl-9 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>

          <select
            value={testament}
            onChange={(e) =>
              setTestament(e.target.value as 'all' | 'Old Testament' | 'New Testament')
            }
            aria-label="Filter by Testament"
            className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          >
            <option value="all">Both Testaments (66)</option>
            <option value="Old Testament">Old Testament (39)</option>
            <option value="New Testament">New Testament (27)</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as 'all' | BookCategory)}
            aria-label="Filter by Book Category"
            className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          >
            <option value="all">All Genres</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value)}
            aria-label="Filter by Era"
            className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          >
            <option value="all">All 14 Eras</option>
            {ERAS.map((e) => (
              <option key={e.id} value={e.id}>
                Era {e.order}: {e.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Animated Visual Bookshelf OR Detailed Cards Grid */}
      {displayMode === 'bookshelf' ? (
        <BookshelfView
          books={sortedBooks}
          orderMode={orderMode}
          initialSelectedId={highlightedBookId}
        />
      ) : (
        <div className="grid gap-3.5 md:grid-cols-2">
          {sortedBooks.map((book) => {
            const shift = book.canonicalOrder - book.chronologicalOrder;
            const isMultiEra = book.eraIds.length > 1;
            const primaryEra = ERA_MAP.get(book.eraIds[0]);
            const linkedEvents = getEventsForBook(book.id);
            const isHighlighted = highlightedBookId === book.id;

            return (
              <article
                key={book.id}
                className={`rounded-2xl border p-5 transition ${
                  isHighlighted
                    ? 'border-amber-600 bg-amber-50/70 ring-2 ring-amber-500/30 dark:border-amber-500 dark:bg-amber-950/30'
                    : 'border-stone-200 bg-white/85 hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900/70 dark:hover:border-stone-700'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl font-mono text-white shadow-sm"
                      style={{ backgroundColor: primaryEra?.color ?? '#8B6F47' }}
                    >
                      <span className="text-[9px] uppercase opacity-80">
                        {orderMode === 'chronological' ? 'Chron' : 'Bible'}
                      </span>
                      <span className="text-sm font-bold leading-none">
                        #{orderMode === 'chronological' ? book.chronologicalOrder : book.canonicalOrder}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
                          {book.name}
                        </h2>
                        <span className="font-mono text-[11px] text-stone-400">
                          {book.chapters} ch
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400">
                        <span>{book.category}</span>
                        <span>·</span>
                        <span className="font-mono">
                          Bible #{book.canonicalOrder} → Chron #{book.chronologicalOrder}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isMultiEra && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                        <Layers className="h-3 w-3" /> {book.eraIds.length} Eras
                      </span>
                    )}
                    {shift > 0 ? (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        <ArrowUp className="h-3 w-3" /> {shift} earlier
                      </span>
                    ) : shift < 0 ? (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                        <ArrowDown className="h-3 w-3" /> {Math.abs(shift)} later
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-400">
                        <Equal className="h-3 w-3" /> Same spot
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {book.eraIds.map((eid) => {
                    const era = ERA_MAP.get(eid);
                    if (!era) return null;
                    return (
                      <span
                        key={eid}
                        className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-parchment-50 px-2 py-0.5 text-[11px] font-medium text-stone-700 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: era.color }}
                        />
                        Era {era.order}: {era.shortName}
                      </span>
                    );
                  })}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-parchment-100/80 p-2.5 text-[11px] dark:bg-stone-950/70">
                  <div>
                    <div className="text-[9px] uppercase tracking-wider text-stone-400">
                      Covers Period
                    </div>
                    <div className="font-medium text-stone-800 dark:text-stone-200">
                      {book.coversPeriod}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-wider text-stone-400">
                      Written Approx.
                    </div>
                    <div className="font-medium text-stone-800 dark:text-stone-200">
                      {book.writtenApprox}
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                  {book.whyOutOfOrderNote}
                </p>

                {linkedEvents.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-stone-200/70 pt-3 dark:border-stone-800">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      <BookOpen className="h-3 w-3" /> Key Events:
                    </span>
                    {linkedEvents.slice(0, 3).map((evt) => (
                      <button
                        key={evt.id}
                        type="button"
                        onClick={() => openEvent(evt.id)}
                        className="inline-flex items-center gap-1 rounded-md bg-parchment-100 px-2 py-0.5 text-[11px] font-medium text-stone-800 hover:bg-amber-100 hover:text-amber-950 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-amber-900/40"
                      >
                        #{evt.chronologicalOrder} {evt.title.split(':')[0].slice(0, 26)}
                        <ArrowRight className="h-2.5 w-2.5" />
                      </button>
                    ))}
                    {linkedEvents.length > 3 && (
                      <span className="font-mono text-[10px] text-stone-400">
                        +{linkedEvents.length - 3} more
                      </span>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
