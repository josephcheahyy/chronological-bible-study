import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  RefreshCw,
  WifiOff,
  CheckCircle2,
  Columns2,
  Sparkles,
  Volume2,
  Square,
  X,
  Languages,
  Lightbulb,
  BookmarkPlus,
  BookmarkCheck,
  Globe,
} from 'lucide-react';
import {
  extractGlossaryMatches,
  tokenizeWithGlossary,
  type GlossaryEntry,
} from '../data';
import { useStudy } from '../context/StudyContext';
import type { CompanionLanguage } from '../services/storage';
import {
  COMPANION_LANG_META,
  TRANSLATION_META,
  fetchCompanionPassage,
  fetchScripturePassage,
  fetchSideBySidePassages,
  type ScripturePassage,
  type ScriptureVerse,
  type TranslationCode,
} from '../services/scriptureApi';

interface ScriptureReaderProps {
  refs: string[];
  fallbackExcerpt: string;
  /** Expanded mode gives a taller reading pane for /study */
  expanded?: boolean;
  defaultTranslation?: TranslationCode;
  defaultSideBySide?: boolean;
  onPassageLoaded?: (text: string, ref: string) => void;
}

const TRANSLATIONS: TranslationCode[] = ['bbe', 'web', 'kjv'];
const SPEECH_SPEEDS = [0.75, 0.9, 1.0] as const;
const FONT_SCALES = [
  { label: 'Compact', cls: 'text-[14.5px] leading-relaxed', companionCls: 'text-[13.5px] leading-relaxed' },
  { label: 'Standard', cls: 'text-[16.5px] leading-relaxed', companionCls: 'text-[15px] leading-relaxed' },
  { label: 'Large', cls: 'text-[19px] leading-loose', companionCls: 'text-[17px] leading-relaxed' },
] as const;

export const ScriptureReader: React.FC<ScriptureReaderProps> = ({
  refs,
  fallbackExcerpt,
  expanded = false,
  defaultTranslation = 'web',
  defaultSideBySide = false,
  onPassageLoaded,
}) => {
  const {
    state,
    setCompanionLanguage,
    toggleWordBankTerm,
    isWordSaved,
  } = useStudy();
  const companionLang = state.companionLanguage;

  const [selectedRef, setSelectedRef] = useState(refs[0] ?? '');
  const [translation, setTranslation] = useState<TranslationCode>(defaultTranslation);
  const [sideBySide, setSideBySide] = useState<boolean>(defaultSideBySide);
  const [wordHelperOn, setWordHelperOn] = useState<boolean>(true);
  const [fontScaleIdx, setFontScaleIdx] = useState<number>(1);
  const [activeTerm, setActiveTerm] = useState<GlossaryEntry | null>(null);

  const [passage, setPassage] = useState<ScripturePassage | null>(null);
  const [pairPassages, setPairPassages] = useState<{
    web: ScripturePassage;
    bbe: ScripturePassage;
  } | null>(null);
  const [companionPassage, setCompanionPassage] = useState<ScripturePassage | null>(null);
  const [loading, setLoading] = useState(false);
  const [retryCounter, setRetryCounter] = useState(0);

  // Audio reader state (Web Speech API)
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState<(typeof SPEECH_SPEEDS)[number]>(0.9);

  useEffect(() => {
    setSelectedRef(refs[0] ?? '');
    setActiveTerm(null);
  }, [refs.join('|')]);

  const stopSpeech = () => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedRef) return;
    let cancelled = false;
    stopSpeech();
    setLoading(true);
    setActiveTerm(null);

    const isBilingualActive = companionLang !== 'off';

    if (isBilingualActive) {
      Promise.all([
        fetchScripturePassage(selectedRef, fallbackExcerpt, translation),
        fetchCompanionPassage(selectedRef, companionLang),
      ]).then(([enRes, compRes]) => {
        if (cancelled) return;
        setPassage(enRes);
        setPairPassages(null);
        setCompanionPassage(compRes);
        setLoading(false);
        onPassageLoaded?.(enRes.text, enRes.reference);
      });
    } else if (sideBySide) {
      fetchSideBySidePassages(selectedRef, fallbackExcerpt).then((res) => {
        if (cancelled) return;
        setPairPassages(res);
        setPassage(res.web);
        setCompanionPassage(null);
        setLoading(false);
        onPassageLoaded?.(res.web.text || res.bbe.text, res.web.reference);
      });
    } else {
      fetchScripturePassage(selectedRef, fallbackExcerpt, translation).then((res) => {
        if (cancelled) return;
        setPassage(res);
        setPairPassages(null);
        setCompanionPassage(null);
        setLoading(false);
        onPassageLoaded?.(res.text, res.reference);
      });
    }

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRef, fallbackExcerpt, translation, sideBySide, companionLang, retryCounter]);

  const combinedTextForGlossary = useMemo(() => {
    if (sideBySide && pairPassages) {
      return `${pairPassages.web.text} ${pairPassages.bbe.text}`;
    }
    return passage?.text ?? '';
  }, [sideBySide, pairPassages, passage]);

  const detectedGlossaryTerms = useMemo(
    () => (wordHelperOn ? extractGlossaryMatches(combinedTextForGlossary) : []),
    [combinedTextForGlossary, wordHelperOn],
  );

  const handleToggleSpeech = () => {
    if (!speechSupported) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const textToRead =
      sideBySide && pairPassages
        ? pairPassages.bbe.text || pairPassages.web.text
        : passage?.text ?? '';
    if (!textToRead.trim()) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead.replace(/\s+/g, ' ').trim());
    utterance.lang = 'en-US';
    utterance.rate = speechRate;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const fontScale = FONT_SCALES[fontScaleIdx] ?? FONT_SCALES[1];

  /**
   * Selectable inline dotted-underline glossary triggers (<span role="button"> preserves selection).
   */
  const renderHighlightedText = (text: string) => {
    if (!wordHelperOn) return text;
    const segments = tokenizeWithGlossary(text);
    return segments.map((seg, idx) => {
      if (!seg.entry) {
        return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
      }
      const entry = seg.entry;
      const isSelected = activeTerm?.id === entry.id;
      return (
        <span
          key={`${entry.id}-${idx}`}
          role="button"
          tabIndex={0}
          onClick={(e) => {
            const sel = window.getSelection?.()?.toString();
            if (sel && sel.length > 0) return;
            e.stopPropagation();
            setActiveTerm((curr) => (curr?.id === entry.id ? null : entry));
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setActiveTerm((curr) => (curr?.id === entry.id ? null : entry));
            }
          }}
          title={`${entry.term}: ${entry.simpleMeaning}`}
          className={`cursor-pointer rounded-sm border-b-2 border-dotted px-0.5 transition-colors ${
            isSelected
              ? 'border-amber-600 bg-amber-200/80 text-stone-950 dark:border-amber-400 dark:bg-amber-500/30 dark:text-amber-100'
              : 'border-amber-600/70 hover:bg-amber-100/70 dark:border-amber-400/70 dark:hover:bg-amber-900/40'
          }`}
        >
          {seg.text}
        </span>
      );
    });
  };

  const renderVerseList = (verses: ScriptureVerse[], fallbackText: string) => {
    if (verses.length === 0) {
      return (
        <p className={`font-serif italic text-stone-700 dark:text-stone-300 ${fontScale.cls}`}>
          {renderHighlightedText(fallbackText)}
        </p>
      );
    }
    return (
      <div className={`space-y-2.5 font-serif text-stone-800 dark:text-stone-200 ${fontScale.cls}`}>
        {verses.map((v) => (
          <p key={`${v.chapter}-${v.verse}`}>
            <sup className="mr-1.5 select-none font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-400">
              {v.verse}
            </sup>
            {renderHighlightedText(v.text.trim())}
          </p>
        ))}
      </div>
    );
  };

  /**
   * Responsive dual-column verse renderer:
   * - Tablet / PC (md:grid-cols-2): clean side-by-side aligned columns
   * - Phone (< md): verse-by-verse interleaved stacked pairs so text never crushes
   */
  const renderDualAlignedVerses = (
    leftVerses: ScriptureVerse[],
    rightVerses: ScriptureVerse[],
    leftLabel: string,
    rightLabel: string,
    rightFallbackText: string,
    highlightRight: boolean,
  ) => {
    if (leftVerses.length === 0 || rightVerses.length === 0) {
      return (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-white/75 p-3 dark:bg-stone-900/60">
            <div className="mb-1 text-[10px] font-bold uppercase text-stone-500">{leftLabel}</div>
            {renderVerseList(leftVerses, passage?.text ?? fallbackExcerpt)}
          </div>
          <div className="rounded-xl bg-amber-50/70 p-3 dark:bg-amber-950/25">
            <div className="mb-1 text-[10px] font-bold uppercase text-amber-800 dark:text-amber-400">
              {rightLabel}
            </div>
            <p className={`font-sans text-stone-800 dark:text-amber-100/95 ${fontScale.companionCls}`}>
              {rightVerses.length > 0
                ? rightVerses.map((v) => `${v.verse} ${v.text}`).join(' ')
                : rightFallbackText}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-2.5">
        <div className="hidden md:grid md:grid-cols-2 gap-3 px-2 text-[10px] font-bold uppercase tracking-wider text-stone-500">
          <div>{leftLabel}</div>
          <div className="text-amber-800 dark:text-amber-400">{rightLabel}</div>
        </div>

        {leftVerses.map((leftV, idx) => {
          const rightV =
            rightVerses.find((v) => v.verse === leftV.verse) ?? rightVerses[idx];

          return (
            <div
              key={`${leftV.chapter}-${leftV.verse}`}
              className="grid grid-cols-1 gap-2 rounded-xl border border-stone-200/80 bg-white/80 p-3 md:grid-cols-2 md:gap-4 dark:border-stone-800 dark:bg-stone-900/55"
            >
              {/* Primary English verse */}
              <p className={`font-serif text-stone-900 dark:text-stone-100 ${fontScale.cls}`}>
                <sup className="mr-1.5 select-none font-mono text-[10px] font-semibold text-stone-500">
                  {leftV.verse}
                </sup>
                {renderHighlightedText(leftV.text.trim())}
              </p>

              {/* Companion verse (stacked cleanly below on phone, right column on tablet/PC) */}
              <p
                className={`rounded-lg bg-amber-50/60 px-2.5 py-2 font-sans text-stone-800 md:rounded-none md:border-l md:border-stone-200/80 md:bg-transparent md:py-0 md:pl-3.5 md:pr-0 dark:bg-amber-950/25 dark:text-amber-100/95 md:dark:border-stone-800 md:dark:bg-transparent ${fontScale.companionCls}`}
              >
                <span className="mr-1.5 inline-block rounded bg-amber-200/70 px-1 py-0.2 font-mono text-[9px] font-bold uppercase text-amber-950 md:hidden dark:bg-amber-900/60 dark:text-amber-200">
                  {companionLang === 'zh'
                    ? '中文'
                    : companionLang === 'ms'
                    ? 'BM'
                    : 'BBE'}
                </span>
                <sup className="mr-1.5 hidden select-none font-mono text-[10px] font-semibold text-amber-700 md:inline dark:text-amber-400">
                  {rightV?.verse ?? leftV.verse}
                </sup>
                {highlightRight
                  ? renderHighlightedText((rightV?.text ?? '').trim())
                  : (rightV?.text ?? '').trim()}
              </p>
            </div>
          );
        })}
      </div>
    );
  };

  if (refs.length === 0) return null;

  const activeIsSaved = activeTerm ? isWordSaved(activeTerm.id) : false;

  return (
    <div className="rounded-xl border border-stone-200 bg-parchment-50 dark:border-stone-800 dark:bg-stone-950/70">
      {/* Top Toolbar: Title + Status + Font Size A-/A+ */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-3.5 py-2.5 dark:border-stone-800">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
          <BookOpen className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
          <span>Scripture Reader</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Font size A- / A+ touch controls */}
          <div className="inline-flex items-center rounded-lg border border-stone-200 bg-white/90 p-0.5 dark:border-stone-700 dark:bg-stone-800">
            <button
              type="button"
              disabled={fontScaleIdx === 0}
              onClick={() => setFontScaleIdx((i) => Math.max(0, i - 1))}
              aria-label="Decrease scripture font size"
              className="rounded px-2 py-0.5 font-mono text-[11px] font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-35 dark:text-stone-200 dark:hover:bg-stone-700"
            >
              A-
            </button>
            <button
              type="button"
              disabled={fontScaleIdx === FONT_SCALES.length - 1}
              onClick={() => setFontScaleIdx((i) => Math.min(FONT_SCALES.length - 1, i + 1))}
              aria-label="Increase scripture font size"
              className="rounded px-2 py-0.5 font-mono text-[11px] font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-35 dark:text-stone-200 dark:hover:bg-stone-700"
            >
              A+
            </button>
          </div>

          {passage && !loading && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                passage.isOfflineFallback
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              }`}
            >
              {passage.isOfflineFallback ? (
                <>
                  <WifiOff className="h-3 w-3" /> Offline Excerpt
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3 w-3" />
                  {companionLang !== 'off'
                    ? `${translation.toUpperCase()} + ${COMPANION_LANG_META[companionLang].shortLabel}`
                    : sideBySide
                    ? 'WEB + BBE'
                    : TRANSLATION_META[translation].shortLabel}
                </>
              )}
            </span>
          )}
        </div>
      </div>

      {/* Controls Row 1: English Translation + Side-by-Side + Bilingual Companion Language */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 bg-parchment-100/75 px-3 py-2 dark:border-stone-800 dark:bg-stone-900/60">
        {/* English translation pills */}
        <div className="flex flex-wrap items-center gap-1">
          {TRANSLATIONS.map((code) => {
            const active = (!sideBySide || companionLang !== 'off') && translation === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setSideBySide(false);
                  setTranslation(code);
                }}
                className={`min-h-[32px] rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-500 dark:text-stone-950'
                    : 'bg-white/90 text-stone-700 hover:bg-stone-200/70 dark:border dark:border-stone-700 dark:bg-stone-800/95 dark:text-stone-100 dark:hover:bg-stone-700'
                }`}
                title={TRANSLATION_META[code].badge}
              >
                {TRANSLATION_META[code].shortLabel}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              if (companionLang !== 'off') setCompanionLanguage('off');
              setSideBySide((v) => !v);
            }}
            className={`inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
              sideBySide && companionLang === 'off'
                ? 'bg-indigo-700 text-white shadow-sm dark:bg-indigo-500 dark:text-stone-950'
                : 'bg-white/90 text-stone-700 hover:bg-stone-200/70 dark:border dark:border-stone-700 dark:bg-stone-800/95 dark:text-stone-100 dark:hover:bg-stone-700'
            }`}
            title="Compare Modern WEB and Simple English BBE"
          >
            <Columns2 className="h-3 w-3" /> WEB+BBE
          </button>
        </div>

        {/* Companion Language Selector (Off | 简体中文 | Bahasa Melayu) */}
        <div className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white/90 p-0.5 dark:border-stone-700 dark:bg-stone-800">
          <Globe className="ml-1.5 h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
          {(
            [
              { id: 'off', label: 'EN' },
              { id: 'zh', label: '中文' },
              { id: 'ms', label: 'BM' },
            ] as { id: CompanionLanguage; label: string }[]
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setCompanionLanguage(opt.id);
                if (opt.id !== 'off') setSideBySide(false);
              }}
              className={`min-h-[28px] rounded-md px-2 py-0.5 text-[11px] font-bold transition ${
                companionLang === opt.id
                  ? 'bg-stone-900 text-amber-300 dark:bg-amber-500 dark:text-stone-950'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white'
              }`}
              title={
                opt.id === 'off'
                  ? 'English only'
                  : opt.id === 'zh'
                  ? 'Dual-language: English + 简体中文'
                  : 'Dual-language: English + Bahasa Melayu'
              }
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Row 2: Word Helper & Slow Audio */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/70 bg-parchment-50/90 px-3 py-1.5 dark:border-stone-800 dark:bg-stone-950/50">
        <button
          type="button"
          onClick={() => {
            setWordHelperOn((v) => !v);
            setActiveTerm(null);
          }}
          className={`inline-flex min-h-[30px] items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
            wordHelperOn
              ? 'border-amber-500/70 bg-amber-100/90 text-amber-950 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-200'
              : 'border-stone-200 bg-white/70 text-stone-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-400'
          }`}
        >
          <Sparkles className="h-3 w-3" /> Word Helper {wordHelperOn ? 'ON' : 'OFF'}
        </button>

        {speechSupported && (
          <div className="inline-flex items-center rounded-lg border border-stone-200 bg-white/90 p-0.5 dark:border-stone-700 dark:bg-stone-800">
            <button
              type="button"
              onClick={handleToggleSpeech}
              className={`inline-flex min-h-[28px] items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition ${
                isSpeaking
                  ? 'bg-red-600 text-white'
                  : 'text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-700'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="h-2.5 w-2.5 fill-current" /> Stop
                </>
              ) : (
                <>
                  <Volume2 className="h-3 w-3" /> Listen Slowly
                </>
              )}
            </button>
            <select
              value={speechRate}
              onChange={(e) => {
                const nextRate = Number(e.target.value) as (typeof SPEECH_SPEEDS)[number];
                setSpeechRate(nextRate);
                if (isSpeaking) stopSpeech();
              }}
              aria-label="Audio reading speed"
              className="bg-transparent px-1 font-mono text-[10px] font-semibold text-stone-600 focus:outline-none dark:text-stone-300"
            >
              {SPEECH_SPEEDS.map((spd) => (
                <option key={spd} value={spd} className="bg-white dark:bg-stone-900">
                  {spd}x
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Reference selector tabs (when an event has multiple scriptureRefs) */}
      {refs.length > 1 && (
        <div className="flex flex-wrap gap-1.5 border-b border-stone-200/70 bg-parchment-50 px-3 py-2 dark:border-stone-800/80 dark:bg-stone-950/40">
          {refs.map((ref) => {
            const active = ref === selectedRef;
            return (
              <button
                key={ref}
                type="button"
                onClick={() => setSelectedRef(ref)}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-600 dark:text-stone-950'
                    : 'bg-white/80 text-stone-700 hover:bg-stone-200/70 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700'
                }`}
              >
                {ref}
              </button>
            );
          })}
        </div>
      )}

      {/* Subtle BBE->WEB fallback notice */}
      {passage?.fellBackFrom && !sideBySide && (
        <div className="border-b border-amber-200 bg-amber-50/80 px-4 py-1.5 text-[11px] text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          Simple English ({passage.fellBackFrom.toUpperCase()}) wasn’t available for this exact
          reference—showing Modern World English Bible (WEB) instead.
        </div>
      )}

      {/* Inline Bilingual Tap-to-Explain Word Popover Card + Save to Word Bank */}
      {activeTerm && (
        <div className="m-3 rounded-xl border border-amber-400/80 bg-amber-50/95 p-4 shadow-md dark:border-amber-700 dark:bg-stone-900">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-serif text-xl font-bold text-stone-900 dark:text-amber-200">
                {activeTerm.term}
              </span>
              {companionLang === 'zh' && activeTerm.zhTerm && (
                <span className="rounded-md bg-stone-900 px-2 py-0.5 text-xs font-bold text-amber-300 dark:bg-amber-500 dark:text-stone-950">
                  {activeTerm.zhTerm}
                </span>
              )}
              {companionLang === 'ms' && activeTerm.msTerm && (
                <span className="rounded-md bg-stone-900 px-2 py-0.5 text-xs font-bold text-amber-300 dark:bg-amber-500 dark:text-stone-950">
                  {activeTerm.msTerm}
                </span>
              )}
              <span className="rounded-full bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-950 dark:bg-amber-900/60 dark:text-amber-200">
                {activeTerm.category}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleWordBankTerm(activeTerm.id, selectedRef)}
                className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  activeIsSaved
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'bg-stone-900 text-parchment-50 hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950'
                }`}
              >
                {activeIsSaved ? (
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
                onClick={() => setActiveTerm(null)}
                aria-label="Close word explanation"
                className="rounded p-1.5 text-stone-500 hover:bg-amber-200/60 dark:hover:bg-stone-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* English + Bilingual Companion Meanings Side-by-Side */}
          <div className={`mt-2.5 grid gap-2 ${companionLang !== 'off' ? 'sm:grid-cols-2' : ''}`}>
            <div className="rounded-lg bg-white/85 p-2.5 dark:bg-stone-950/70">
              <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                Simple English Meaning
              </div>
              <p className="mt-0.5 text-sm font-medium text-stone-900 dark:text-stone-100">
                {activeTerm.simpleMeaning}
              </p>
            </div>

            {companionLang === 'zh' && activeTerm.zhMeaning && (
              <div className="rounded-lg border border-amber-300/70 bg-amber-100/50 p-2.5 dark:border-amber-800/60 dark:bg-amber-950/35">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  简体中文解释 · {activeTerm.zhTerm}
                </div>
                <p className="mt-0.5 text-sm font-medium text-stone-900 dark:text-amber-100">
                  {activeTerm.zhMeaning}
                </p>
              </div>
            )}

            {companionLang === 'ms' && activeTerm.msMeaning && (
              <div className="rounded-lg border border-amber-300/70 bg-amber-100/50 p-2.5 dark:border-amber-800/60 dark:bg-amber-950/35">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  Maksud Bahasa Melayu · {activeTerm.msTerm}
                </div>
                <p className="mt-0.5 text-sm font-medium text-stone-900 dark:text-amber-100">
                  {activeTerm.msMeaning}
                </p>
              </div>
            )}
          </div>

          <div className="mt-2 grid gap-2 text-xs text-stone-700 sm:grid-cols-2 dark:text-stone-300">
            <div className="rounded-lg bg-white/80 p-2.5 dark:bg-stone-950/70">
              <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                Ancient Context
              </div>
              <p className="mt-0.5 leading-relaxed">{activeTerm.ancientContext}</p>
            </div>
            <div className="rounded-lg bg-white/80 p-2.5 dark:bg-stone-950/70">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Lightbulb className="h-3 w-3" /> Everyday Analogy
              </div>
              <p className="mt-0.5 leading-relaxed">{activeTerm.everydayExample}</p>
            </div>
          </div>

          {activeTerm.originalWord && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-white/70 px-2.5 py-1 font-mono text-[11px] text-stone-700 dark:bg-stone-950/70 dark:text-amber-300">
              <Languages className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              {activeTerm.originalWord}
            </div>
          )}
        </div>
      )}

      {/* Passage Content Area */}
      <div
        className={`overflow-y-auto px-3.5 py-4 sm:px-4 ${
          expanded ? 'max-h-[580px]' : 'max-h-72'
        }`}
      >
        {loading ? (
          <div className="space-y-2.5 animate-pulse">
            <div className="h-3 w-1/3 rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-3 w-full rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-3 w-11/12 rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-3 w-4/5 rounded bg-stone-200 dark:bg-stone-800" />
          </div>
        ) : companionLang !== 'off' && passage && companionPassage ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                {passage.reference}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-800 dark:text-amber-400">
                {companionPassage.translationName}
              </span>
            </div>
            {renderDualAlignedVerses(
              passage.verses,
              companionPassage.verses,
              TRANSLATION_META[translation].name,
              companionPassage.translationName,
              companionPassage.text,
              false,
            )}
          </div>
        ) : sideBySide && pairPassages ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                {pairPassages.web.reference}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                Modern vs. Simple English
              </span>
            </div>
            {renderDualAlignedVerses(
              pairPassages.web.verses,
              pairPassages.bbe.verses,
              'Modern English (WEB)',
              'Simple English (BBE — Easy-Read)',
              pairPassages.bbe.text,
              true,
            )}
          </div>
        ) : passage ? (
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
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
            {renderVerseList(passage.verses, passage.text)}
          </div>
        ) : null}
      </div>

      {/* Key Words in This Passage Chip Strip with Saved Indicators */}
      {wordHelperOn && detectedGlossaryTerms.length > 0 && !loading && (
        <div className="border-t border-stone-200/80 bg-parchment-100/70 px-3.5 py-2.5 dark:border-stone-800 dark:bg-stone-900/60">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Key Words in This Passage ({detectedGlossaryTerms.length}) — Tap to Explain & Save
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {detectedGlossaryTerms.map((term) => {
              const isSelected = activeTerm?.id === term.id;
              const saved = isWordSaved(term.id);
              return (
                <button
                  key={term.id}
                  type="button"
                  onClick={() =>
                    setActiveTerm((curr) => (curr?.id === term.id ? null : term))
                  }
                  className={`inline-flex min-h-[30px] items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition ${
                    isSelected
                      ? 'border-amber-600 bg-amber-600 font-bold text-stone-950'
                      : saved
                      ? 'border-emerald-500/60 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-amber-600/30 bg-white/95 text-stone-800 hover:border-amber-600 dark:border-amber-700/50 dark:bg-stone-950 dark:text-amber-200'
                  }`}
                >
                  {saved && <BookmarkCheck className="h-3 w-3 shrink-0" />}
                  {term.term}
                  {companionLang === 'zh' && term.zhTerm && (
                    <span className="opacity-75">· {term.zhTerm.split('/')[0].trim()}</span>
                  )}
                  {companionLang === 'ms' && term.msTerm && (
                    <span className="opacity-75">· {term.msTerm.split('/')[0].trim()}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
