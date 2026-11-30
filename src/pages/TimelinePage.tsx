import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  CheckCircle2,
  Circle,
  Bookmark,
  Globe2,
  Layers,
  MapPin,
  Landmark,
  AlertTriangle,
  X,
  LayoutGrid,
  List,
  ChevronDown,
} from 'lucide-react';
import {
  BOOKS,
  CHARACTERS,
  ERAS,
  EVENTS,
  EVENT_MEDIA,
  LOCATION_MAP,
  getWorldHistoryForEra,
  type BibleEvent,
  type ParallelTrack,
  type TestamentScope,
  type WorldHistoryAnchor,
} from '../data';
import { useStudy } from '../context/StudyContext';
import { HistoricalMedia } from '../components/HistoricalMedia';

const TRACK_LABELS: Record<ParallelTrack, string> = {
  main: 'Main Narrative Spine',
  wisdom: 'Wisdom & Job Track',
  prophets: 'Writing Prophets Track',
  gospels: '4 Parallel Gospels',
  epistles: 'Epistles Inside Acts',
};

export const TimelinePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openEvent, isCompleted, isBookmarked, toggleComplete, getEraProgress } = useStudy();

  const initialEra = searchParams.get('era') ?? 'all';
  const [selectedEra, setSelectedEra] = useState<string>(initialEra);
  const [testament, setTestament] = useState<'all' | TestamentScope>('all');
  const [characterFilter, setCharacterFilter] = useState<string>('all');
  const [bookFilter, setBookFilter] = useState<string>('all');
  const [trackFilter, setTrackFilter] = useState<'all' | ParallelTrack>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'storyboard' | 'compact'>('storyboard');
  const [expandedAnchorId, setExpandedAnchorId] = useState<string | null>(null);

  const handleSelectEra = (eraId: string) => {
    setSelectedEra(eraId);
    if (eraId === 'all') {
      searchParams.delete('era');
    } else {
      searchParams.set('era', eraId);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const hasActiveFilters =
    selectedEra !== 'all' ||
    testament !== 'all' ||
    characterFilter !== 'all' ||
    bookFilter !== 'all' ||
    trackFilter !== 'all' ||
    savedOnly ||
    query.trim() !== '';

  const clearFilters = () => {
    handleSelectEra('all');
    setTestament('all');
    setCharacterFilter('all');
    setBookFilter('all');
    setTrackFilter('all');
    setSavedOnly(false);
    setQuery('');
  };

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVENTS.filter((evt) => {
      if (selectedEra !== 'all' && evt.eraId !== selectedEra) return false;
      if (testament !== 'all') {
        const era = ERAS.find((e) => e.id === evt.eraId);
        if (era?.testament !== testament) return false;
      }
      if (characterFilter !== 'all' && !evt.characterIds.includes(characterFilter)) return false;
      if (bookFilter !== 'all' && !evt.bookIds.includes(bookFilter)) return false;
      if (trackFilter !== 'all' && evt.parallelTrack !== trackFilter) return false;
      if (savedOnly && !isBookmarked(evt.id)) return false;
      if (q) {
        const haystack = `${evt.title} ${evt.summary} ${evt.whyItMatters} ${evt.dateLabel} ${evt.scriptureRefs.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
  }, [selectedEra, testament, characterFilter, bookFilter, trackFilter, savedOnly, query, isBookmarked]);

  const groupedByEra = useMemo(() => {
    return ERAS.map((era) => ({
      era,
      events: filteredEvents.filter((e) => e.eraId === era.id),
      worldAnchors: getWorldHistoryForEra(era.id),
    })).filter((g) => g.events.length > 0);
  }, [filteredEvents]);

  const renderWorldHistoryStrip = (anchors: WorldHistoryAnchor[], eraColor: string) => {
    if (anchors.length === 0) return null;
    const expanded = anchors.find((a) => a.id === expandedAnchorId) ?? null;

    return (
      <div className="rounded-xl border border-amber-300/60 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/20">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
            <Globe2 className="h-3.5 w-3.5" /> World History Sync:
          </span>
          {anchors.map((anchor) => {
            const isOpen = anchor.id === expandedAnchorId;
            return (
              <button
                key={anchor.id}
                type="button"
                onClick={() => setExpandedAnchorId(isOpen ? null : anchor.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                  isOpen
                    ? 'border-amber-700 bg-amber-900 text-amber-50 dark:border-amber-400 dark:bg-amber-500 dark:text-stone-950'
                    : 'border-amber-300/80 bg-white/90 text-stone-800 hover:border-amber-600 dark:border-amber-800/60 dark:bg-stone-900 dark:text-stone-200'
                }`}
              >
                <span className="font-mono text-[10px] opacity-80">{anchor.yearLabel}</span>
                <span>{anchor.title}</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              key={expanded.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 grid gap-3 rounded-xl border border-stone-200 bg-white/95 p-3 sm:grid-cols-12 dark:border-stone-800 dark:bg-stone-900/95">
                <div className="sm:col-span-4">
                  <HistoricalMedia
                    wikiTitle={expanded.wikiTitle}
                    creditLabel={`${expanded.title} (${expanded.civilization})`}
                    fallbackMotif="ziggurat"
                    eraColor={eraColor}
                    aspectClass="h-28"
                    className="rounded-lg"
                  />
                </div>
                <div className="sm:col-span-8 flex flex-col justify-center space-y-1.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-stone-900 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                      {expanded.yearLabel}
                    </span>
                    <span className="font-semibold text-stone-600 dark:text-stone-400">
                      {expanded.civilization}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-stone-900 dark:text-parchment-50">
                    {expanded.title}
                  </h4>
                  <p className="text-stone-700 dark:text-stone-300">{expanded.summary}</p>
                  <p className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200">
                    <strong>Bible Sync:</strong> {expanded.bibleConnection}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const renderEventCard = (evt: BibleEvent, eraColor: string) => {
    const completed = isCompleted(evt.id);
    const saved = isBookmarked(evt.id);
    const primaryLocation = evt.locationIds[0] ? LOCATION_MAP.get(evt.locationIds[0]) : null;
    const isParallel = evt.parallelTrack !== 'main';
    const media = EVENT_MEDIA[evt.id];

    if (viewMode === 'compact') {
      return (
        <article
          key={evt.id}
          onClick={() => openEvent(evt.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openEvent(evt.id);
            }
          }}
          className={`group flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition hover:border-amber-600/70 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-600 ${
            isParallel
              ? 'border-indigo-200/90 bg-indigo-50/40 dark:border-indigo-900/60 dark:bg-indigo-950/20'
              : 'border-stone-200 bg-white/90 dark:border-stone-800 dark:bg-stone-900/75'
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="inline-flex h-6 min-w-7 shrink-0 items-center justify-center rounded-md px-1 font-mono text-[11px] font-bold text-white"
              style={{ backgroundColor: eraColor }}
            >
              #{evt.chronologicalOrder}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="truncate font-serif text-lg font-bold text-stone-900 group-hover:text-amber-800 dark:text-parchment-50 dark:group-hover:text-amber-400">
                  {evt.title}
                </h4>
                {isParallel && (
                  <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
                    {TRACK_LABELS[evt.parallelTrack]}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 text-[11px] text-stone-500 dark:text-stone-400">
                <span className="font-mono">{evt.dateLabel}</span>
                <span className="font-mono text-amber-800 dark:text-amber-400">
                  {evt.scriptureRefs[0]}
                </span>
                {primaryLocation && <span>{primaryLocation.ancientName}</span>}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleComplete(evt.id);
            }}
            aria-label={completed ? 'Mark unstudied' : 'Mark studied'}
            className={`shrink-0 rounded-full p-1 transition ${
              completed
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-stone-300 hover:text-stone-600 dark:text-stone-600'
            }`}
          >
            {completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
          </button>
        </article>
      );
    }

    return (
      <article
        key={evt.id}
        onClick={() => openEvent(evt.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openEvent(evt.id);
          }
        }}
        className={`group relative cursor-pointer overflow-hidden rounded-2xl border transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-600 ${
          isParallel
            ? 'border-indigo-200/90 bg-indigo-50/40 dark:border-indigo-900/60 dark:bg-indigo-950/25'
            : 'border-stone-200 bg-white/90 dark:border-stone-800 dark:bg-stone-900/75'
        }`}
      >
        {/* Visual Storyboard Artwork Strip */}
        <HistoricalMedia
          wikiTitle={media?.wikiTitle}
          creditLabel={media?.creditLabel}
          fallbackMotif={evt.illustrationMotif}
          eraColor={eraColor}
          aspectClass="h-32 sm:h-36"
          scrim
          hoverZoom
        >
          <div className="absolute inset-0 flex flex-col justify-between p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2 font-mono text-[11px] font-bold text-white shadow"
                  style={{ backgroundColor: eraColor }}
                >
                  #{evt.chronologicalOrder}
                </span>
                <span className="rounded-full bg-stone-950/75 px-2.5 py-0.5 font-mono text-[11px] font-medium text-stone-100 backdrop-blur-sm">
                  {evt.dateLabel}
                </span>
                {evt.dateCertainty === 'debated' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/95 px-2 py-0.5 text-[10px] font-bold text-stone-950 shadow">
                    <AlertTriangle className="h-3 w-3" /> Date Debate
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {saved && (
                  <span className="rounded-full bg-stone-950/70 p-1 backdrop-blur-sm">
                    <Bookmark className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  </span>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleComplete(evt.id);
                  }}
                  aria-label={completed ? 'Mark unstudied' : 'Mark studied'}
                  className={`rounded-full p-1 backdrop-blur-sm transition ${
                    completed
                      ? 'bg-emerald-500 text-stone-950 shadow'
                      : 'bg-stone-950/60 text-stone-200 hover:bg-stone-900'
                  }`}
                >
                  {completed ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              {isParallel && (
                <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-indigo-500/90 px-2 py-0.5 text-[10px] font-bold text-white shadow">
                  <Layers className="h-3 w-3" />
                  {evt.parallelTrackLabel ?? TRACK_LABELS[evt.parallelTrack]}
                </span>
              )}
              <h4 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-white drop-shadow group-hover:text-amber-200">
                {evt.title}
              </h4>
            </div>
          </div>
        </HistoricalMedia>

        <div className="p-4">
          <p className="line-clamp-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
            {evt.summary}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-stone-500 dark:text-stone-400">
            <span className="font-mono font-medium text-amber-800 dark:text-amber-400">
              {evt.scriptureRefs[0]}
              {evt.scriptureRefs.length > 1 ? ` +${evt.scriptureRefs.length - 1}` : ''}
            </span>
            {primaryLocation && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {primaryLocation.ancientName}
              </span>
            )}
            {evt.researchNotes.length > 0 && (
              <span className="inline-flex items-center gap-1">
                <Landmark className="h-3 w-3" /> {evt.researchNotes.length} Research Note
                {evt.researchNotes.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Page header + View Mode Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
            Interactive Chronology & World Sync
          </span>
          <h1 className="mt-1 font-serif text-4xl font-bold text-stone-900 dark:text-parchment-50">
            Strict Chronological Timeline
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Visual storyboards with parallel track lanes (Job, Psalms, Prophets, 4 Gospels,
            Epistles) anchored alongside world history landmarks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-700 dark:bg-stone-900">
            <button
              type="button"
              onClick={() => setViewMode('storyboard')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'storyboard'
                  ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Storyboard
            </button>
            <button
              type="button"
              onClick={() => setViewMode('compact')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'compact'
                  ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <List className="h-3.5 w-3.5" /> Compact Spine
            </button>
          </div>
          <span className="hidden sm:inline font-mono text-xs text-stone-500 dark:text-stone-400">
            <strong>{filteredEvents.length}</strong>/{EVENTS.length}
          </span>
        </div>
      </div>

      {/* Horizontal Scrubbable Era Ribbon */}
      <div className="rounded-2xl border border-stone-200 bg-white/80 p-3 shadow-sm dark:border-stone-800 dark:bg-stone-900/70">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Scrub by Era (1 → 14)
          </span>
          {selectedEra !== 'all' && (
            <button
              type="button"
              onClick={() => handleSelectEra('all')}
              className="text-xs font-semibold text-amber-800 hover:underline dark:text-amber-400"
            >
              Show All 14 Eras
            </button>
          )}
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1.5">
          <button
            type="button"
            onClick={() => handleSelectEra('all')}
            className={`shrink-0 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
              selectedEra === 'all'
                ? 'border-stone-900 bg-stone-900 text-parchment-50 dark:border-amber-500 dark:bg-amber-600 dark:text-stone-950'
                : 'border-stone-200 bg-parchment-50 text-stone-700 hover:bg-parchment-200/70 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300'
            }`}
          >
            All 14 Eras
          </button>
          {ERAS.map((era) => {
            const active = selectedEra === era.id;
            const prog = getEraProgress(era.id);
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => handleSelectEra(era.id)}
                className={`group shrink-0 rounded-xl border px-3 py-2 text-left transition ${
                  active
                    ? 'border-transparent text-white shadow-sm'
                    : 'border-stone-200 bg-parchment-50 text-stone-700 hover:border-stone-300 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300'
                }`}
                style={active ? { backgroundColor: era.color } : undefined}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: active ? '#fff' : era.color }}
                  />
                  <span className="font-mono text-[10px] opacity-80">E{era.order}</span>
                  <span className="text-xs font-semibold">{era.shortName}</span>
                </div>
                <div className="mt-0.5 font-mono text-[10px] opacity-75">
                  {prog.completed}/{prog.total} done
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Controls */}
      <div className="rounded-2xl border border-stone-200 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-900/60">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, verses, artifacts..."
              className="w-full rounded-xl border border-stone-200 bg-parchment-50 py-2 pl-9 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </div>

          <select
            value={testament}
            onChange={(e) => setTestament(e.target.value as 'all' | TestamentScope)}
            aria-label="Filter by Testament"
            className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          >
            <option value="all">All Testaments</option>
            <option value="OT">Old Testament</option>
            <option value="Intertestamental">400 Silent Years</option>
            <option value="NT">New Testament</option>
          </select>

          <select
            value={characterFilter}
            onChange={(e) => setCharacterFilter(e.target.value)}
            aria-label="Filter by Character"
            className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          >
            <option value="all">All Characters</option>
            {CHARACTERS.map((c) => (
              <option key={c.id} value={c.id}>
                #{c.firstAppearanceOrder} {c.name}
              </option>
            ))}
          </select>

          <select
            value={bookFilter}
            onChange={(e) => setBookFilter(e.target.value)}
            aria-label="Filter by Bible Book"
            className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          >
            <option value="all">All 66 Books</option>
            {BOOKS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} (Chron #{b.chronologicalOrder})
              </option>
            ))}
          </select>

          <select
            value={trackFilter}
            onChange={(e) => setTrackFilter(e.target.value as 'all' | ParallelTrack)}
            aria-label="Filter by Track"
            className="rounded-xl border border-stone-200 bg-parchment-50 px-3 py-2 text-xs text-stone-800 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          >
            <option value="all">All Tracks (Main + Parallel)</option>
            <option value="main">Main Narrative Spine</option>
            <option value="wisdom">Parallel: Job & Wisdom</option>
            <option value="prophets">Parallel: Prophets</option>
            <option value="gospels">Parallel: 4 Gospels</option>
            <option value="epistles">Parallel: Epistles in Acts</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                savedOnly
                  ? 'border-amber-600 bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                  : 'border-stone-200 bg-parchment-50 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" /> Saved Only
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-stone-500 dark:text-stone-400">
              <Filter className="h-3 w-3" /> Tap World History badges to anchor dates to secular
              civilizations
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
            >
              <X className="h-3.5 w-3.5" /> Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Grouped Chronological Timeline */}
      {groupedByEra.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 py-16 text-center dark:border-stone-700">
          <p className="font-serif text-2xl font-bold text-stone-700 dark:text-stone-300">
            No timeline events match these filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-parchment-50 dark:bg-amber-600 dark:text-stone-950"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedByEra.map(({ era, events, worldAnchors }) => {
            const hasParallelEvents = events.some((e) => e.parallelTrack !== 'main');
            const hasMainEvents = events.some((e) => e.parallelTrack === 'main');
            const useDualLane = hasParallelEvents && hasMainEvents;

            return (
              <section key={era.id} className="space-y-4">
                {/* Era Header Banner */}
                <div
                  className="rounded-2xl border border-stone-200 bg-parchment-100/90 p-5 dark:border-stone-800 dark:bg-stone-900/90"
                  style={{ borderLeftWidth: 6, borderLeftColor: era.color }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-xs font-bold text-white"
                        style={{ backgroundColor: era.color }}
                      >
                        ERA {String(era.order).padStart(2, '0')}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-parchment-50">
                        {era.name}
                      </h2>
                    </div>
                    <span className="font-mono text-xs font-semibold text-stone-600 dark:text-stone-400">
                      {era.dateRangeLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-stone-700 dark:text-stone-300">{era.summary}</p>
                </div>

                {/* Interactive World History Sync Strip */}
                {renderWorldHistoryStrip(worldAnchors, era.color)}

                {/* Parallel-Aware Timeline Spine */}
                {useDualLane ? (
                  <div className="grid gap-4 lg:grid-cols-12">
                    <div className="min-w-0 lg:col-span-7 space-y-3">
                      <div className="px-1 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Main Historical Spine
                      </div>
                      <div className="relative space-y-3 border-l-2 border-stone-300 pl-4 dark:border-stone-700">
                        {events
                          .filter((e) => e.parallelTrack === 'main')
                          .map((evt) => renderEventCard(evt, era.color))}
                      </div>
                    </div>

                    <div className="min-w-0 lg:col-span-5 space-y-3">
                      <div className="flex items-center gap-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        <Layers className="h-3.5 w-3.5" /> Overlapping Parallel Track
                      </div>
                      <div className="space-y-3 border-l-2 border-dashed border-indigo-300 pl-4 dark:border-indigo-800">
                        {events
                          .filter((e) => e.parallelTrack !== 'main')
                          .map((evt) => renderEventCard(evt, era.color))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className={
                      viewMode === 'storyboard'
                        ? 'grid gap-4 md:grid-cols-2'
                        : 'relative space-y-2.5 border-l-2 border-stone-300 pl-4 sm:pl-6 dark:border-stone-700'
                    }
                  >
                    {events.map((evt) => renderEventCard(evt, era.color))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
