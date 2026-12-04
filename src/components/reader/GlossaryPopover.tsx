import React from 'react';
import { BookmarkCheck, BookmarkPlus, Languages, Lightbulb, X } from 'lucide-react';
import type { GlossaryEntry } from '../../data';
import type { CompanionLanguage } from '../../services/storage';

interface GlossaryPopoverProps {
  term: GlossaryEntry;
  companionLang: CompanionLanguage;
  isSaved: boolean;
  onToggleSave: () => void;
  onClose: () => void;
}

export const GlossaryPopover: React.FC<GlossaryPopoverProps> = ({
  term,
  companionLang,
  isSaved,
  onToggleSave,
  onClose,
}) => {
  return (
    <div className="m-3 rounded-xl border border-amber-400/80 bg-amber-50/95 p-4 shadow-md dark:border-amber-700 dark:bg-stone-900">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-serif text-xl font-bold text-stone-900 dark:text-amber-200">
            {term.term}
          </span>
          {companionLang === 'zh' && term.zhTerm && (
            <span className="rounded-md bg-stone-900 px-2 py-0.5 text-xs font-bold text-amber-300 dark:bg-amber-500 dark:text-stone-950">
              {term.zhTerm}
            </span>
          )}
          <span className="rounded-full bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-950 dark:bg-amber-900/60 dark:text-amber-200">
            {term.category}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-pressed={isSaved}
            onClick={onToggleSave}
            className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              isSaved
                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                : 'bg-stone-900 text-parchment-50 hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5" /> Saved ✓
              </>
            ) : (
              <>
                <BookmarkPlus className="h-3.5 w-3.5" /> Save to Word Bank
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close word explanation"
            className="rounded p-1.5 text-stone-500 hover:bg-amber-200/60 dark:hover:bg-stone-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* English + 简体中文 Meanings Side-by-Side */}
      <div className={`mt-2.5 grid gap-2 ${companionLang === 'zh' ? 'sm:grid-cols-2' : ''}`}>
        <div className="rounded-lg bg-white/85 p-2.5 dark:bg-stone-950/70">
          <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
            Simple English Meaning
          </div>
          <p className="mt-0.5 text-sm font-medium text-stone-900 dark:text-stone-100">
            {term.simpleMeaning}
          </p>
        </div>

        {companionLang === 'zh' && term.zhMeaning && (
          <div className="rounded-lg border border-amber-300/70 bg-amber-100/50 p-2.5 dark:border-amber-800/60 dark:bg-amber-950/35">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              简体中文解释 · {term.zhTerm}
            </div>
            <p className="mt-0.5 text-sm font-medium text-stone-900 dark:text-amber-100">
              {term.zhMeaning}
            </p>
          </div>
        )}
      </div>

      <div className="mt-2 grid gap-2 text-xs text-stone-700 sm:grid-cols-2 dark:text-stone-300">
        <div className="rounded-lg bg-white/80 p-2.5 dark:bg-stone-950/70">
          <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
            Ancient Context
          </div>
          <p className="mt-0.5 leading-relaxed">{term.ancientContext}</p>
        </div>
        <div className="rounded-lg bg-white/80 p-2.5 dark:bg-stone-950/70">
          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <Lightbulb className="h-3 w-3" /> Everyday Analogy
          </div>
          <p className="mt-0.5 leading-relaxed">{term.everydayExample}</p>
        </div>
      </div>

      {term.originalWord && (
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-white/70 px-2.5 py-1 font-mono text-[11px] text-stone-700 dark:bg-stone-950/70 dark:text-amber-300">
          <Languages className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
          {term.originalWord}
        </div>
      )}
    </div>
  );
};
