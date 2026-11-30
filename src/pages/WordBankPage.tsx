import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  RotateCw,
  Search,
  Sparkles,
  Languages,
  Lightbulb,
  BookOpen,
  Layers,
  Globe,
  Trophy,
  Trash2,
} from 'lucide-react';
import {
  BIBLE_GLOSSARY,
  GLOSSARY_MAP,
  type GlossaryCategory,
  type GlossaryEntry,
} from '../data';
import { useStudy } from '../context/StudyContext';
import type { CompanionLanguage } from '../services/storage';

const CATEGORIES: GlossaryCategory[] = [
  'Theological Term',
  'Archaic English',
  'Ancient Culture / Idiom',
  'Group / Title',
  'Place / Object',
];

export const WordBankPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    toggleWordBankTerm,
    setWordMastered,
    isWordSaved,
    setCompanionLanguage,
  } = useStudy();

  const companionLang = state.companionLanguage;
  const [mode, setMode] = useState<'browse' | 'flashcards'>('browse');
  const [filterTab, setFilterTab] = useState<'saved' | 'learning' | 'mastered' | 'all'>('saved');
  const [categoryFilter, setCategoryFilter] = useState<'all' | GlossaryCategory>('all');
  const [query, setQuery] = useState('');

  // Flashcard session state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [sessionMastered, setSessionMastered] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);

  const savedItems = useMemo(() => {
    return Object.values(state.wordBank)
      .sort((a, b) => b.savedAt - a.savedAt)
      .map((item) => ({
        item,
        entry: GLOSSARY_MAP.get(item.termId),
      }))
      .filter((x): x is { item: typeof x.item; entry: GlossaryEntry } => Boolean(x.entry));
  }, [state.wordBank]);

  const masteredCount = savedItems.filter((x) => x.item.mastered).length;
  const learningCount = savedItems.length - masteredCount;

  // Auto-fallback to full glossary view if user has 0 saved words and hasn't switched tabs yet
  const effectiveTab = savedItems.length === 0 && filterTab === 'saved' ? 'all' : filterTab;

  const displayedEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    let base: GlossaryEntry[];

    if (effectiveTab === 'all') {
      base = BIBLE_GLOSSARY;
    } else if (effectiveTab === 'learning') {
      base = savedItems.filter((x) => !x.item.mastered).map((x) => x.entry);
    } else if (effectiveTab === 'mastered') {
      base = savedItems.filter((x) => x.item.mastered).map((x) => x.entry);
    } else {
      base = savedItems.map((x) => x.entry);
    }

    return base.filter((entry) => {
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) return false;
      if (q) {
        const hay = `${entry.term} ${entry.aliases.join(' ')} ${entry.simpleMeaning} ${
          entry.zhTerm ?? ''
        } ${entry.zhMeaning ?? ''} ${entry.msTerm ?? ''} ${entry.msMeaning ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [effectiveTab, savedItems, categoryFilter, query]);

  // Flashcard deck: prioritize saved "still learning" -> all saved -> starter 10 essentials
  const flashcardDeck = useMemo(() => {
    const stillLearning = savedItems.filter((x) => !x.item.mastered).map((x) => x.entry);
    if (stillLearning.length > 0) return stillLearning;
    if (savedItems.length > 0) return savedItems.map((x) => x.entry);
    return BIBLE_GLOSSARY.slice(0, 10);
  }, [savedItems]);

  const currentCard = flashcardDeck[cardIndex] ?? flashcardDeck[0];

  const startFlashcards = () => {
    setMode('flashcards');
    setCardIndex(0);
    setIsFlipped(false);
    setSessionReviewed(0);
    setSessionMastered(0);
    setSessionDone(false);
  };

  const handleGradeCard = (mastered: boolean) => {
    if (!currentCard) return;
    setWordMastered(currentCard.id, mastered);
    setSessionReviewed((r) => r + 1);
    if (mastered) setSessionMastered((m) => m + 1);

    setIsFlipped(false);
    if (cardIndex + 1 >= flashcardDeck.length) {
      setSessionDone(true);
    } else {
      setCardIndex((i) => i + 1);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header + Stats + Bilingual Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
            <BookmarkCheck className="h-3.5 w-3.5" /> Personal Vocabulary & Flashcard Deck
          </span>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-parchment-50">
            My Word Bank
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Save hard biblical words while reading and master them with interactive English +{' '}
            <strong>简体中文 / Bahasa Melayu</strong> flashcards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Bilingual companion language quick toggle */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-700 dark:bg-stone-900">
            <Globe className="ml-1.5 h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
            {(
              [
                { id: 'off', label: 'EN Only' },
                { id: 'zh', label: 'EN + 中文' },
                { id: 'ms', label: 'EN + BM' },
              ] as { id: CompanionLanguage; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCompanionLanguage(opt.id)}
                className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  companionLang === opt.id
                    ? 'bg-stone-900 text-amber-300 dark:bg-amber-500 dark:text-stone-950'
                    : 'text-stone-600 dark:text-stone-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Strip + Mode Switch */}
      <div className="grid gap-3 sm:grid-cols-12">
        <div className="sm:col-span-7 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-stone-200 bg-white/85 p-3.5 dark:border-stone-800 dark:bg-stone-900/70">
            <div className="font-serif text-3xl font-bold text-stone-900 dark:text-parchment-50">
              {savedItems.length}
            </div>
            <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
              Saved Words
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white/85 p-3.5 dark:border-stone-800 dark:bg-stone-900/70">
            <div className="font-serif text-3xl font-bold text-amber-700 dark:text-amber-400">
              {learningCount}
            </div>
            <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
              Still Learning
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white/85 p-3.5 dark:border-stone-800 dark:bg-stone-900/70">
            <div className="font-serif text-3xl font-bold text-emerald-700 dark:text-emerald-400">
              {masteredCount}
            </div>
            <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
              Mastered
            </div>
          </div>
        </div>

        <div className="sm:col-span-5 flex items-center justify-stretch sm:justify-end gap-2">
          <div className="flex w-full sm:w-auto rounded-xl border border-stone-200 bg-parchment-100 p-1 dark:border-stone-700 dark:bg-stone-900">
            <button
              type="button"
              onClick={() => setMode('browse')}
              className={`flex-1 sm:flex-initial inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                mode === 'browse'
                  ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-500 dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              <Layers className="h-4 w-4" /> Browse & Manage
            </button>
            <button
              type="button"
              onClick={startFlashcards}
              className={`flex-1 sm:flex-initial inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                mode === 'flashcards'
                  ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-500 dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              <Sparkles className="h-4 w-4" /> Flashcard Review
            </button>
          </div>
        </div>
      </div>

      {/* MODE 1: BROWSE & MANAGE */}
      {mode === 'browse' ? (
        <section className="space-y-4">
          {/* Sub-tabs & Search */}
          <div className="rounded-2xl border border-stone-200 bg-white/85 p-4 space-y-3 dark:border-stone-800 dark:bg-stone-900/70">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'saved', label: `All Saved (${savedItems.length})` },
                  { id: 'learning', label: `Still Learning (${learningCount})` },
                  { id: 'mastered', label: `Mastered (${masteredCount})` },
                  { id: 'all', label: `Full Glossary (${BIBLE_GLOSSARY.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterTab(tab.id)}
                  className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    effectiveTab === tab.id
                      ? 'bg-stone-900 text-parchment-50 dark:bg-amber-500 dark:text-stone-950'
                      : 'bg-parchment-100 text-stone-700 hover:bg-parchment-200 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-12">
              <div className="relative sm:col-span-8">
                <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search English, 简体中文, or Bahasa Melayu words..."
                  className="w-full rounded-xl border border-stone-200 bg-parchment-50 py-2.5 pl-9 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'all' | GlossaryCategory)}
                aria-label="Filter glossary category"
                className="sm:col-span-4 rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2.5 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {savedItems.length === 0 && effectiveTab === 'all' && (
            <div className="rounded-xl border border-amber-300/70 bg-amber-50/70 px-4 py-3 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-200">
              Your Word Bank is empty—browsing the full {BIBLE_GLOSSARY.length}-word Biblical
              Glossary below! Tap <strong>Save</strong> on any card or save words while reading in{' '}
              <button
                type="button"
                onClick={() => navigate('/study')}
                className="font-bold underline"
              >
                Verse Study
              </button>
              .
            </div>
          )}

          {/* Glossary / Saved Cards */}
          {displayedEntries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 py-14 text-center text-sm text-stone-500 dark:border-stone-700">
              No terms match this filter yet.
            </div>
          ) : (
            <div className="grid gap-3.5 md:grid-cols-2">
              {displayedEntries.map((entry) => {
                const bankEntry = state.wordBank[entry.id];
                const saved = Boolean(bankEntry);
                const mastered = Boolean(bankEntry?.mastered);

                return (
                  <article
                    key={entry.id}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white/90 p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900/75"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
                              {entry.term}
                            </h2>
                            {companionLang === 'zh' && entry.zhTerm && (
                              <span className="rounded-md bg-stone-900 px-2 py-0.5 text-xs font-bold text-amber-300 dark:bg-amber-500 dark:text-stone-950">
                                {entry.zhTerm}
                              </span>
                            )}
                            {companionLang === 'ms' && entry.msTerm && (
                              <span className="rounded-md bg-stone-900 px-2 py-0.5 text-xs font-bold text-amber-300 dark:bg-amber-500 dark:text-stone-950">
                                {entry.msTerm}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                            {entry.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {saved && (
                            <button
                              type="button"
                              onClick={() => setWordMastered(entry.id, !mastered)}
                              className={`min-h-[34px] rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                                mastered
                                  ? 'bg-emerald-700 text-white'
                                  : 'border border-stone-300 bg-parchment-50 text-stone-700 hover:border-emerald-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
                              }`}
                            >
                              {mastered ? 'Mastered ✓' : 'Mark Mastered'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleWordBankTerm(entry.id)}
                            aria-label={saved ? 'Remove from Word Bank' : 'Save to Word Bank'}
                            className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                              saved
                                ? 'border border-stone-200 text-stone-500 hover:border-red-400 hover:text-red-600 dark:border-stone-700 dark:text-stone-400'
                                : 'bg-stone-900 text-parchment-50 hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950'
                            }`}
                          >
                            {saved ? (
                              <Trash2 className="h-3.5 w-3.5" />
                            ) : (
                              <>
                                <BookmarkPlus className="h-3.5 w-3.5" /> Save
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
                        {entry.simpleMeaning}
                      </p>

                      {companionLang === 'zh' && entry.zhMeaning && (
                        <p className="rounded-lg bg-amber-50/80 px-3 py-2 text-xs text-stone-800 dark:bg-amber-950/30 dark:text-amber-100">
                          <strong>简体中文:</strong> {entry.zhMeaning}
                        </p>
                      )}
                      {companionLang === 'ms' && entry.msMeaning && (
                        <p className="rounded-lg bg-amber-50/80 px-3 py-2 text-xs text-stone-800 dark:bg-amber-950/30 dark:text-amber-100">
                          <strong>Bahasa Melayu:</strong> {entry.msMeaning}
                        </p>
                      )}

                      <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                        <strong>Ancient Context:</strong> {entry.ancientContext}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                        {entry.originalWord && (
                          <span className="inline-flex items-center gap-1 rounded bg-parchment-100 px-2 py-0.5 font-mono text-stone-700 dark:bg-stone-800 dark:text-amber-300">
                            <Languages className="h-3 w-3" /> {entry.originalWord}
                          </span>
                        )}
                      </div>
                    </div>

                    {bankEntry?.savedFromRef && (
                      <div className="mt-3 border-t border-stone-200/70 pt-2.5 dark:border-stone-800">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/study?ref=${encodeURIComponent(bankEntry.savedFromRef!)}`)
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline dark:text-amber-400"
                        >
                          <BookOpen className="h-3.5 w-3.5" /> Saved from {bankEntry.savedFromRef} →
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        /* MODE 2: INTERACTIVE FLASHCARD REVIEW */
        <section className="mx-auto max-w-2xl space-y-5">
          {sessionDone ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border border-emerald-300/70 bg-white/95 p-8 text-center shadow-md space-y-4 dark:border-emerald-800 dark:bg-stone-900"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <Trophy className="h-7 w-7" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-stone-900 dark:text-parchment-50">
                Review Session Complete!
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                You reviewed <strong>{sessionReviewed}</strong> biblical terms and marked{' '}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  {sessionMastered}
                </strong>{' '}
                as Mastered.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={startFlashcards}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-parchment-50 hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950"
                >
                  <RotateCw className="h-4 w-4" /> Review Deck Again
                </button>
                <button
                  type="button"
                  onClick={() => setMode('browse')}
                  className="min-h-[44px] rounded-xl border border-stone-300 px-5 py-2.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-100 dark:hover:bg-stone-800"
                >
                  Back to Word Bank
                </button>
              </div>
            </motion.div>
          ) : (
            currentCard && (
              <>
                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-stone-500 dark:text-stone-400">
                    <span>
                      Card {cardIndex + 1} of {flashcardDeck.length}
                      {savedItems.length === 0 ? ' (Starter Essentials Deck)' : ''}
                    </span>
                    <span>Tap card to flip</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                    <div
                      className="h-full rounded-full bg-amber-600 transition-all duration-300"
                      style={{
                        width: `${Math.round(((cardIndex + 1) / flashcardDeck.length) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Tactile Flip Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentCard.id}-${isFlipped ? 'back' : 'front'}`}
                    initial={{ opacity: 0, rotateY: isFlipped ? -12 : 12, scale: 0.98 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22 }}
                    onClick={() => setIsFlipped((f) => !f)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsFlipped((f) => !f);
                      }
                    }}
                    className="cursor-pointer select-none rounded-3xl border-2 border-amber-400/60 bg-white p-6 sm:p-8 shadow-lg min-h-[300px] flex flex-col justify-between dark:border-amber-700/60 dark:bg-stone-900"
                  >
                    {!isFlipped ? (
                      <div className="flex flex-1 flex-col items-center justify-center text-center space-y-4">
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                          {currentCard.category}
                        </span>
                        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 dark:text-parchment-50">
                          {currentCard.term}
                        </h2>
                        {currentCard.aliases.length > 0 && (
                          <p className="text-xs text-stone-500 dark:text-stone-400">
                            Also appears as: {currentCard.aliases.slice(0, 3).join(', ')}
                          </p>
                        )}
                        <span className="pt-4 text-xs font-semibold text-amber-800 dark:text-amber-400">
                          Tap anywhere to flip & reveal meaning →
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-stone-200 pb-3 dark:border-stone-800">
                          <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-amber-200">
                            {currentCard.term}
                          </h3>
                          <span className="font-mono text-[10px] uppercase text-stone-400">
                            Answer
                          </span>
                        </div>

                        <p className="text-base font-semibold leading-relaxed text-stone-900 dark:text-stone-100">
                          {currentCard.simpleMeaning}
                        </p>

                        {/* Bilingual translations always visible when enabled, or both shown compactly */}
                        <div className="grid gap-2 sm:grid-cols-2">
                          {(companionLang === 'zh' || companionLang === 'off') &&
                            currentCard.zhTerm && (
                              <div className="rounded-xl bg-amber-50/80 p-3 text-xs dark:bg-amber-950/30">
                                <div className="font-bold text-amber-900 dark:text-amber-300">
                                  简体中文 · {currentCard.zhTerm}
                                </div>
                                <p className="mt-0.5 text-stone-700 dark:text-amber-100/90">
                                  {currentCard.zhMeaning}
                                </p>
                              </div>
                            )}
                          {(companionLang === 'ms' || companionLang === 'off') &&
                            currentCard.msTerm && (
                              <div className="rounded-xl bg-amber-50/80 p-3 text-xs dark:bg-amber-950/30">
                                <div className="font-bold text-amber-900 dark:text-amber-300">
                                  Bahasa Melayu · {currentCard.msTerm}
                                </div>
                                <p className="mt-0.5 text-stone-700 dark:text-amber-100/90">
                                  {currentCard.msMeaning}
                                </p>
                              </div>
                            )}
                        </div>

                        <div className="rounded-xl bg-parchment-100/80 p-3 text-xs text-stone-700 dark:bg-stone-950/70 dark:text-stone-300">
                          <div className="flex items-center gap-1 font-bold uppercase tracking-wider text-[10px] text-amber-700 dark:text-amber-400">
                            <Lightbulb className="h-3 w-3" /> Modern Analogy
                          </div>
                          <p className="mt-0.5">{currentCard.everydayExample}</p>
                        </div>

                        {currentCard.originalWord && (
                          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                            <Languages className="h-3.5 w-3.5 text-amber-600" />
                            {currentCard.originalWord}
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Thumb-Friendly Grading Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleGradeCard(false)}
                    className="min-h-[50px] rounded-2xl border-2 border-amber-500/70 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-950 transition hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-950/70"
                  >
                    Need Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGradeCard(true)}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"
                  >
                    <CheckCircle2 className="h-4 w-4" /> Mastered ✓
                  </button>
                </div>

                {!isWordSaved(currentCard.id) && (
                  <p className="text-center text-[11px] text-stone-400">
                    Grading automatically saves this word to your personal Word Bank.
                  </p>
                )}
              </>
            )
          )}
        </section>
      )}
    </div>
  );
};
