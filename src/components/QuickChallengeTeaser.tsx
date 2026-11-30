import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Sparkles, ArrowRight, CheckCircle2, XCircle, RotateCw } from 'lucide-react';
import { ERA_MAP, EVENT_MAP, EVENT_MEDIA } from '../data';
import { useStudy } from '../context/StudyContext';
import { HistoricalMedia } from './HistoricalMedia';

interface TeaserRound {
  leftId: string;
  rightId: string;
  insight: string;
}

const CURATED_TEASERS: TeaserRound[] = [
  {
    leftId: 'evt-job-testing',
    rightId: 'evt-sinai-covenant',
    insight:
      'Though Job sits #18 in standard Bibles, his patriarchal lifestyle dates centuries BEFORE Moses at Mount Sinai!',
  },
  {
    leftId: 'evt-daniel-babylon',
    rightId: 'evt-david-jerusalem',
    insight:
      'King David captured Jerusalem (~1000 BC) over 400 years before Daniel was deported to Babylon (605 BC).',
  },
  {
    leftId: 'evt-esther-persia',
    rightId: 'evt-nehemiah-wall',
    insight:
      'Esther saved the Jewish people in Susa (~474 BC) roughly 30 years BEFORE Nehemiah rebuilt Jerusalem’s walls (445 BC).',
  },
  {
    leftId: 'evt-jerusalem-council',
    rightId: 'evt-paul-ephesus-romans',
    insight:
      'James & Galatians were written around AD 48–49—nearly 8 years BEFORE Paul wrote Romans in AD 57!',
  },
  {
    leftId: 'evt-early-prophets',
    rightId: 'evt-fall-jerusalem',
    insight:
      'Jonah, Amos, and Isaiah preached during the Assyrian era (~785–700 BC)—more than a century before Babylon destroyed Jerusalem (586 BC).',
  },
];

export const QuickChallengeTeaser: React.FC = () => {
  const navigate = useNavigate();
  const { openEvent, recordShowdownResult, state } = useStudy();

  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);

  const round = CURATED_TEASERS[roundIdx % CURATED_TEASERS.length];
  const left = useMemo(() => EVENT_MAP.get(round.leftId)!, [round.leftId]);
  const right = useMemo(() => EVENT_MAP.get(round.rightId)!, [round.rightId]);

  const earlierId =
    left.chronologicalOrder < right.chronologicalOrder ? left.id : right.id;
  const isAnswered = pickedId !== null;
  const isCorrect = pickedId === earlierId;

  const handlePick = (id: string) => {
    if (isAnswered) return;
    setPickedId(id);
    const won = id === earlierId;
    const nextStreak = won ? streak + 1 : 0;
    setStreak(nextStreak);
    recordShowdownResult(won, nextStreak);
  };

  const handleNext = () => {
    setPickedId(null);
    setRoundIdx((i) => (i + 1) % CURATED_TEASERS.length);
  };

  const cards = [left, right];

  return (
    <section className="overflow-hidden rounded-2xl border border-amber-300/60 bg-gradient-to-br from-parchment-100 via-white to-amber-50/60 p-5 shadow-sm dark:border-amber-800/50 dark:from-stone-900 dark:via-stone-925 dark:to-amber-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-stone-950">
            <Sparkles className="h-3 w-3" /> 3-Second Chrono Showdown
          </span>
          <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
            Which happened FIRST in history?
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-lg bg-parchment-200/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-stone-700 dark:bg-stone-800 dark:text-amber-300">
            <Trophy className="h-3 w-3 text-amber-600 dark:text-amber-400" /> Best Streak:{' '}
            {state.challengeStats.showdownBestStreak}
          </span>
          <button
            type="button"
            onClick={() => navigate('/challenge')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline dark:text-amber-400"
          >
            Full Arena <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Two visual showdown cards */}
      <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
        {cards.map((evt) => {
          const era = ERA_MAP.get(evt.eraId);
          const media = EVENT_MEDIA[evt.id];
          const isWinner = evt.id === earlierId;
          const isPicked = evt.id === pickedId;

          let ringClass =
            'border-stone-200 hover:border-amber-600 dark:border-stone-800 dark:hover:border-amber-500';
          if (isAnswered) {
            if (isWinner) {
              ringClass = 'border-emerald-500 ring-2 ring-emerald-500/30';
            } else if (isPicked) {
              ringClass = 'border-red-500 ring-2 ring-red-500/30';
            } else {
              ringClass = 'border-stone-200 opacity-75 dark:border-stone-800';
            }
          }

          return (
            <motion.button
              key={evt.id}
              type="button"
              whileHover={!isAnswered ? { y: -2 } : undefined}
              whileTap={!isAnswered ? { scale: 0.99 } : undefined}
              onClick={() => handlePick(evt.id)}
              className={`group relative overflow-hidden rounded-xl border bg-stone-950 text-left transition ${ringClass}`}
            >
              <HistoricalMedia
                wikiTitle={media?.wikiTitle}
                creditLabel={media?.creditLabel}
                fallbackMotif={evt.illustrationMotif}
                eraColor={era?.color ?? '#8B6F47'}
                aspectClass="h-28 sm:h-32"
                scrim
                hoverZoom={!isAnswered}
              >
                <div className="absolute inset-0 flex flex-col justify-between p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white shadow"
                      style={{ backgroundColor: era?.color ?? '#8B6F47' }}
                    >
                      {isAnswered ? `Era ${era?.order}: ${era?.shortName}` : 'Tap to Choose'}
                    </span>
                    {isAnswered && (
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                          isWinner
                            ? 'bg-emerald-500 text-stone-950'
                            : 'bg-stone-900/90 text-stone-200'
                        }`}
                      >
                        {evt.dateLabel}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="font-serif text-lg sm:text-xl font-bold leading-snug text-white drop-shadow">
                      {evt.title}
                    </div>
                  </div>
                </div>
              </HistoricalMedia>
            </motion.button>
          );
        })}
      </div>

      {/* Animated Result Reveal */}
      <AnimatePresence mode="wait">
        {isAnswered && (
          <motion.div
            key={round.leftId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className={`mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
              isCorrect
                ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-amber-300 bg-amber-50/90 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
          >
            <div className="flex items-start gap-2 max-w-2xl">
              {isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              )}
              <div>
                <strong>{isCorrect ? 'Spot on!' : 'Classic timeline curveball!'}</strong>{' '}
                {round.insight}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openEvent(earlierId)}
                className="rounded-lg border border-current/25 px-2.5 py-1.5 font-semibold hover:bg-black/5 dark:hover:bg-white/10"
              >
                Inspect Event
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-3 py-1.5 font-semibold text-parchment-50 hover:bg-stone-800 dark:bg-amber-600 dark:text-stone-950"
              >
                <RotateCw className="h-3.5 w-3.5" /> Next Pair
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
