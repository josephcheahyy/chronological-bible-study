import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  BookOpen,
  Clock,
  Users,
  MapPin,
  BookMarked,
  Sparkles,
  ArrowRight,
  Languages,
} from 'lucide-react';
import { ERA_MAP, type GlossaryEntry } from '../data';
import { useStudy } from '../context/StudyContext';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { parseVerseOrKeyword } from '../services/verseParser';
import { resolveVerseContext, searchGlobalEntities } from '../services/verseContext';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_SEARCHES = [
  'Gen 12:1-3',
  'Job 1:1',
  'Exo 14:21',
  'Ps 23',
  'Rom 8:28',
  'covenant',
  'Babylon',
];

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const { openEvent } = useStudy();
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [selectedGlossary, setSelectedGlossary] = useState<GlossaryEntry | null>(null);

  useDialogA11y(isOpen, dialogRef, onClose, inputRef);

  useEffect(() => {
    if (isOpen) {
      setSelectedGlossary(null);
    }
  }, [isOpen]);

  const parsed = useMemo(() => parseVerseOrKeyword(query), [query]);
  const verseContext = useMemo(
    () => (parsed.kind === 'verse' ? resolveVerseContext(parsed) : null),
    [parsed],
  );
  const keywordHits = useMemo(() => searchGlobalEntities(query), [query]);

  const handleOpenVerseStudy = (ref: string) => {
    onClose();
    navigate(`/study?ref=${encodeURIComponent(ref)}`);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verseContext) {
      handleOpenVerseStudy(verseContext.parsed.canonicalRef);
      return;
    }
    if (keywordHits.events[0]) {
      onClose();
      openEvent(keywordHits.events[0].id);
      return;
    }
    if (keywordHits.characters[0]) {
      onClose();
      navigate(`/characters?id=${keywordHits.characters[0].id}`);
    }
  };

  const totalKeywordHits =
    keywordHits.events.length +
    keywordHits.characters.length +
    keywordHits.locations.length +
    keywordHits.books.length +
    keywordHits.glossary.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="global-search-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-stone-950/65 p-3 pt-6 sm:p-4 sm:pt-16 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick Verse & Bible Context Search"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            key="global-search-box"
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.16 }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-stone-200 bg-parchment-50 shadow-2xl dark:border-stone-800 dark:bg-stone-925"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input Bar */}
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center gap-3 border-b border-stone-200 bg-white/90 px-4 py-3.5 dark:border-stone-800 dark:bg-stone-900"
            >
              <Search className="h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedGlossary(null);
                }}
                placeholder="Type any verse (Gen 12:1-3, Ps 23, Rom 8:28) or topic (covenant, Noah)..."
                className="flex-1 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none dark:text-stone-100"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded p-1 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-stone-200 px-2 py-0.5 font-mono text-[10px] text-stone-500 dark:border-stone-700 dark:text-stone-400"
              >
                ESC
              </button>
            </form>

            {/* Quick Starter Chips when empty */}
            {!query.trim() && (
              <div className="flex flex-wrap items-center gap-1.5 border-b border-stone-200/80 bg-parchment-100/70 px-4 py-2.5 dark:border-stone-800 dark:bg-stone-900/50">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Try:
                </span>
                {SAMPLE_SEARCHES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="rounded-full border border-stone-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-stone-700 hover:border-amber-600 hover:text-amber-900 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Results Body */}
            <div className="max-h-[68dvh] overflow-y-auto p-4 space-y-4">
              {/* Direct Parsed Verse Hero Card */}
              {verseContext && (
                <button
                  type="button"
                  onClick={() => handleOpenVerseStudy(verseContext.parsed.canonicalRef)}
                  className="group flex w-full flex-col gap-2 rounded-2xl border-2 border-amber-500/80 bg-gradient-to-r from-amber-50 via-white to-parchment-100 p-4 text-left shadow-sm transition hover:shadow-md dark:border-amber-600/80 dark:from-amber-950/40 dark:via-stone-900 dark:to-stone-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-stone-950">
                      <BookOpen className="h-3 w-3" /> Verse Recognized · Press Enter
                    </span>
                    <span
                      className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                      style={{ backgroundColor: verseContext.primaryEra.color }}
                    >
                      Era {verseContext.primaryEra.order}: {verseContext.primaryEra.shortName}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-serif text-2xl font-bold text-stone-900 group-hover:text-amber-800 dark:text-parchment-50 dark:group-hover:text-amber-300">
                        Study {verseContext.parsed.canonicalRef} in Full Context
                      </div>
                      <div className="mt-0.5 text-xs text-stone-600 dark:text-stone-300">
                        {verseContext.book.name} (Bible #{verseContext.book.canonicalOrder} → Chron #
                        {verseContext.book.chronologicalOrder}) · {verseContext.primaryEra.dateRangeLabel}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-amber-700 transition group-hover:translate-x-1 dark:text-amber-400" />
                  </div>

                  {verseContext.matchedEvents[0] && (
                    <div className="rounded-lg bg-white/80 px-3 py-1.5 text-xs text-stone-700 dark:bg-stone-950/70 dark:text-stone-300">
                      <span className="font-semibold text-amber-800 dark:text-amber-400">
                        {verseContext.matchedEvents[0].matchReason}:
                      </span>{' '}
                      #{verseContext.matchedEvents[0].event.chronologicalOrder}{' '}
                      {verseContext.matchedEvents[0].event.title}
                    </div>
                  )}
                </button>
              )}

              {/* Expanded Inline Glossary Definition (if user clicked a glossary hit) */}
              {selectedGlossary && (
                <div className="rounded-xl border border-amber-400 bg-amber-50/90 p-4 dark:border-amber-700 dark:bg-stone-900">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-xl font-bold text-stone-900 dark:text-amber-200">
                        {selectedGlossary.term}
                      </span>
                      <span className="rounded-full bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-950 dark:bg-amber-900/60 dark:text-amber-200">
                        {selectedGlossary.category}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedGlossary(null)}
                      className="text-xs text-stone-500 hover:text-stone-800"
                    >
                      Close
                    </button>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-stone-900 dark:text-stone-100">
                    {selectedGlossary.simpleMeaning}
                  </p>
                  <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-300">
                    <strong>Ancient Context:</strong> {selectedGlossary.ancientContext}
                  </p>
                  <p className="mt-1 text-xs text-amber-900 dark:text-amber-300">
                    <strong>Analogy:</strong> {selectedGlossary.everydayExample}
                  </p>
                  {selectedGlossary.originalWord && (
                    <div className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-stone-600 dark:text-stone-400">
                      <Languages className="h-3.5 w-3.5" /> {selectedGlossary.originalWord}
                    </div>
                  )}
                </div>
              )}

              {/* Grouped Keyword Results */}
              {!verseContext && totalKeywordHits === 0 ? (
                <div className="py-10 text-center text-sm text-stone-500">
                  No matches found for “{query}”. Try a verse like <code>Gen 12:1-3</code> or a
                  topic like <code>covenant</code>.
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Events */}
                  {keywordHits.events.length > 0 && (
                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-500">
                        <Clock className="h-3.5 w-3.5" /> Timeline Events
                      </div>
                      <div className="space-y-1">
                        {keywordHits.events.map((evt) => {
                          const era = ERA_MAP.get(evt.eraId);
                          return (
                            <button
                              key={evt.id}
                              type="button"
                              onClick={() => {
                                onClose();
                                openEvent(evt.id);
                              }}
                              className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs hover:bg-parchment-200/70 dark:hover:bg-stone-800/80"
                            >
                              <div className="min-w-0">
                                <span
                                  className="mr-2 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                                  style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                                >
                                  #{evt.chronologicalOrder}
                                </span>
                                <span className="font-semibold text-stone-900 dark:text-stone-100">
                                  {evt.title}
                                </span>
                              </div>
                              <span className="shrink-0 font-mono text-[10px] text-stone-400">
                                {evt.dateLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Characters */}
                  {keywordHits.characters.length > 0 && (
                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-500">
                        <Users className="h-3.5 w-3.5" /> Characters
                      </div>
                      <div className="grid gap-1 sm:grid-cols-2">
                        {keywordHits.characters.map((ch) => (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              navigate(`/characters?id=${ch.id}`);
                            }}
                            className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs hover:bg-parchment-200/70 dark:hover:bg-stone-800/80"
                          >
                            <div className="min-w-0 truncate">
                              <span className="mr-1.5 font-mono text-[10px] text-amber-700 dark:text-amber-400">
                                #{ch.firstAppearanceOrder}
                              </span>
                              <span className="font-semibold text-stone-900 dark:text-stone-100">
                                {ch.name}
                              </span>
                            </div>
                            <span className="shrink-0 truncate max-w-[110px] text-[10px] text-stone-400">
                              {ch.roleCategory}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Glossary Terms */}
                  {keywordHits.glossary.length > 0 && (
                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-500">
                        <Sparkles className="h-3.5 w-3.5 text-amber-600" /> Easy-Read Bible Glossary
                      </div>
                      <div className="space-y-1">
                        {keywordHits.glossary.map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => setSelectedGlossary(g)}
                            className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-xs hover:bg-amber-100/70 dark:hover:bg-stone-800/80"
                          >
                            <div className="min-w-0">
                              <span className="font-semibold text-stone-900 dark:text-amber-200">
                                {g.term}
                              </span>
                              <span className="ml-2 text-stone-600 dark:text-stone-400">
                                — {g.simpleMeaning}
                              </span>
                            </div>
                            <span className="shrink-0 font-mono text-[10px] text-amber-700 dark:text-amber-400">
                              Explain
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Locations & Books */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {keywordHits.locations.length > 0 && (
                      <div>
                        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          <MapPin className="h-3.5 w-3.5" /> Atlas Locations
                        </div>
                        <div className="space-y-1">
                          {keywordHits.locations.map((loc) => (
                            <button
                              key={loc.id}
                              type="button"
                              onClick={() => {
                                onClose();
                                navigate(`/map?loc=${loc.id}`);
                              }}
                              className="flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-left text-xs hover:bg-parchment-200/70 dark:hover:bg-stone-800/80"
                            >
                              <span className="truncate font-semibold text-stone-900 dark:text-stone-100">
                                {loc.ancientName}
                              </span>
                              <span className="ml-2 shrink-0 text-[10px] text-stone-400">
                                {loc.region}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {keywordHits.books.length > 0 && (
                      <div>
                        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          <BookMarked className="h-3.5 w-3.5" /> 66 Bible Books
                        </div>
                        <div className="space-y-1">
                          {keywordHits.books.map((bk) => (
                            <button
                              key={bk.id}
                              type="button"
                              onClick={() => {
                                onClose();
                                navigate(`/books?book=${bk.id}`);
                              }}
                              className="flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-left text-xs hover:bg-parchment-200/70 dark:hover:bg-stone-800/80"
                            >
                              <span className="font-semibold text-stone-900 dark:text-stone-100">
                                {bk.name}
                              </span>
                              <span className="font-mono text-[10px] text-stone-400">
                                Bible #{bk.canonicalOrder} → C#{bk.chronologicalOrder}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
