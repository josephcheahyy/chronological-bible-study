import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import {
  Trophy,
  Flame,
  Swords,
  ListOrdered,
  CheckCircle2,
  XCircle,
  RotateCw,
  BookOpen,
  ArrowUp,
  ArrowDown,
  GripVertical,
  Share2,
  Check,
  Sparkles,
} from 'lucide-react';
import {
  CHARACTERS,
  ERA_MAP,
  EVENTS,
  EVENT_MAP,
  EVENT_MEDIA,
  formatYear,
  type BibleEvent,
} from '../data';
import { useStudy } from '../context/StudyContext';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { CharacterPortrait } from '../components/CharacterPortrait';

interface ShowdownPair {
  kind: 'event' | 'character';
  leftId: string;
  rightId: string;
  insight: string;
}

const CURATED_SHOWDOWNS: ShowdownPair[] = [
  {
    kind: 'event',
    leftId: 'evt-job-testing',
    rightId: 'evt-sinai-covenant',
    insight:
      'Job lived during the Patriarchal age (~2050 BC), roughly 600 years before Moses received the Ten Commandments at Mount Sinai!',
  },
  {
    kind: 'event',
    leftId: 'evt-daniel-babylon',
    rightId: 'evt-david-jerusalem',
    insight:
      'David captured Jerusalem (~1000 BC) over four centuries before Daniel was exiled to Babylon (605 BC).',
  },
  {
    kind: 'event',
    leftId: 'evt-esther-persia',
    rightId: 'evt-nehemiah-wall',
    insight:
      'Esther saved the Jewish community in Susa (~474 BC), about 30 years BEFORE Nehemiah rebuilt Jerusalem’s walls (445 BC).',
  },
  {
    kind: 'event',
    leftId: 'evt-jerusalem-council',
    rightId: 'evt-paul-ephesus-romans',
    insight:
      'The Jerusalem Council and earliest letters (James & Galatians, ~AD 48–49) happened 8 years BEFORE Paul wrote Romans (AD 57).',
  },
  {
    kind: 'event',
    leftId: 'evt-ruth-bethlehem',
    rightId: 'evt-solomon-temple',
    insight:
      'Ruth was King David’s great-grandmother during the Judges era (~1120 BC), ~150 years before Solomon built the First Temple (966 BC).',
  },
  {
    kind: 'event',
    leftId: 'evt-early-prophets',
    rightId: 'evt-fall-jerusalem',
    insight:
      'Jonah, Amos, and Isaiah preached during the 8th-century BC Assyrian crisis—more than 150 years before Babylon burned Jerusalem (586 BC).',
  },
  {
    kind: 'event',
    leftId: 'evt-maccabean-revolt',
    rightId: 'evt-jesus-birth',
    insight:
      'The Maccabean Revolt (167–164 BC, origin of Hanukkah) took place during the 400 Silent Years—about 160 years before Jesus’ birth!',
  },
  {
    kind: 'event',
    leftId: 'evt-paul-rome-prison',
    rightId: 'evt-temple-destroyed-70',
    insight:
      'Paul wrote his Prison Epistles under Roman house arrest in AD 60–62—nearly a decade before Rome destroyed Jerusalem’s Second Temple in AD 70.',
  },
];

function generateRandomEventShowdown(): ShowdownPair {
  const pool = EVENTS;
  let a = pool[Math.floor(Math.random() * pool.length)];
  let b = pool[Math.floor(Math.random() * pool.length)];
  let tries = 0;
  while (
    (a.id === b.id || Math.abs(a.yearEstimate - b.yearEstimate) < 25) &&
    tries < 25
  ) {
    b = pool[Math.floor(Math.random() * pool.length)];
    tries++;
  }
  const earlier = a.chronologicalOrder < b.chronologicalOrder ? a : b;
  const later = earlier.id === a.id ? b : a;
  const gap = Math.abs(later.yearEstimate - earlier.yearEstimate);
  return {
    kind: 'event',
    leftId: a.id,
    rightId: b.id,
    insight: `${earlier.title} (${earlier.dateLabel}) occurred roughly ${gap} years before ${later.title} (${later.dateLabel}).`,
  };
}

function generateRandomCharacterShowdown(): ShowdownPair {
  const pool = CHARACTERS;
  let a = pool[Math.floor(Math.random() * pool.length)];
  let b = pool[Math.floor(Math.random() * pool.length)];
  let tries = 0;
  while (
    (a.id === b.id || Math.abs(a.activeStartYear - b.activeStartYear) < 30) &&
    tries < 25
  ) {
    b = pool[Math.floor(Math.random() * pool.length)];
    tries++;
  }
  const earlier = a.firstAppearanceOrder < b.firstAppearanceOrder ? a : b;
  const later = earlier.id === a.id ? b : a;
  return {
    kind: 'character',
    leftId: a.id,
    rightId: b.id,
    insight: `${earlier.name} (First Appearance #${earlier.firstAppearanceOrder}, ${formatYear(
      earlier.activeStartYear,
    )}) enters Scripture before ${later.name} (#${later.firstAppearanceOrder}, ${formatYear(
      later.activeStartYear,
    )}).`,
  };
}

function generateTimelinePuzzle(): BibleEvent[] {
  // Pick 4 events from distinct eras so the ordering puzzle is unambiguous and educational
  const shuffled = [...EVENTS].sort(() => Math.random() - 0.5);
  const picked: BibleEvent[] = [];
  const usedEras = new Set<string>();
  for (const evt of shuffled) {
    if (usedEras.has(evt.eraId)) continue;
    picked.push(evt);
    usedEras.add(evt.eraId);
    if (picked.length === 4) break;
  }
  // Ensure the initial display is NOT already sorted
  const sortedIds = [...picked]
    .sort((a, b) => a.chronologicalOrder - b.chronologicalOrder)
    .map((e) => e.id)
    .join(',');
  if (picked.map((e) => e.id).join(',') === sortedIds) {
    picked.reverse();
  }
  return picked;
}

export const ChallengePage: React.FC = () => {
  const { state, openEvent, recordShowdownResult, recordTimelineResult, announce } = useStudy();
  const [gameMode, setGameMode] = useState<'showdown' | 'builder'>('showdown');

  // Showdown State
  const [showdownScope, setShowdownScope] = useState<'events' | 'characters'>('events');
  const [curatedIndex, setCuratedIndex] = useState(0);
  const [currentPair, setCurrentPair] = useState<ShowdownPair>(CURATED_SHOWDOWNS[0]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);

  // Timeline Builder State
  const [puzzleItems, setPuzzleItems] = useState<BibleEvent[]>(() => generateTimelinePuzzle());
  const [puzzleChecked, setPuzzleChecked] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const accuracy =
    state.challengeStats.showdownTotalPlayed > 0
      ? Math.round(
          (state.challengeStats.showdownTotalCorrect /
            state.challengeStats.showdownTotalPlayed) *
            100,
        )
      : 0;

  // Showdown resolution
  const showdownData = useMemo(() => {
    if (currentPair.kind === 'event') {
      const left = EVENT_MAP.get(currentPair.leftId) ?? EVENTS[0];
      const right = EVENT_MAP.get(currentPair.rightId) ?? EVENTS[1];
      const earlierId =
        left.chronologicalOrder < right.chronologicalOrder ? left.id : right.id;
      return { kind: 'event' as const, left, right, earlierId };
    }
    const left = CHARACTERS.find((c) => c.id === currentPair.leftId) ?? CHARACTERS[0];
    const right = CHARACTERS.find((c) => c.id === currentPair.rightId) ?? CHARACTERS[1];
    const earlierId =
      left.firstAppearanceOrder < right.firstAppearanceOrder ? left.id : right.id;
    return { kind: 'character' as const, left, right, earlierId };
  }, [currentPair]);

  const handleShowdownPick = (id: string) => {
    if (pickedId !== null) return;
    setPickedId(id);
    const won = id === showdownData.earlierId;
    const nextStreak = won ? streak + 1 : 0;
    setStreak(nextStreak);
    recordShowdownResult(won, nextStreak);
    announce(
      won
        ? `Correct! Streak is now ${nextStreak}.`
        : 'Not quite. Review the chronological dates below.',
    );
  };

  const nextShowdown = (scopeOverride?: 'events' | 'characters') => {
    const scope = scopeOverride ?? showdownScope;
    setPickedId(null);
    if (scope === 'characters') {
      setCurrentPair(generateRandomCharacterShowdown());
    } else if (curatedIndex + 1 < CURATED_SHOWDOWNS.length) {
      const nextIdx = curatedIndex + 1;
      setCuratedIndex(nextIdx);
      setCurrentPair(CURATED_SHOWDOWNS[nextIdx]);
    } else {
      setCurrentPair(generateRandomEventShowdown());
    }
  };

  // Timeline Builder scoring
  const correctOrder = useMemo(
    () => [...puzzleItems].sort((a, b) => a.chronologicalOrder - b.chronologicalOrder),
    [puzzleItems],
  );

  const slotStatuses = useMemo(
    () => puzzleItems.map((item, idx) => item.id === correctOrder[idx]?.id),
    [puzzleItems, correctOrder],
  );

  const puzzleCorrectCount = slotStatuses.filter(Boolean).length;

  const moveItem = (index: number, delta: -1 | 1) => {
    if (puzzleChecked) return;
    const target = index + delta;
    if (target < 0 || target >= puzzleItems.length) return;
    const copy = [...puzzleItems];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setPuzzleItems(copy);
  };

  const handleCheckPuzzle = () => {
    if (puzzleChecked) return;
    setPuzzleChecked(true);
    const isPerfect = puzzleCorrectCount === puzzleItems.length;
    recordTimelineResult(isPerfect);
    announce(
      isPerfect
        ? `Perfect timeline order! ${puzzleCorrectCount} of ${puzzleItems.length} correct.`
        : `${puzzleCorrectCount} of ${puzzleItems.length} events in the right chronological slot.`,
    );
  };

  const handleNewPuzzle = () => {
    setPuzzleChecked(false);
    setCopiedShare(false);
    setPuzzleItems(generateTimelinePuzzle());
  };

  const handleCopyScore = async () => {
    const boxes = slotStatuses.map((ok) => (ok ? '🟩' : '🟥')).join('');
    const text = `Chronos Scripture — Build the Timeline\n${boxes} ${puzzleCorrectCount}/4\nBest Showdown Streak: ${state.challengeStats.showdownBestStreak}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2200);
    } catch {
      // Clipboard blocked in some non-HTTPS contexts
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header + Stats Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" /> Interactive Chronology Arena
          </span>
          <h1 className="mt-1 font-serif text-4xl font-bold text-stone-900 dark:text-parchment-50">
            Chrono Challenge
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Lock in biblical chronology through rapid head-to-head showdowns and 4-card timeline
            ordering puzzles.
          </p>
        </div>

        {/* Score pills */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-mono dark:border-stone-800 dark:bg-stone-900">
            <Flame className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span>Streak:</span>
            <strong className="text-stone-900 dark:text-white">{streak}</strong>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-mono dark:border-stone-800 dark:bg-stone-900">
            <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span>Best:</span>
            <strong className="text-stone-900 dark:text-white">
              {state.challengeStats.showdownBestStreak}
            </strong>
          </div>
          {state.challengeStats.showdownTotalPlayed > 0 && (
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-mono dark:border-stone-800 dark:bg-stone-900">
              <span>Accuracy:</span>
              <strong className="text-emerald-700 dark:text-emerald-400">{accuracy}%</strong>
            </div>
          )}
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white/85 p-3 dark:border-stone-800 dark:bg-stone-900/70">
        <div className="inline-flex rounded-xl border border-stone-200 bg-parchment-100 p-1 dark:border-stone-700 dark:bg-stone-950">
          <button
            type="button"
            onClick={() => setGameMode('showdown')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
              gameMode === 'showdown'
                ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            <Swords className="h-3.5 w-3.5" /> Which Came First? Showdown
          </button>
          <button
            type="button"
            onClick={() => setGameMode('builder')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
              gameMode === 'builder'
                ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            <ListOrdered className="h-3.5 w-3.5" /> Build the Timeline (4 Cards)
          </button>
        </div>

        {gameMode === 'showdown' && (
          <div className="inline-flex rounded-lg border border-stone-200 bg-parchment-50 p-0.5 dark:border-stone-700 dark:bg-stone-950">
            {(['events', 'characters'] as const).map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => {
                  setShowdownScope(sc);
                  nextShowdown(sc);
                }}
                className={`rounded-md px-3 py-1 text-xs font-semibold capitalize transition ${
                  showdownScope === sc
                    ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                    : 'text-stone-600 dark:text-stone-400'
                }`}
              >
                {sc}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MODE 1: WHICH CAME FIRST SHOWDOWN */}
      {gameMode === 'showdown' ? (
        <section className="space-y-4">
          <div className="text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-parchment-50">
              {showdownData.kind === 'event'
                ? 'Tap the event that happened EARLIER in history'
                : 'Tap the person who appeared EARLIER in history'}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {showdownData.kind === 'event'
              ? ([showdownData.left, showdownData.right] as BibleEvent[]).map((evt) => {
                  const era = ERA_MAP.get(evt.eraId);
                  const media = EVENT_MEDIA[evt.id];
                  const isAnswered = pickedId !== null;
                  const isWinner = evt.id === showdownData.earlierId;
                  const isPicked = evt.id === pickedId;

                  let borderStyle =
                    'border-stone-200 hover:border-amber-600 dark:border-stone-800 dark:hover:border-amber-500';
                  if (isAnswered) {
                    if (isWinner) borderStyle = 'border-emerald-500 ring-2 ring-emerald-500/35';
                    else if (isPicked) borderStyle = 'border-red-500 ring-2 ring-red-500/35';
                    else borderStyle = 'border-stone-200 opacity-70 dark:border-stone-800';
                  }

                  return (
                    <motion.button
                      key={evt.id}
                      type="button"
                      whileHover={!isAnswered ? { y: -4 } : undefined}
                      whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                      onClick={() => handleShowdownPick(evt.id)}
                      className={`group overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition dark:bg-stone-900 ${borderStyle}`}
                    >
                      <HistoricalMedia
                        wikiTitle={media?.wikiTitle}
                        fallbackMotif={evt.illustrationMotif}
                        eraColor={era?.color ?? '#8B6F47'}
                        aspectClass="h-44 sm:h-52"
                        scrim
                        hoverZoom={!isAnswered}
                      >
                        <div className="absolute inset-0 flex flex-col justify-between p-4">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="rounded-md px-2.5 py-0.5 font-mono text-[11px] font-bold text-white shadow"
                              style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                            >
                              {isAnswered ? `Era ${era?.order}: ${era?.shortName}` : 'Option'}
                            </span>
                            {isAnswered && (
                              <span
                                className={`rounded-full px-3 py-1 font-mono text-xs font-bold shadow ${
                                  isWinner
                                    ? 'bg-emerald-500 text-stone-950'
                                    : 'bg-stone-950/85 text-stone-100'
                                }`}
                              >
                                {evt.dateLabel}
                              </span>
                            )}
                          </div>
                          <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-white drop-shadow">
                            {evt.title}
                          </h3>
                        </div>
                      </HistoricalMedia>
                      <div className="p-4">
                        <p className="line-clamp-2 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                          {evt.summary}
                        </p>
                      </div>
                    </motion.button>
                  );
                })
              : [showdownData.left, showdownData.right].map((ch) => {
                  const era = ERA_MAP.get(ch.eraIds[0]);
                  const isAnswered = pickedId !== null;
                  const isWinner = ch.id === showdownData.earlierId;
                  const isPicked = ch.id === pickedId;

                  let borderStyle =
                    'border-stone-200 hover:border-amber-600 dark:border-stone-800 dark:hover:border-amber-500';
                  if (isAnswered) {
                    if (isWinner) borderStyle = 'border-emerald-500 ring-2 ring-emerald-500/35';
                    else if (isPicked) borderStyle = 'border-red-500 ring-2 ring-red-500/35';
                    else borderStyle = 'border-stone-200 opacity-70 dark:border-stone-800';
                  }

                  return (
                    <motion.button
                      key={ch.id}
                      type="button"
                      whileHover={!isAnswered ? { y: -4 } : undefined}
                      whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                      onClick={() => handleShowdownPick(ch.id)}
                      className={`flex flex-col justify-between rounded-2xl border bg-white/95 p-6 text-left shadow-sm transition dark:bg-stone-900 ${borderStyle}`}
                    >
                      <div className="flex items-start gap-4">
                        <CharacterPortrait
                          characterId={ch.id}
                          name={ch.name}
                          order={ch.firstAppearanceOrder}
                          eraColor={era?.color ?? '#8B6F47'}
                          size="lg"
                        />
                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif text-3xl font-bold text-stone-900 dark:text-parchment-50">
                            {ch.name}
                          </h3>
                          <p className="text-xs font-semibold text-amber-800 dark:text-amber-400">
                            {ch.role}
                          </p>
                          {isAnswered && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              <span
                                className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                                  isWinner
                                    ? 'bg-emerald-500 text-stone-950'
                                    : 'bg-stone-200 text-stone-800 dark:bg-stone-800 dark:text-stone-200'
                                }`}
                              >
                                {formatYear(ch.activeStartYear)} – {formatYear(ch.activeEndYear)}
                              </span>
                              <span className="rounded-full bg-parchment-100 px-2 py-0.5 font-mono text-[11px] text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                                1st: {ch.firstAppearanceRef}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                        {ch.shortBio}
                      </p>
                    </motion.button>
                  );
                })}
          </div>

          <AnimatePresence>
            {pickedId !== null && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 ${
                  pickedId === showdownData.earlierId
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                    : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100'
                }`}
              >
                <div className="flex items-start gap-3 max-w-2xl">
                  {pickedId === showdownData.earlierId ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
                  )}
                  <div className="text-sm leading-relaxed">
                    <strong>
                      {pickedId === showdownData.earlierId
                        ? 'Correct! Streak +1.'
                        : 'Not quite — great chronological insight:'}
                    </strong>{' '}
                    {currentPair.insight}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {showdownData.kind === 'event' && (
                    <button
                      type="button"
                      onClick={() => openEvent(showdownData.earlierId)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-current/25 px-3 py-2 text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <BookOpen className="h-3.5 w-3.5" /> Inspect Earlier Event
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => nextShowdown()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-parchment-50 hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950"
                  >
                    <RotateCw className="h-3.5 w-3.5" /> Next Showdown
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      ) : (
        /* MODE 2: BUILD THE TIMELINE (4-CARD ORDERING PUZZLE) */
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-parchment-50">
                Order from EARLIEST (#1) → LATEST (#4)
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Drag cards or use the Up / Down arrows, then hit <strong>Check Order</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleNewPuzzle}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
            >
              <RotateCw className="h-3.5 w-3.5" /> New 4 Cards
            </button>
          </div>

          <Reorder.Group
            axis="y"
            values={puzzleItems}
            onReorder={(next) => {
              if (!puzzleChecked) setPuzzleItems(next);
            }}
            className="space-y-2.5"
          >
            {puzzleItems.map((evt, idx) => {
              const era = ERA_MAP.get(evt.eraId);
              const media = EVENT_MEDIA[evt.id];
              const isSlotRight = slotStatuses[idx];
              const truePosition =
                correctOrder.findIndex((c) => c.id === evt.id) + 1;

              return (
                <Reorder.Item
                  key={evt.id}
                  value={evt}
                  dragListener={!puzzleChecked}
                  className={`flex items-center gap-3 rounded-2xl border bg-white/95 p-3 shadow-sm dark:bg-stone-900/90 ${
                    puzzleChecked
                      ? isSlotRight
                        ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/25'
                        : 'border-red-400 bg-red-50/40 dark:bg-red-950/25'
                      : 'cursor-grab border-stone-200 active:cursor-grabbing dark:border-stone-800'
                  }`}
                >
                  {/* Slot # + drag handle */}
                  <div className="flex flex-col items-center gap-1 pl-1">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-stone-900 font-mono text-xs font-bold text-amber-300 dark:bg-amber-600 dark:text-stone-950">
                      {idx + 1}
                    </span>
                    {!puzzleChecked && <GripVertical className="h-4 w-4 text-stone-400" />}
                  </div>

                  {/* Mini visual thumbnail */}
                  <div className="hidden sm:block w-24 shrink-0">
                    <HistoricalMedia
                      wikiTitle={media?.wikiTitle}
                      fallbackMotif={evt.illustrationMotif}
                      eraColor={era?.color ?? '#8B6F47'}
                      aspectClass="h-16"
                      className="rounded-lg"
                    />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-parchment-50">
                        {evt.title}
                      </h3>
                      {puzzleChecked && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                            isSlotRight
                              ? 'bg-emerald-500 text-stone-950'
                              : 'bg-red-500 text-white'
                          }`}
                        >
                          {evt.dateLabel} · True Slot #{truePosition}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-stone-600 dark:text-stone-400">
                      {evt.summary}
                    </p>
                  </div>

                  {/* Up / Down accessible controls or inspect button */}
                  {!puzzleChecked ? (
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveItem(idx, -1)}
                        aria-label="Move earlier"
                        className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100 disabled:opacity-30 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === puzzleItems.length - 1}
                        onClick={() => moveItem(idx, 1)}
                        aria-label="Move later"
                        className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100 disabled:opacity-30 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openEvent(evt.id)}
                      className="shrink-0 rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                    >
                      Open
                    </button>
                  )}
                </Reorder.Item>
              );
            })}
          </Reorder.Group>

          {/* Action / Score Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-parchment-100/80 p-4 dark:border-stone-800 dark:bg-stone-900/80">
            {!puzzleChecked ? (
              <>
                <span className="text-xs text-stone-600 dark:text-stone-400">
                  Top card = Earliest in history · Bottom card = Latest in history
                </span>
                <button
                  type="button"
                  onClick={handleCheckPuzzle}
                  className="rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-parchment-50 shadow-sm hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950"
                >
                  Check Timeline Order
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2.5">
                  <span className="font-serif text-2xl font-bold text-stone-900 dark:text-parchment-50">
                    {puzzleCorrectCount}/4 Correct
                  </span>
                  <span className="text-xs text-stone-600 dark:text-stone-400">
                    {puzzleCorrectCount === 4
                      ? 'Flawless historian! Every slot nailed.'
                      : 'Check the true slot badges above to lock in the sequence.'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyScore}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  >
                    {copiedShare ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied Score!
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" /> Share Score
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNewPuzzle}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-parchment-50 hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950"
                  >
                    <RotateCw className="h-3.5 w-3.5" /> Play Again
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
