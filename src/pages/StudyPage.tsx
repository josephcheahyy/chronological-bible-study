import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  BookOpenCheck,
  Globe2,
  Lightbulb,
  Clock,
  MapPin,
  Users,
  Landmark,
  Copy,
  Check,
  KeyRound,
  ShieldCheck,
  Trash2,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Route,
} from 'lucide-react';
import { BOOKS, ERA_MAP } from '../data';
import { useStudy } from '../context/StudyContext';
import { parseVerseOrKeyword } from '../services/verseParser';
import { resolveVerseContext, searchGlobalEntities } from '../services/verseContext';
import {
  buildChronologicalStudyPrompt,
  clearByokConfig,
  loadByokConfig,
  requestByokPlainExplanation,
  saveByokConfig,
  type ByokProvider,
} from '../services/byokAi';
import { ScriptureReader } from '../components/ScriptureReader';
import { MiniMap } from '../components/MiniMap';
import { CharacterPortrait } from '../components/CharacterPortrait';

const STARTER_PASSAGES = [
  'Genesis 12:1-3',
  'Job 1:1-12',
  'Exodus 14:13-22',
  'Psalm 23',
  'Isaiah 53:3-6',
  'Romans 8:28-30',
  '1 Corinthians 13:4-7',
  'John 3:16-17',
];

export const StudyPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { openEvent, wordBankCount } = useStudy();

  const activeQuery = searchParams.get('ref') ?? searchParams.get('q') ?? 'Genesis 12:1-3';
  const [inputValue, setInputValue] = useState(activeQuery);
  const [loadedPassageText, setLoadedPassageText] = useState('');

  // Prompt copy & optional browser-only BYOK state
  const [promptCopied, setPromptCopied] = useState(false);
  const [byokOpen, setByokOpen] = useState(false);
  const [byokProvider, setByokProvider] = useState<ByokProvider>('gemini');
  const [byokKey, setByokKey] = useState('');
  const [byokSaved, setByokSaved] = useState(false);
  const [byokLoading, setByokLoading] = useState(false);
  const [byokResponse, setByokResponse] = useState<string | null>(null);
  const [byokError, setByokError] = useState<string | null>(null);

  useEffect(() => {
    const cfg = loadByokConfig();
    setByokProvider(cfg.provider);
    setByokKey(cfg.apiKey);
  }, []);

  useEffect(() => {
    setInputValue(activeQuery);
    setByokResponse(null);
    setByokError(null);
  }, [activeQuery]);

  const parsed = useMemo(() => parseVerseOrKeyword(activeQuery), [activeQuery]);
  const context = useMemo(
    () => (parsed.kind === 'verse' ? resolveVerseContext(parsed) : null),
    [parsed],
  );
  const keywordMatches = useMemo(
    () => (parsed.kind === 'keyword' ? searchGlobalEntities(parsed.raw) : null),
    [parsed],
  );

  // Previous / Next Chapter stepping (rolls cleanly across canonical book boundaries)
  const chapterNav = useMemo(() => {
    if (!context) return null;
    const canonicalBooks = [...BOOKS].sort((a, b) => a.canonicalOrder - b.canonicalOrder);
    const bookIdx = canonicalBooks.findIndex((b) => b.id === context.book.id);
    if (bookIdx === -1) return null;

    const currentBook = canonicalBooks[bookIdx];
    const currentChapter = Math.max(
      1,
      Math.min(currentBook.chapters, context.parsed.chapter ?? 1),
    );

    let prevRef: string | null = null;
    if (currentChapter > 1) {
      prevRef = `${currentBook.name} ${currentChapter - 1}`;
    } else if (bookIdx > 0) {
      const prevBook = canonicalBooks[bookIdx - 1];
      prevRef = `${prevBook.name} ${prevBook.chapters}`;
    }

    let nextRef: string | null = null;
    if (currentChapter < currentBook.chapters) {
      nextRef = `${currentBook.name} ${currentChapter + 1}`;
    } else if (bookIdx + 1 < canonicalBooks.length) {
      const nextBook = canonicalBooks[bookIdx + 1];
      nextRef = `${nextBook.name} 1`;
    }

    return {
      currentLabel: `${currentBook.name} ${currentChapter} of ${currentBook.chapters}`,
      prevRef,
      nextRef,
    };
  }, [context]);

  const commitSearch = (nextQuery: string) => {
    const trimmed = nextQuery.trim();
    if (!trimmed) return;
    setInputValue(trimmed);
    setByokResponse(null);
    setByokError(null);
    setSearchParams({ ref: trimmed }, { replace: true });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    commitSearch(inputValue);
  };

  const handleCopyPrompt = async () => {
    if (!context) return;
    const prompt = buildChronologicalStudyPrompt(
      context.parsed.canonicalRef,
      loadedPassageText,
      context,
    );
    try {
      await navigator.clipboard.writeText(prompt);
      setPromptCopied(true);
      window.setTimeout(() => setPromptCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleSaveByok = () => {
    saveByokConfig({ provider: byokProvider, apiKey: byokKey.trim() });
    setByokSaved(true);
    window.setTimeout(() => setByokSaved(false), 1800);
  };

  const handleClearByok = () => {
    clearByokConfig();
    setByokKey('');
    setByokResponse(null);
    setByokError(null);
  };

  const handleRunByok = async () => {
    if (!context) return;
    setByokLoading(true);
    setByokError(null);
    try {
      saveByokConfig({ provider: byokProvider, apiKey: byokKey.trim() });
      const prompt = buildChronologicalStudyPrompt(
        context.parsed.canonicalRef,
        loadedPassageText,
        context,
      );
      const reply = await requestByokPlainExplanation(
        { provider: byokProvider, apiKey: byokKey.trim() },
        prompt,
      );
      setByokResponse(reply);
    } catch (err) {
      setByokError(err instanceof Error ? err.message : 'Failed to generate explanation.');
    } finally {
      setByokLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header + Prominent Verse Search Bar */}
      <section className="rounded-2xl border border-stone-200 bg-gradient-to-br from-parchment-100 via-white to-amber-50/40 p-5 sm:p-6 shadow-sm dark:border-stone-800 dark:from-stone-900 dark:via-stone-925 dark:to-amber-950/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
              <BookOpenCheck className="h-3.5 w-3.5" /> Verse-to-Context Companion & ESL Easy-Read
            </span>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-parchment-50">
              Look Up Any Verse in Its True Historical Context
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigate('/wordbank')}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-amber-400/70 bg-amber-50/90 px-3.5 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-100 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <Sparkles className="h-3.5 w-3.5" /> My Word Bank ({wordBankCount}) →
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-amber-700 dark:text-amber-400" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter any verse (Gen 12:1-3, 1cor 13:4, Ps 23, Rom 8:28) or topic (burning bush, covenant)..."
              className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 shadow-sm placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-parchment-50 shadow-sm transition hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950 dark:hover:bg-amber-500"
          >
            Explore Context <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Quick-try starter chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">
            Quick try:
          </span>
          {STARTER_PASSAGES.map((ref) => {
            const active =
              context?.parsed.canonicalRef.toLowerCase() === ref.toLowerCase() ||
              activeQuery.toLowerCase() === ref.toLowerCase();
            return (
              <button
                key={ref}
                type="button"
                onClick={() => commitSearch(ref)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                  active
                    ? 'border-amber-700 bg-amber-900 text-amber-50 dark:border-amber-400 dark:bg-amber-500 dark:text-stone-950 font-bold'
                    : 'border-stone-200 bg-white/90 text-stone-700 hover:border-amber-600 dark:border-stone-600 dark:bg-stone-800/90 dark:text-stone-100 dark:hover:border-amber-400'
                }`}
              >
                {ref}
              </button>
            );
          })}
        </div>
      </section>

      {/* KEYWORD MODE: If user typed a topic/name instead of a verse reference */}
      {!context && keywordMatches && (
        <section className="rounded-2xl border border-stone-200 bg-white/90 p-6 space-y-5 dark:border-stone-800 dark:bg-stone-900/75">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
              Topic Results for “{activeQuery}”
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Pick a related passage below to load its full Verse Study Companion, or enter a
              specific chapter/verse like <code>Gen 12:1-3</code>.
            </p>
          </div>

          {keywordMatches.events.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                Matching Timeline Events
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {keywordMatches.events.map((evt) => {
                  const era = ERA_MAP.get(evt.eraId);
                  return (
                    <div
                      key={evt.id}
                      className="flex flex-col justify-between rounded-xl border border-stone-200 bg-parchment-50/80 p-4 dark:border-stone-800 dark:bg-stone-950/60"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                            style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                          >
                            #{evt.chronologicalOrder}
                          </span>
                          <span className="font-mono text-[11px] text-stone-500">
                            {evt.dateLabel}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                          {evt.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-stone-600 dark:text-stone-400">
                          {evt.summary}
                        </p>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {evt.scriptureRefs[0] && (
                          <button
                            type="button"
                            onClick={() => commitSearch(evt.scriptureRefs[0])}
                            className="rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950"
                          >
                            Study {evt.scriptureRefs[0]} →
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openEvent(evt.id)}
                          className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                        >
                          Open Event Drawer
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {keywordMatches.glossary.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                Matching Easy-Read Glossary Terms
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {keywordMatches.glossary.map((g) => (
                  <div
                    key={g.id}
                    className="rounded-xl border border-amber-300/60 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xl font-bold text-stone-900 dark:text-amber-200">
                        {g.term}
                      </span>
                      <span className="rounded-full bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-950 dark:bg-amber-900/60 dark:text-amber-200">
                        {g.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-stone-800 dark:text-stone-100">
                      {g.simpleMeaning}
                    </p>
                    <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                      {g.ancientContext}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {keywordMatches.characters.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                Matching Characters
              </div>
              <div className="flex flex-wrap gap-2">
                {keywordMatches.characters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => navigate(`/characters?id=${ch.id}`)}
                    className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs font-semibold text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                  >
                    <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400">
                      #{ch.firstAppearanceOrder}
                    </span>
                    {ch.name}
                    <span className="text-[11px] font-normal text-stone-500">
                      ({ch.firstAppearanceRef})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* SPLIT-SCREEN VERSE STUDY COMPANION */}
      {context && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* LEFT PANE: Reading & Easy-Read Tools + Zero-Leak Deep Dive */}
          <div className="min-w-0 lg:col-span-7 space-y-5">
            <ScriptureReader
              refs={[context.parsed.apiRef]}
              fallbackExcerpt={context.fallbackExcerpt}
              expanded
              onPassageLoaded={(txt) => setLoadedPassageText(txt)}
            />

            {/* Previous / Next Chapter Stepper */}
            {chapterNav && (
              <nav
                aria-label="Chapter navigation"
                className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white/85 px-3 py-2.5 shadow-sm dark:border-stone-800 dark:bg-stone-900/75"
              >
                <button
                  type="button"
                  disabled={!chapterNav.prevRef}
                  onClick={() => chapterNav.prevRef && commitSearch(chapterNav.prevRef)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-stone-200 bg-parchment-50 px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:border-amber-600 disabled:opacity-35 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                >
                  <ChevronLeft className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                  <span className="truncate max-w-[140px] sm:max-w-none">
                    {chapterNav.prevRef ?? 'Start of Bible'}
                  </span>
                </button>

                <span className="hidden sm:inline font-mono text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                  {chapterNav.currentLabel}
                </span>

                <button
                  type="button"
                  disabled={!chapterNav.nextRef}
                  onClick={() => chapterNav.nextRef && commitSearch(chapterNav.nextRef)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-stone-200 bg-parchment-50 px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:border-amber-600 disabled:opacity-35 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                >
                  <span className="truncate max-w-[140px] sm:max-w-none">
                    {chapterNav.nextRef ?? 'End of Bible'}
                  </span>
                  <ChevronRight className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                </button>
              </nav>
            )}

            {/* Zero-Leak "Deep Dive" Helper (1-Click Prompt Copy + Optional Browser-Only BYOK) */}
            <div className="rounded-2xl border border-stone-200 bg-white/85 p-5 shadow-sm space-y-4 dark:border-stone-800 dark:bg-stone-900/75">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                    <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    Need an Even Deeper Sentence-by-Sentence Breakdown?
                  </div>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    Copy a ready-made chronological + plain-English study prompt (zero key needed),
                    or optionally use your own local browser API key.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-bold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950"
                >
                  {promptCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-stone-950" /> Prompt
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Chronological Study Prompt
                    </>
                  )}
                </button>
              </div>

              {/* Collapsible Browser-Only BYOK Panel */}
              <div className="border-t border-stone-200 pt-3 dark:border-stone-800">
                <button
                  type="button"
                  onClick={() => setByokOpen((v) => !v)}
                  className="flex w-full items-center justify-between text-xs font-semibold text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <KeyRound className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
                    Optional: Use Your Own Gemini / OpenAI Key (Browser-Only BYOK)
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${byokOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {byokOpen && (
                  <div className="mt-3 space-y-3 rounded-xl border border-stone-200 bg-parchment-50 p-4 dark:border-stone-800 dark:bg-stone-950/70">
                    <div className="flex items-start gap-2 rounded-lg bg-emerald-50/80 px-3 py-2 text-[11px] text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        <strong>Privacy Guarantee:</strong> Your key is stored{' '}
                        <strong>only in your browser’s localStorage</strong>—never committed to Git
                        and never sent to any backend server.
                      </span>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-12">
                      <select
                        value={byokProvider}
                        onChange={(e) => setByokProvider(e.target.value as ByokProvider)}
                        aria-label="BYOK AI Provider"
                        className="sm:col-span-4 rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-semibold text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                      >
                        <option value="gemini">Google Gemini (2.0 Flash)</option>
                        <option value="openai">OpenAI (GPT-4o Mini)</option>
                      </select>

                      <input
                        type="password"
                        value={byokKey}
                        onChange={(e) => setByokKey(e.target.value)}
                        placeholder={`Paste your ${byokProvider === 'gemini' ? 'Gemini' : 'OpenAI'} API key...`}
                        autoComplete="off"
                        className="sm:col-span-8 rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleSaveByok}
                          className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                        >
                          {byokSaved ? 'Saved Locally ✓' : 'Save Key'}
                        </button>
                        {byokKey && (
                          <button
                            type="button"
                            onClick={handleClearByok}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Clear Key
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={!byokKey.trim() || byokLoading}
                        onClick={handleRunByok}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-stone-950 hover:bg-amber-500 disabled:opacity-45"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {byokLoading ? 'Explaining...' : 'Explain This Passage'}
                      </button>
                    </div>

                    {byokError && (
                      <div className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-800 dark:bg-red-950/40 dark:text-red-200">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{byokError}</span>
                      </div>
                    )}

                    {byokResponse && (
                      <div className="whitespace-pre-wrap rounded-xl border border-stone-200 bg-white p-4 text-xs leading-relaxed text-stone-800 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200">
                        {byokResponse}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Archaeology & Historical Evidence from Matched Events */}
            {context.researchNotes.length > 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white/85 p-5 shadow-sm space-y-3 dark:border-stone-800 dark:bg-stone-900/75">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  <Landmark className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                  Archaeology & Historical Evidence Around This Passage
                </div>
                <div className="space-y-2.5">
                  {context.researchNotes.map((note, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-stone-200/80 bg-parchment-50/80 p-3.5 dark:border-stone-800 dark:bg-stone-950/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                          {note.title}
                        </h4>
                        <span className="rounded bg-stone-200/80 px-2 py-0.5 font-mono text-[10px] uppercase text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                          {note.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                        {note.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT PANE: Live Synchronized Context Dashboard */}
          <aside className="min-w-0 lg:col-span-5 space-y-5">
            {/* 1. Where You Are in History */}
            <div
              className="rounded-2xl border border-stone-200 bg-white/90 p-5 shadow-sm space-y-3.5 dark:border-stone-800 dark:bg-stone-900/80"
              style={{ borderTopWidth: 5, borderTopColor: context.primaryEra.color }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="rounded-md px-2.5 py-0.5 font-mono text-xs font-bold text-white"
                  style={{ backgroundColor: context.primaryEra.color }}
                >
                  ERA {String(context.primaryEra.order).padStart(2, '0')} OF 14
                </span>
                <span className="font-mono text-xs font-semibold text-stone-600 dark:text-stone-400">
                  {context.primaryEra.dateRangeLabel}
                </span>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
                  {context.primaryEra.name}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
                  <button
                    type="button"
                    onClick={() => navigate(`/books?book=${context.book.id}`)}
                    className="font-semibold text-amber-800 hover:underline dark:text-amber-400"
                  >
                    {context.book.name} ({context.book.category})
                  </button>
                  <span>·</span>
                  <span className="font-mono">
                    Bible #{context.book.canonicalOrder} → Chron #{context.book.chronologicalOrder}
                  </span>
                </div>
              </div>

              {/* Mini Chronological Position Bar */}
              <div>
                <div className="mb-1 flex justify-between font-mono text-[10px] text-stone-400">
                  <span>Creation</span>
                  <span>{context.chronologicalPercent}% along Bible History</span>
                  <span>Revelation</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(4, context.chronologicalPercent)}%`,
                      backgroundColor: context.primaryEra.color,
                    }}
                  />
                </div>
              </div>

              <p className="rounded-xl bg-parchment-100/80 p-3 text-xs leading-relaxed text-stone-700 dark:bg-stone-950/70 dark:text-stone-300">
                <strong className="inline-flex items-center gap-1 text-stone-900 dark:text-stone-100">
                  <Globe2 className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" /> World
                  History Parallel:
                </strong>{' '}
                {context.primaryEra.worldHistoryContext}
              </p>

              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                <strong>Book Order Note:</strong> {context.book.whyOutOfOrderNote}
              </p>
            </div>

            {/* 2. True Meaning Made Simple */}
            <div className="rounded-2xl border border-emerald-300/60 bg-emerald-50/50 p-5 shadow-sm space-y-3 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">
                <Lightbulb className="h-4 w-4" /> True Meaning Made Simple
              </div>
              <p className="text-sm font-medium leading-relaxed text-stone-900 dark:text-stone-100">
                {context.plainInsight.plainEnglishSummary}
              </p>

              <div className="space-y-2 text-xs">
                <div className="rounded-xl bg-white/85 p-3 dark:bg-stone-950/65">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    Who Is Speaking & Why
                  </div>
                  <p className="mt-0.5 leading-relaxed text-stone-700 dark:text-stone-300">
                    {context.plainInsight.whoAndWhy}
                  </p>
                </div>
                <div className="rounded-xl bg-white/85 p-3 dark:bg-stone-950/65">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    The Core Point (“So What?”)
                  </div>
                  <p className="mt-0.5 leading-relaxed text-stone-700 dark:text-stone-300">
                    {context.plainInsight.coreMeaning}
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50/90 p-3 dark:bg-amber-950/35">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Common Misunderstanding to Avoid
                  </div>
                  <p className="mt-0.5 leading-relaxed text-amber-950 dark:text-amber-100">
                    {context.plainInsight.commonMisunderstanding}
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Related Timeline Events */}
            {context.matchedEvents.length > 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white/90 p-5 shadow-sm space-y-3 dark:border-stone-800 dark:bg-stone-900/80">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <Clock className="h-3.5 w-3.5" /> Connected Timeline Events (
                    {context.matchedEvents.length})
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/timeline?era=${context.primaryEra.id}`)}
                    className="text-xs font-semibold text-amber-800 hover:underline dark:text-amber-400"
                  >
                    View Era →
                  </button>
                </div>

                <div className="space-y-2">
                  {context.matchedEvents.map(({ event, matchReason }) => {
                    const era = ERA_MAP.get(event.eraId);
                    const isExact = matchReason === 'Exact Chapter/Verse Match';
                    return (
                      <button
                        key={event.id}
                        type="button"
                        onClick={() => openEvent(event.id)}
                        className="flex w-full items-center justify-between gap-2 rounded-xl border border-stone-200 bg-parchment-50/80 p-3 text-left transition hover:border-amber-600 dark:border-stone-800 dark:bg-stone-950/60 dark:hover:border-amber-500"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                              style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                            >
                              #{event.chronologicalOrder}
                            </span>
                            <span className="font-mono text-[10px] text-stone-500">
                              {event.dateLabel}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                                isExact
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-stone-200 text-stone-600 dark:bg-stone-800 dark:text-stone-300'
                              }`}
                            >
                              {matchReason}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                            {event.title}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-stone-400" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. Interactive Location Mini-Map */}
            {context.locations.length > 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white/90 p-5 shadow-sm space-y-3 dark:border-stone-800 dark:bg-stone-900/80">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <MapPin className="h-3.5 w-3.5" /> Where This Happened
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/map?loc=${context.locations[0].id}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline dark:text-amber-400"
                  >
                    Open in Full Atlas <ExternalLink className="h-3 w-3" />
                  </button>
                </div>

                <MiniMap locations={context.locations} color={context.primaryEra.color} />

                <div className="flex flex-wrap gap-1.5">
                  {context.locations.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => navigate(`/map?loc=${loc.id}`)}
                      className="rounded-lg bg-parchment-100 px-2.5 py-1 text-xs text-stone-800 hover:bg-parchment-200 dark:bg-stone-800 dark:text-stone-200"
                    >
                      <strong>{loc.ancientName}</strong>{' '}
                      <span className="text-stone-500 dark:text-stone-400">({loc.modernName})</span>
                    </button>
                  ))}
                </div>

                {context.journeys.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-stone-500">
                    <Route className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
                    <span>Related Journey:</span>
                    {context.journeys.map((j) => (
                      <button
                        key={j.id}
                        type="button"
                        onClick={() => navigate(`/map?loc=${j.waypoints[0].locationId}`)}
                        className="font-semibold text-amber-800 hover:underline dark:text-amber-400"
                      >
                        {j.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 5. Characters in This Passage / Era */}
            {context.characters.length > 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white/90 p-5 shadow-sm space-y-3 dark:border-stone-800 dark:bg-stone-900/80">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  <Users className="h-3.5 w-3.5" /> Characters in This Passage / Era
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {context.characters.map((ch) => {
                    const era = ERA_MAP.get(ch.eraIds[0]);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => navigate(`/characters?id=${ch.id}`)}
                        className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-parchment-50/70 p-2 text-left transition hover:border-amber-600 dark:border-stone-800 dark:bg-stone-950/60"
                      >
                        <CharacterPortrait
                          characterId={ch.id}
                          name={ch.name}
                          order={ch.firstAppearanceOrder}
                          eraColor={era?.color ?? '#8B6F47'}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="truncate font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                            {ch.name}
                          </div>
                          <div className="truncate text-[10px] text-stone-500 dark:text-stone-400">
                            {ch.role}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
