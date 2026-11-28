import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Clock,
  Globe2,
  HelpCircle,
  Map as MapIcon,
  Play,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BOOKS,
  CHARACTERS,
  ERAS,
  EVENTS,
  EVENT_MAP,
  LOCATIONS,
  getBooksForEra,
  getEventsForEra,
} from '../data';
import { useStudy } from '../context/StudyContext';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    openEvent,
    openOrderModal,
    getEraProgress,
    overallProgress,
    nextRecommendedEventId,
    resetProgress,
  } = useStudy();

  const [confirmReset, setConfirmReset] = useState(false);

  const recommendedEvent = EVENT_MAP.get(nextRecommendedEventId) ?? EVENTS[0];
  const recommendedEra = ERAS.find((e) => e.id === recommendedEvent.eraId);
  const bookmarkedEvents = state.bookmarkedEventIds
    .map((id) => EVENT_MAP.get(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const sections = [
    {
      title: 'Old Testament — From Creation to Second Temple',
      subtitle: '10 Chronological Eras · Genesis through Malachi',
      eras: ERAS.filter((e) => e.testament === 'OT'),
    },
    {
      title: 'The Bridge — Between the Testaments',
      subtitle: 'Why the world of Matthew looks nothing like Malachi',
      eras: ERAS.filter((e) => e.testament === 'Intertestamental'),
    },
    {
      title: 'New Testament — Messiah, Mission & New Creation',
      subtitle: '3 Chronological Eras · Gospels, Acts, Interleaved Epistles & Revelation',
      eras: ERAS.filter((e) => e.testament === 'NT'),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Hero + Continue Studying Card */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-stone-200 bg-gradient-to-br from-parchment-100 via-parchment-50 to-amber-50/40 p-6 sm:p-8 shadow-sm dark:border-stone-800 dark:from-stone-900 dark:via-stone-925 dark:to-stone-900">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/20 bg-amber-100/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/60 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" /> 0 to Hero · Strict Chronological Order
            </div>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-stone-900 dark:text-parchment-50">
              Understand the entire Bible as one unbroken story.
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300">
              Walk from Creation to Revelation in historical sequence—seeing when characters first
              appear, where books actually fit in history, where events happened on a real map, and
              what archaeology reveals alongside Scripture.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openEvent(recommendedEvent.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-parchment-50 shadow-sm transition hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950 dark:hover:bg-amber-500"
            >
              <Play className="h-4 w-4 fill-current" />
              {overallProgress.completed === 0
                ? 'Start Here: #1 Creation'
                : `Continue: #${recommendedEvent.chronologicalOrder} ${recommendedEvent.title}`}
            </button>

            <button
              type="button"
              onClick={() => navigate('/timeline')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white/80 px-4 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700"
            >
              Open Full Timeline <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right column: Progress Tracker + Why Not Chronological Explainer */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl border border-stone-200 bg-white/80 p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900/70">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Your Chronological Journey
              </span>
              {overallProgress.completed > 0 && (
                confirmReset ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        resetProgress();
                        setConfirmReset(false);
                      }}
                      className="rounded bg-red-600 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-red-700"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded px-2 py-0.5 text-[11px] text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1 text-[11px] text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                )
              )}
            </div>

            <div className="mt-3 flex items-baseline justify-between">
              <div className="font-serif text-4xl font-bold text-stone-900 dark:text-parchment-50">
                {overallProgress.percent}%
              </div>
              <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                {overallProgress.completed} of {overallProgress.total} events studied
              </div>
            </div>

            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
              <div
                className="h-full rounded-full bg-amber-600 transition-all duration-500"
                style={{ width: `${overallProgress.percent}%` }}
              />
            </div>

            <div className="mt-4 rounded-xl bg-parchment-100/80 p-3 text-xs dark:bg-stone-950/70">
              <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Up Next · Era {recommendedEra?.order} ({recommendedEra?.shortName})
              </div>
              <button
                type="button"
                onClick={() => openEvent(recommendedEvent.id)}
                className="mt-0.5 flex w-full items-center justify-between text-left font-semibold text-stone-900 hover:text-amber-800 dark:text-stone-100 dark:hover:text-amber-400"
              >
                <span className="truncate">
                  #{recommendedEvent.chronologicalOrder} {recommendedEvent.title}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            </div>
          </div>

          {/* Quick Explainer Widget */}
          <div className="flex-1 rounded-2xl border border-amber-300/60 bg-amber-50/70 p-5 dark:border-amber-800/50 dark:bg-amber-950/25">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                <HelpCircle className="h-4 w-4" />
                Why isn’t the Bible in chronological order?
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-amber-950/90 dark:text-amber-100/90">
              Standard Bibles group all 66 books by <strong>genre & length</strong> (Law, History,
              Poetry, Prophets, Letters)—so <strong>Job</strong> sits #18 instead of beside Abraham,
              and <strong>Paul’s letters</strong> are sorted longest-to-shortest instead of by date.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openOrderModal}
                className="rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-semibold text-amber-50 hover:bg-amber-800 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
              >
                Read 60-Second Guide
              </button>
              <button
                type="button"
                onClick={() => navigate('/books')}
                className="rounded-lg border border-amber-800/30 bg-white/70 px-3 py-1.5 text-xs font-semibold text-amber-950 hover:bg-white dark:border-amber-700/50 dark:bg-stone-900/60 dark:text-amber-200"
              >
                Compare 66 Books →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Study Pillars Strip */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          {
            label: 'Chronological Events',
            value: `${EVENTS.length}`,
            sub: 'Across 14 Eras + Parallel Tracks',
            icon: Clock,
            to: '/timeline',
          },
          {
            label: 'First-Appearance Index',
            value: `${CHARACTERS.length}`,
            sub: '#1 Adam → #46 James + Overlaps',
            icon: Users,
            to: '/characters',
          },
          {
            label: 'Biblical Atlas Pins',
            value: `${LOCATIONS.length}`,
            sub: '5 Mapped Routes & Real Coords',
            icon: MapIcon,
            to: '/map',
          },
          {
            label: 'Canonical vs. Chron.',
            value: `${BOOKS.length}`,
            sub: 'Every OT & NT Book Slotted',
            icon: BookOpen,
            to: '/books',
          },
        ].map(({ label, value, sub, icon: Icon, to }) => (
          <button
            key={label}
            type="button"
            onClick={() => navigate(to)}
            className="group rounded-xl border border-stone-200 bg-white/80 p-4 text-left transition hover:-translate-y-0.5 hover:border-amber-600/60 hover:shadow-md dark:border-stone-800 dark:bg-stone-900/60 dark:hover:border-amber-500/60"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-3xl font-bold text-stone-900 dark:text-parchment-50">
                {value}
              </span>
              <Icon className="h-4 w-4 text-stone-400 transition group-hover:text-amber-700 dark:group-hover:text-amber-400" />
            </div>
            <div className="mt-1 text-xs font-semibold text-stone-800 dark:text-stone-200">
              {label}
            </div>
            <div className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">{sub}</div>
          </button>
        ))}
      </section>

      {/* Bookmarked Events Strip (appears when user bookmarks events) */}
      {bookmarkedEvents.length > 0 && (
        <section className="rounded-2xl border border-stone-200 bg-white/70 p-5 dark:border-stone-800 dark:bg-stone-900/50">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <Bookmark className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
            Your Saved Study Bookmarks ({bookmarkedEvents.length})
          </div>
          <div className="flex flex-wrap gap-2">
            {bookmarkedEvents.map((evt) => (
              <button
                key={evt.id}
                type="button"
                onClick={() => openEvent(evt.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-parchment-50 px-3 py-1.5 text-xs font-medium text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              >
                <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400">
                  #{evt.chronologicalOrder}
                </span>
                {evt.title}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 14-Era Visual Roadmap */}
      <section className="space-y-8">
        <div>
          <h2 className="font-serif text-3xl font-bold text-stone-900 dark:text-parchment-50">
            The 14-Era Chronological Roadmap
          </h2>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Follow Scripture in historical order—including the 400 Silent Years bridge between
            Malachi and Matthew.
          </p>
        </div>

        {sections.map((section) => (
          <div key={section.title} className="space-y-4">
            <div className="border-b border-stone-200 pb-2 dark:border-stone-800">
              <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                {section.title}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">{section.subtitle}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {section.eras.map((era) => {
                const progress = getEraProgress(era.id);
                const eraEvents = getEventsForEra(era.id);
                const eraBooks = getBooksForEra(era.id);
                const isDone = progress.total > 0 && progress.completed === progress.total;

                return (
                  <article
                    key={era.id}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white/85 p-5 shadow-sm transition hover:border-stone-300 hover:shadow-md dark:border-stone-800 dark:bg-stone-900/70 dark:hover:border-stone-700"
                  >
                    {/* Top colored museum stripe */}
                    <div
                      className="absolute left-0 top-0 h-1.5 w-full"
                      style={{ backgroundColor: era.color }}
                    />

                    <div>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex h-6 items-center rounded-md px-2 font-mono text-[11px] font-bold text-white"
                            style={{ backgroundColor: era.color }}
                          >
                            ERA {String(era.order).padStart(2, '0')}
                          </span>
                          <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                            {era.dateRangeLabel}
                          </span>
                        </div>
                        {isDone ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" /> Complete
                          </span>
                        ) : (
                          <span className="font-mono text-xs font-semibold text-stone-500 dark:text-stone-400">
                            {progress.completed}/{progress.total}
                          </span>
                        )}
                      </div>

                      <h4 className="mt-2.5 font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
                        {era.name}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                        {era.summary}
                      </p>

                      {/* World History Parallel Context */}
                      <div className="mt-3 rounded-xl bg-parchment-100/80 px-3.5 py-2.5 text-xs text-stone-700 dark:bg-stone-950/70 dark:text-stone-300">
                        <div className="mb-0.5 flex items-center gap-1 font-semibold uppercase tracking-wider text-[10px] text-stone-500 dark:text-stone-400">
                          <Globe2 className="h-3 w-3" /> Meanwhile in World History
                        </div>
                        {era.worldHistoryContext}
                      </div>

                      {/* Books in this Era */}
                      {eraBooks.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {eraBooks.slice(0, 7).map((b) => (
                            <span
                              key={b.id}
                              className="rounded border border-stone-200 bg-parchment-50 px-2 py-0.5 text-[11px] font-medium text-stone-600 dark:border-stone-700 dark:bg-stone-800/80 dark:text-stone-300"
                            >
                              {b.name}
                            </span>
                          ))}
                          {eraBooks.length > 7 && (
                            <span className="rounded px-1.5 py-0.5 text-[11px] text-stone-400">
                              +{eraBooks.length - 7} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-stone-200/70 dark:border-stone-800">
                      <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${progress.percent}%`,
                            backgroundColor: era.color,
                          }}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {eraEvents[0] && (
                          <button
                            type="button"
                            onClick={() => openEvent(eraEvents[0].id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-900 hover:text-amber-800 dark:text-stone-100 dark:hover:text-amber-400"
                          >
                            Start Era (#{eraEvents[0].chronologicalOrder}) <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => navigate(`/timeline?era=${era.id}`)}
                          className="rounded-lg bg-parchment-100 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-parchment-200 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
                        >
                          View {eraEvents.length} Events →
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
