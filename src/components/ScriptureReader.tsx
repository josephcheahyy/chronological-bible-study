import React, { useEffect, useState } from 'react';
import { BookOpen, RefreshCw, WifiOff, CheckCircle2 } from 'lucide-react';
import { fetchScripturePassage, type ScripturePassage } from '../services/scriptureApi';

interface ScriptureReaderProps {
  refs: string[];
  fallbackExcerpt: string;
}

export const ScriptureReader: React.FC<ScriptureReaderProps> = ({ refs, fallbackExcerpt }) => {
  const [selectedRef, setSelectedRef] = useState(refs[0] ?? '');
  const [passage, setPassage] = useState<ScripturePassage | null>(null);
  const [loading, setLoading] = useState(false);
  const [retryCounter, setRetryCounter] = useState(0);

  useEffect(() => {
    setSelectedRef(refs[0] ?? '');
  }, [refs]);

  useEffect(() => {
    if (!selectedRef) return;
    let cancelled = false;
    setLoading(true);
    fetchScripturePassage(selectedRef, fallbackExcerpt).then((res) => {
      if (!cancelled) {
        setPassage(res);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [selectedRef, fallbackExcerpt, retryCounter]);

  if (refs.length === 0) return null;

  return (
    <div className="rounded-xl border border-stone-200 bg-parchment-50 dark:border-stone-800 dark:bg-stone-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-4 py-2.5 dark:border-stone-800">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
          <BookOpen className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
          <span>Live Scripture Reader (WEB)</span>
        </div>
        {passage && !loading && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
              passage.isOfflineFallback
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
            }`}
          >
            {passage.isOfflineFallback ? (
              <>
                <WifiOff className="h-3 w-3" /> Offline Excerpt
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3" /> World English Bible
              </>
            )}
          </span>
        )}
      </div>

      {/* Reference selector tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-stone-200/70 bg-parchment-100/60 px-3 py-2 dark:border-stone-800/80 dark:bg-stone-900/50">
        {refs.map((ref) => {
          const active = ref === selectedRef;
          return (
            <button
              key={ref}
              type="button"
              onClick={() => setSelectedRef(ref)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                active
                  ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-600 dark:text-stone-950'
                  : 'bg-white/80 text-stone-700 hover:bg-stone-200/70 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
              }`}
            >
              {ref}
            </button>
          );
        })}
      </div>

      {/* Passage content */}
      <div className="max-h-72 overflow-y-auto px-4 py-3.5">
        {loading ? (
          <div className="space-y-2.5 animate-pulse">
            <div className="h-3 w-1/3 rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-3 w-full rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-3 w-11/12 rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-3 w-4/5 rounded bg-stone-200 dark:bg-stone-800" />
          </div>
        ) : passage ? (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100">
                {passage.reference}
              </span>
              {passage.isOfflineFallback && (
                <button
                  type="button"
                  onClick={() => setRetryCounter((c) => c + 1)}
                  className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs text-amber-800 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/30"
                >
                  <RefreshCw className="h-3 w-3" /> Retry live API
                </button>
              )}
            </div>

            {passage.verses.length > 0 ? (
              <div className="space-y-1.5 font-serif text-[16px] leading-relaxed text-stone-800 dark:text-stone-200">
                {passage.verses.map((v) => (
                  <p key={`${v.chapter}-${v.verse}`}>
                    <sup className="mr-1.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-400">
                      {v.verse}
                    </sup>
                    {v.text.trim()}
                  </p>
                ))}
              </div>
            ) : (
              <p className="font-serif text-[16px] italic leading-relaxed text-stone-700 dark:text-stone-300">
                {passage.text}
              </p>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};
