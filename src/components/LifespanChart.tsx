import React, { useMemo, useState } from 'react';
import { Sparkles, BarChart3 } from 'lucide-react';
import {
  CHARACTER_MAP,
  ERA_MAP,
  formatYear,
  getContemporaries,
  type Character,
} from '../data';

interface LifespanChartProps {
  activeChar: Character;
  onSelectCharacter: (id: string) => void;
}

const MACRO_PRESETS: { id: string; label: string; characterIds: string[] }[] = [
  {
    id: 'patriarchs',
    label: 'Noah → Abraham → Joseph & Job',
    characterIds: [
      'char-noah',
      'char-abraham',
      'char-sarah',
      'char-job',
      'char-isaac',
      'char-rebekah',
      'char-jacob',
      'char-joseph',
    ],
  },
  {
    id: 'monarchy',
    label: 'Ruth → Samuel → David → Solomon',
    characterIds: ['char-ruth', 'char-samuel', 'char-saul', 'char-david', 'char-solomon'],
  },
  {
    id: 'exile',
    label: 'Jeremiah → Daniel → Cyrus → Esther',
    characterIds: [
      'char-josiah',
      'char-jeremiah',
      'char-ezekiel',
      'char-daniel',
      'char-cyrus',
      'char-esther',
      'char-ezra',
      'char-nehemiah',
    ],
  },
  {
    id: 'nt',
    label: 'Jesus → Peter → Paul → John',
    characterIds: [
      'char-mary',
      'char-john-baptist',
      'char-jesus',
      'char-james-brother',
      'char-peter',
      'char-paul',
      'char-john-apostle',
    ],
  },
];

export const LifespanChart: React.FC<LifespanChartProps> = ({
  activeChar,
  onSelectCharacter,
}) => {
  const [mode, setMode] = useState<'contemporaries' | 'macro'>('contemporaries');
  const [macroId, setMacroId] = useState<string>('patriarchs');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const rows = useMemo(() => {
    if (mode === 'contemporaries') {
      const others = getContemporaries(activeChar);
      return [activeChar, ...others].sort(
        (a, b) => a.activeStartYear - b.activeStartYear,
      );
    }
    const preset = MACRO_PRESETS.find((p) => p.id === macroId) ?? MACRO_PRESETS[0];
    return preset.characterIds
      .map((id) => CHARACTER_MAP.get(id))
      .filter((c): c is Character => Boolean(c));
  }, [mode, activeChar, macroId]);

  const { minYear, span } = useMemo(() => {
    const starts = rows.map((r) => r.activeStartYear);
    const ends = rows.map((r) => r.activeEndYear);
    const rawMin = Math.min(...starts);
    const rawMax = Math.max(...ends);
    const pad = Math.max(15, Math.round((rawMax - rawMin) * 0.06));
    const min = rawMin - pad;
    const max = rawMax + pad;
    return { minYear: min, span: Math.max(1, max - min) };
  }, [rows]);

  const toPct = (year: number) => ((year - minYear) / span) * 100;

  const activeStartPct = toPct(activeChar.activeStartYear);
  const activeWidthPct = Math.max(
    2,
    toPct(activeChar.activeEndYear) - activeStartPct,
  );
  const showActiveHighlightBand = rows.some((r) => r.id === activeChar.id);

  const ticks = useMemo(() => {
    const count = 4;
    return Array.from({ length: count + 1 }, (_, i) =>
      Math.round(minYear + (span * i) / count),
    );
  }, [minYear, span]);

  const hoveredChar = hoveredId ? CHARACTER_MAP.get(hoveredId) ?? null : null;
  const hoverOverlapYears = useMemo(() => {
    if (!hoveredChar || hoveredChar.id === activeChar.id) return null;
    const oStart = Math.max(activeChar.activeStartYear, hoveredChar.activeStartYear);
    const oEnd = Math.min(activeChar.activeEndYear, hoveredChar.activeEndYear);
    if (oStart > oEnd) return 0;
    return Math.max(1, oEnd - oStart);
  }, [hoveredChar, activeChar]);

  return (
    <div className="rounded-xl border border-amber-300/60 bg-amber-50/40 p-4 space-y-3.5 dark:border-amber-900/50 dark:bg-amber-950/15">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
          <BarChart3 className="h-4 w-4" />
          Interactive Lifespan Overlap Chart
        </div>

        <div className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5 dark:border-stone-700 dark:bg-stone-950">
          <button
            type="button"
            onClick={() => setMode('contemporaries')}
            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
              mode === 'contemporaries'
                ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            {activeChar.name}’s Overlaps
          </button>
          <button
            type="button"
            onClick={() => setMode('macro')}
            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
              mode === 'macro'
                ? 'bg-stone-900 text-parchment-50 dark:bg-amber-600 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Patriarchs & Kings View
          </button>
        </div>
      </div>

      {/* Macro Presets Selector */}
      {mode === 'macro' && (
        <div className="flex flex-wrap gap-1.5">
          {MACRO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setMacroId(preset.id)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                macroId === preset.id
                  ? 'border-amber-700 bg-amber-900 text-amber-50 dark:border-amber-400 dark:bg-amber-500 dark:text-stone-950'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      {/* Live Hover Overlap Readout */}
      <div className="flex min-h-[24px] items-center justify-between text-[11px] text-stone-600 dark:text-stone-400">
        {hoveredChar ? (
          <span className="inline-flex items-center gap-1.5 font-medium text-amber-900 dark:text-amber-300">
            <Sparkles className="h-3 w-3" />
            <strong>{hoveredChar.name}</strong> ({formatYear(hoveredChar.activeStartYear)} –{' '}
            {formatYear(hoveredChar.activeEndYear)})
            {hoverOverlapYears !== null && hoverOverlapYears > 0 && (
              <span className="rounded bg-amber-200/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-950 dark:bg-amber-900/70 dark:text-amber-200">
                ~{hoverOverlapYears} yrs overlap with {activeChar.name}
              </span>
            )}
          </span>
        ) : (
          <span>Hover any bar to inspect overlap years · Click to jump to that character</span>
        )}
      </div>

      {/* Gantt Chart Grid (horizontally scrollable on narrow phones) */}
      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white/90 p-3 dark:border-stone-800 dark:bg-stone-950/75">
        <div className="mb-1.5 flex items-center justify-between text-[10px] text-stone-400 sm:hidden">
          <span>Lifespan Timeline</span>
          <span>Swipe to pan →</span>
        </div>
        <div className="min-w-[460px]">
        {/* Shared BC/AD Ruler */}
        <div className="mb-2 flex items-center justify-between pl-28 pr-1 font-mono text-[10px] text-stone-400">
          {ticks.map((yr, i) => (
            <span key={i}>{formatYear(yr)}</span>
          ))}
        </div>

        <div className="relative space-y-1.5">
          {/* Vertical shaded band showing activeChar's lifespan window */}
          {showActiveHighlightBand && (
            <div
              className="pointer-events-none absolute bottom-0 top-0 ml-28 rounded bg-amber-500/12 border-x border-amber-500/30"
              style={{
                left: `calc(${activeStartPct}% * (100% - 7rem) / 100%)`,
                width: `calc(${activeWidthPct}% * (100% - 7rem) / 100%)`,
              }}
            />
          )}

          {rows.map((ch) => {
            const left = toPct(ch.activeStartYear);
            const width = Math.max(2.5, toPct(ch.activeEndYear) - left);
            const isActive = ch.id === activeChar.id;
            const era = ERA_MAP.get(ch.eraIds[0]);
            const barColor = isActive ? '#D97706' : era?.color ?? '#8B6F47';

            return (
              <button
                key={ch.id}
                type="button"
                onMouseEnter={() => setHoveredId(ch.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectCharacter(ch.id)}
                className={`group flex w-full items-center gap-2 rounded-lg py-1 pr-1 text-left transition hover:bg-parchment-100/80 dark:hover:bg-stone-900 ${
                  isActive ? 'bg-amber-50/80 dark:bg-amber-950/30' : ''
                }`}
              >
                <div className="w-26 shrink-0 truncate pl-1.5 text-xs font-semibold text-stone-800 group-hover:text-amber-800 dark:text-stone-200 dark:group-hover:text-amber-400">
                  <span className="mr-1 font-mono text-[9px] text-stone-400">
                    #{ch.firstAppearanceOrder}
                  </span>
                  {ch.name}
                </div>

                <div className="relative h-5 flex-1 rounded bg-stone-100/90 dark:bg-stone-900">
                  <div
                    className={`absolute top-0.5 bottom-0.5 rounded-full transition-all ${
                      isActive ? 'ring-2 ring-amber-400/80 shadow-sm' : 'opacity-85 group-hover:opacity-100'
                    }`}
                    style={{
                      left: `${left}%`,
                      width: `${width}%`,
                      backgroundColor: barColor,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
        </div>
      </div>
    </div>
  );
};
