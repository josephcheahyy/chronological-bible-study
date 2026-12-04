import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Circle,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  BookMarked,
  Landmark,
  AlertTriangle,
  StickyNote,
  ExternalLink,
  Layers,
  Image as ImageIcon,
  Lightbulb,
  BookOpenCheck,
} from 'lucide-react';
import {
  BOOK_MAP,
  CHARACTER_MAP,
  ERA_MAP,
  EVENT_MAP,
  EVENT_MEDIA,
  LOCATION_MAP,
  getAdjacentEvents,
  getPlainInsightForEvent,
  type Book,
  type Character,
  type Location,
} from '../data';
import { useStudy } from '../context/StudyContext';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { HistoricalMedia } from './HistoricalMedia';
import { ScriptureReader } from './ScriptureReader';
import { MiniMap } from './MiniMap';

export const EventDrawer: React.FC = () => {
  const {
    activeEventId,
    closeEvent,
    openEvent,
    isCompleted,
    isBookmarked,
    toggleComplete,
    toggleBookmark,
    state,
    saveNote,
  } = useStudy();
  const navigate = useNavigate();
  const [noteDraft, setNoteDraft] = useState('');
  const [mediaTab, setMediaTab] = useState<'primary' | 'artifact'>('primary');
  const drawerRef = useRef<HTMLElement>(null);

  const event = activeEventId ? EVENT_MAP.get(activeEventId) ?? null : null;

  useDialogA11y(Boolean(event), drawerRef, closeEvent);

  useEffect(() => {
    if (event) {
      setNoteDraft(state.notes[event.id] ?? '');
      setMediaTab('primary');
    }
  }, [event, state.notes]);

  // PC Keyboard arrow navigation (Left / Right) between chronological events when drawer is open
  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const { prev, next } = getAdjacentEvents(event.id);
      if (e.key === 'ArrowLeft' && prev) {
        e.preventDefault();
        openEvent(prev.id);
      } else if (e.key === 'ArrowRight' && next) {
        e.preventDefault();
        openEvent(next.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [event, openEvent]);

  return (
    <AnimatePresence>
      {event && (() => {
        const era = ERA_MAP.get(event.eraId);
        const media = EVENT_MEDIA[event.id];
        const hasArtifact = Boolean(media?.artifactWikiTitle);
        const completed = isCompleted(event.id);
        const bookmarked = isBookmarked(event.id);
        const { prev, next } = getAdjacentEvents(event.id);
        const plainInsight = getPlainInsightForEvent(event.id);

        const characters = event.characterIds
          .map((id) => CHARACTER_MAP.get(id))
          .filter((c): c is Character => Boolean(c));
        const books = event.bookIds
          .map((id) => BOOK_MAP.get(id))
          .filter((b): b is Book => Boolean(b));
        const locations = event.locationIds
          .map((id) => LOCATION_MAP.get(id))
          .filter((l): l is Location => Boolean(l));

        const certaintyBadge =
          event.dateCertainty === 'well-attested'
            ? {
                label: 'Historically Well-Attested',
                cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
              }
            : event.dateCertainty === 'debated'
            ? {
                label: 'Scholarly Date Debate',
                cls: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300',
              }
            : {
                label: 'Approximate Date',
                cls: 'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300',
              };

        const activeWikiTitle =
          mediaTab === 'artifact' && hasArtifact ? media?.artifactWikiTitle : media?.wikiTitle;
        const activeCredit =
          mediaTab === 'artifact' && hasArtifact
            ? media?.artifactLabel
            : media?.creditLabel ?? event.imageCaption;

        return (
          <motion.div
            key="event-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex justify-end bg-stone-950/60 backdrop-blur-[2px]"
            onClick={closeEvent}
            role="dialog"
            aria-modal="true"
            aria-label={event.title}
          >
            <motion.aside
              ref={drawerRef}
              tabIndex={-1}
              key="event-drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="relative flex h-dvh w-full max-w-2xl flex-col border-l border-stone-200 bg-parchment-50 shadow-2xl dark:border-stone-800 dark:bg-stone-925"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top sticky bar */}
              <div className="flex items-center justify-between gap-3 border-b border-stone-200 bg-parchment-100/95 px-5 py-3.5 dark:border-stone-800 dark:bg-stone-900/95">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white"
                    style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                  >
                    {event.chronologicalOrder}
                  </span>
                  <span className="truncate text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                    Era {era?.order}: {era?.name}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-pressed={bookmarked}
                    onClick={() => toggleBookmark(event.id)}
                    title={bookmarked ? 'Remove bookmark' : 'Bookmark event'}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                      bookmarked
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300'
                        : 'text-stone-600 hover:bg-stone-200/70 dark:text-stone-400 dark:hover:bg-stone-800'
                    }`}
                  >
                    {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    <span className="hidden sm:inline">{bookmarked ? 'Saved' : 'Save'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleComplete(event.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      completed
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'bg-stone-900 text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950 dark:hover:bg-amber-500'
                    }`}
                  >
                    {completed ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                    {completed ? 'Completed' : 'Mark Studied'}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      closeEvent();
                    }}
                    aria-label="Close detail panel"
                    className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
                {/* Title + meta */}
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium text-stone-600 dark:text-stone-400">
                      {event.dateLabel}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${certaintyBadge.cls}`}>
                      {certaintyBadge.label}
                    </span>
                    {event.parallelTrack !== 'main' && event.parallelTrackLabel && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-medium text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                        <Layers className="h-3 w-3" />
                        {event.parallelTrackLabel}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-3xl font-bold leading-tight text-stone-900 dark:text-parchment-50">
                    {event.title}
                  </h2>
                </div>

                {/* Real Historical Artwork / Archaeological Artifact Viewer */}
                <div className="space-y-2">
                  {hasArtifact && (
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        <ImageIcon className="h-3.5 w-3.5" /> Historical Exhibit Media
                      </span>
                      <div className="inline-flex rounded-lg border border-stone-200 bg-parchment-100 p-0.5 dark:border-stone-800 dark:bg-stone-900">
                        <button
                          type="button"
                          onClick={() => setMediaTab('primary')}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                            mediaTab === 'primary'
                              ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                              : 'text-stone-600 dark:text-stone-400'
                          }`}
                        >
                          Site / Artwork
                        </button>
                        <button
                          type="button"
                          onClick={() => setMediaTab('artifact')}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                            mediaTab === 'artifact'
                              ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                              : 'text-stone-600 dark:text-stone-400'
                          }`}
                        >
                          Museum Artifact
                        </button>
                      </div>
                    </div>
                  )}

                  <HistoricalMedia
                    wikiTitle={activeWikiTitle}
                    creditLabel={activeCredit}
                    fallbackMotif={event.illustrationMotif}
                    eraColor={era?.color ?? '#8B6F47'}
                    eraLabel={`Era ${era?.order ?? ''}`}
                    dateLabel={event.dateLabel}
                    aspectClass="h-52 sm:h-60"
                    showCaptionBar
                    className="rounded-xl border border-stone-200 shadow-sm dark:border-stone-800"
                  />
                </div>

                {/* Summary & Why It Matters */}
                <div className="space-y-3">
                  <p className="text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                    {event.summary}
                  </p>
                  <div
                    className="rounded-xl border-l-4 bg-parchment-100/90 px-4 py-3 dark:bg-stone-900/80"
                    style={{ borderLeftColor: era?.color ?? '#8B6F47' }}
                  >
                    <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Why This Matters in the Big Story
                    </div>
                    <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                      {event.whyItMatters}
                    </p>
                  </div>
                </div>

                {/* Scholarly Date Debate note */}
                {event.dateDebateNote && (
                  <div className="rounded-xl border border-amber-300/80 bg-amber-50/80 p-4 dark:border-amber-800/60 dark:bg-amber-950/30">
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Chronology & Scholarly Date Debate
                    </div>
                    <p className="text-sm leading-relaxed text-amber-950/90 dark:text-amber-100/90">
                      {event.dateDebateNote}
                    </p>
                  </div>
                )}

                {/* Live Scripture Reader */}
                <div className="space-y-2">
                  <div className="flex items-center justify-end">
                    {event.scriptureRefs[0] && (
                      <button
                        type="button"
                        onClick={() => {
                          closeEvent();
                          navigate(`/study?ref=${encodeURIComponent(event.scriptureRefs[0])}`);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline dark:text-amber-400"
                      >
                        <BookOpenCheck className="h-3.5 w-3.5" /> Open in Full Verse Study Companion →
                      </button>
                    )}
                  </div>
                  <ScriptureReader refs={event.scriptureRefs} fallbackExcerpt={event.fallbackExcerpt} />
                </div>

                {/* Plain-English Meaning Made Simple */}
                <div className="rounded-xl border border-emerald-300/60 bg-emerald-50/50 p-4 space-y-2.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">
                    <Lightbulb className="h-4 w-4" />
                    Plain-English Meaning Made Simple
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-stone-900 dark:text-stone-100">
                    {plainInsight.plainEnglishSummary}
                  </p>
                  <div className="grid gap-2 text-xs sm:grid-cols-2">
                    <div className="rounded-lg bg-white/80 p-2.5 dark:bg-stone-950/60">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        Who & Why
                      </div>
                      <p className="mt-0.5 leading-relaxed text-stone-700 dark:text-stone-300">
                        {plainInsight.whoAndWhy}
                      </p>
                    </div>
                    <div className="rounded-lg bg-white/80 p-2.5 dark:bg-stone-950/60">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        Common Misunderstanding
                      </div>
                      <p className="mt-0.5 leading-relaxed text-stone-700 dark:text-stone-300">
                        {plainInsight.commonMisunderstanding}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Linked Characters & Books */}
                <div className="grid gap-4 sm:grid-cols-2">
                  {characters.length > 0 && (
                    <div className="rounded-xl border border-stone-200 bg-white/70 p-4 dark:border-stone-800 dark:bg-stone-900/50">
                      <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        <Users className="h-3.5 w-3.5" />
                        Key People
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {characters.map((ch) => (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => {
                              closeEvent();
                              navigate(`/characters?id=${ch.id}`);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-parchment-50 px-2.5 py-1 text-xs font-medium text-stone-800 hover:border-amber-600 hover:text-amber-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-amber-400"
                          >
                            <span className="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                              #{ch.firstAppearanceOrder}
                            </span>
                            {ch.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {books.length > 0 && (
                    <div className="rounded-xl border border-stone-200 bg-white/70 p-4 dark:border-stone-800 dark:bg-stone-900/50">
                      <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        <BookMarked className="h-3.5 w-3.5" />
                        Bible Books Covered
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {books.map((bk) => (
                          <button
                            key={bk.id}
                            type="button"
                            onClick={() => {
                              closeEvent();
                              navigate(`/books?book=${bk.id}`);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-parchment-50 px-2.5 py-1 text-xs font-medium text-stone-800 hover:border-amber-600 hover:text-amber-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-amber-400"
                          >
                            {bk.name}
                            <span className="font-mono text-[10px] text-stone-400">
                              C#{bk.chronologicalOrder}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Geography Mini-Map */}
                {locations.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        <MapPin className="h-3.5 w-3.5" />
                        Geographic Anchor{locations.length > 1 ? 's' : ''}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          closeEvent();
                          navigate(`/map?loc=${locations[0].id}`);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 hover:underline dark:text-amber-400"
                      >
                        Open in Biblical Atlas <ExternalLink className="h-3 w-3" />
                      </button>
                    </div>
                    <MiniMap locations={locations} color={era?.color ?? '#8B6F47'} />
                    <div className="flex flex-wrap gap-2">
                      {locations.map((loc) => (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => {
                            closeEvent();
                            navigate(`/map?loc=${loc.id}`);
                          }}
                          className="rounded-lg bg-parchment-100 px-2.5 py-1 text-left text-xs hover:bg-parchment-200 dark:bg-stone-900 dark:hover:bg-stone-800"
                        >
                          <span className="font-semibold text-stone-900 dark:text-stone-100">
                            {loc.ancientName}
                          </span>
                          <span className="ml-1.5 text-stone-500 dark:text-stone-400">
                            ({loc.modernName})
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Archaeology & Research Notes */}
                {event.researchNotes.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      <Landmark className="h-3.5 w-3.5" />
                      Archaeology, Artifacts & Historical Evidence
                    </div>
                    <div className="space-y-2.5">
                      {event.researchNotes.map((note, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-stone-200 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-900/60"
                        >
                          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">
                              {note.title}
                            </h4>
                            <span className="rounded bg-stone-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                              {note.category}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                            {note.detail}
                          </p>
                          {note.sourceHint && (
                            <div className="mt-2 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                              Archive / Collection: {note.sourceHint}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Personal Study Notes */}
                <div className="rounded-xl border border-stone-200 bg-white/70 p-4 dark:border-stone-800 dark:bg-stone-900/50">
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="event-study-note"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400"
                    >
                      <StickyNote className="h-3.5 w-3.5" />
                      Personal Study Notes
                    </label>
                    <span className="text-[11px] text-stone-400">Auto-saved locally</span>
                  </div>
                  <textarea
                    id="event-study-note"
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => {
                      setNoteDraft(e.target.value);
                      saveNote(event.id, e.target.value);
                    }}
                    placeholder="Write questions, takeaways, or cross-references for this event..."
                    className="w-full rounded-lg border border-stone-200 bg-parchment-50 px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                  />
                </div>
              </div>

              {/* Footer chronological prev/next navigation (safe-area aware on phones) */}
              <div className="flex items-center justify-between gap-2 border-t border-stone-200 bg-parchment-100/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5 dark:border-stone-800 dark:bg-stone-900/95">
                <button
                  type="button"
                  disabled={!prev}
                  onClick={() => prev && openEvent(prev.id)}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-200/70 disabled:opacity-35 dark:text-stone-300 dark:hover:bg-stone-800"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" />
                  <span className="max-w-[110px] sm:max-w-[160px] truncate">
                    {prev ? `#${prev.chronologicalOrder} ${prev.title}` : 'Start'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleComplete(event.id)}
                  className={`inline-flex sm:hidden min-h-[40px] items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                    completed
                      ? 'bg-emerald-700 text-white'
                      : 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                  }`}
                >
                  {completed ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                  {completed ? 'Done' : 'Studied'}
                </button>

                <button
                  type="button"
                  disabled={!next}
                  onClick={() => next && openEvent(next.id)}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-200/70 disabled:opacity-35 dark:text-stone-300 dark:hover:bg-stone-800"
                >
                  <span className="max-w-[110px] sm:max-w-[160px] truncate">
                    {next ? `#${next.chronologicalOrder} ${next.title}` : 'End'}
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        );
      })()}
    </AnimatePresence>
  );
};
