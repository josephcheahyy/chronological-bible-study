import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  RefreshCw,
  WifiOff,
  Volume2,
  Square,
  BookmarkCheck,
  Globe,
} from 'lucide-react';
import {
  extractGlossaryMatches,
  tokenizeWithGlossary,
  type GlossaryEntry,
} from '../data';
import { useStudy } from '../context/StudyContext';
import {
  TRANSLATION_META,
  fetchCompanionPassage,
  fetchScripturePassage,
  fetchSideBySidePassages,
  type ScripturePassage,
  type ScriptureVerse,
  type TranslationCode,
} from '../services/scriptureApi';
import {
  useSpeechReader,
  type SpeechQueueItem,
  type SpeechVoiceLang,
} from '../hooks/useSpeechReader';
import { ReaderSettingsPopover } from './reader/ReaderSettingsPopover';
import { GlossaryPopover } from './reader/GlossaryPopover';

interface ScriptureReaderProps {
  refs: string[];
  fallbackExcerpt: string;
  /** Expanded mode gives a taller reading pane for /study */
  expanded?: boolean;
  defaultTranslation?: TranslationCode;
  defaultSideBySide?: boolean;
  onPassageLoaded?: (text: string, ref: string) => void;
}

const FONT_SCALES = [
  {
    label: 'Compact',
    cls: 'text-[14.5px] leading-relaxed',
    companionCls: 'text-[13.5px] leading-relaxed',
  },
  {
    label: 'Standard',
    cls: 'text-[16.5px] leading-relaxed',
    companionCls: 'text-[15px] leading-relaxed',
  },
  {
    label: 'Large',
    cls: 'text-[19px] leading-loose',
    companionCls: 'text-[17px] leading-relaxed',
  },
] as const;

export const ScriptureReader: React.FC<ScriptureReaderProps> = ({
  refs,
  fallbackExcerpt,
  expanded = false,
  defaultSideBySide = false,
  onPassageLoaded,
}) => {
  const {
    state,
    setCompanionLanguage,
    setPreferredTranslation,
    setFontScaleIdx,
    setSpeechRate,
    setWordHelperOn,
    toggleWordBankTerm,
    isWordSaved,
  } = useStudy();

  const companionLang = state.companionLanguage;
  const translation = state.preferredTranslation;
  const fontScaleIdx = state.fontScaleIdx;
  const speechRate = state.speechRate;
  const wordHelperOn = state.wordHelperOn;

  const [selectedRef, setSelectedRef] = useState(refs[0] ?? '');
  const [sideBySide, setSideBySide] = useState<boolean>(defaultSideBySide);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [voiceLang, setVoiceLang] = useState<SpeechVoiceLang>('en-US');
  const [activeTerm, setActiveTerm] = useState<GlossaryEntry | null>(null);

  const [passage, setPassage] = useState<ScripturePassage | null>(null);
  const [pairPassages, setPairPassages] = useState<{
    web: ScripturePassage;
    bbe: ScripturePassage;
  } | null>(null);
  const [companionPassage, setCompanionPassage] = useState<ScripturePassage | null>(null);
  const [loading, setLoading] = useState(false);
  const [retryCounter, setRetryCounter] = useState(0);

  const settingsWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedRef(refs[0] ?? '');
    setActiveTerm(null);
  }, [refs.join('|')]);

  // Reset voice language to English if user disables Chinese companion mode
  useEffect(() => {
    if (companionLang === 'off' && voiceLang === 'zh-CN') {
      setVoiceLang('en-US');
    }
  }, [companionLang, voiceLang]);

  // Close Aa settings popover on click outside or Escape
  useEffect(() => {
    if (!settingsOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (settingsWrapRef.current && !settingsWrapRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [settingsOpen]);

  useEffect(() => {
    if (!selectedRef) return;
    let cancelled = false;
    setLoading(true);
    setActiveTerm(null);

    const isBilingualActive = companionLang === 'zh';

    if (isBilingualActive) {
      Promise.all([
        fetchScripturePassage(selectedRef, fallbackExcerpt, translation),
        fetchCompanionPassage(selectedRef, 'zh'),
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

  // Build verse-by-verse speech queue
  const speechItems = useMemo<SpeechQueueItem[]>(() => {
    const useChineseVoice = companionLang === 'zh' && voiceLang === 'zh-CN';
    const sourcePassage = useChineseVoice
      ? companionPassage
      : sideBySide && pairPassages
      ? pairPassages.bbe
      : passage;

    if (!sourcePassage) return [];
    if (sourcePassage.verses.length > 0) {
      return sourcePassage.verses.map((v) => ({
        verse: v.verse,
        text: v.text.trim(),
      }));
    }
    if (sourcePassage.text.trim()) {
      return [{ verse: 1, text: sourcePassage.text.trim() }];
    }
    return [];
  }, [companionLang, voiceLang, companionPassage, sideBySide, pairPassages, passage]);

  const effectiveVoiceLang: SpeechVoiceLang =
    companionLang === 'zh' && voiceLang === 'zh-CN' ? 'zh-CN' : 'en-US';

  const { speechSupported, isSpeaking, activeVerseNumber, toggleSpeak } = useSpeechReader({
    items: speechItems,
    rate: speechRate,
    lang: effectiveVoiceLang,
    resetKey: `${selectedRef}|${translation}|${sideBySide}|${companionLang}`,
  });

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

  const fontScale = FONT_SCALES[fontScaleIdx] ?? FONT_SCALES[1];

  /**
   * Selectable inline dotted-underline glossary triggers (<span role="button"> preserves text selection).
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
        {verses.map((v) => {
          const isSpoken = isSpeaking && activeVerseNumber === v.verse;
          return (
            <p
              key={`${v.chapter}-${v.verse}`}
              className={`rounded-lg px-2 py-1 -mx-2 transition-colors ${
                isSpoken
                  ? 'bg-amber-100/90 ring-1 ring-amber-400/70 dark:bg-amber-950/50 dark:ring-amber-600/60'
                  : ''
              }`}
            >
              <sup className="mr-1.5 select-none font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-400">
                {v.verse}
              </sup>
              {renderHighlightedText(v.text.trim())}
            </p>
          );
        })}
      </div>
    );
  };

  /**
   * Responsive dual-column verse renderer:
   * - Tablet / PC (md:grid-cols-2): aligned side-by-side columns
   * - Phone (< md): verse-by-verse interleaved pairs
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
          const isSpoken = isSpeaking && activeVerseNumber === leftV.verse;

          return (
            <div
              key={`${leftV.chapter}-${leftV.verse}`}
              className={`grid grid-cols-1 gap-2 rounded-xl border p-3 transition-colors md:grid-cols-2 md:gap-4 ${
                isSpoken
                  ? 'border-amber-500 bg-amber-50/90 ring-1 ring-amber-400/70 dark:border-amber-600 dark:bg-amber-950/35'
                  : 'border-stone-200/80 bg-white/80 dark:border-stone-800 dark:bg-stone-900/55'
              }`}
            >
              {/* Primary English verse */}
              <p className={`font-serif text-stone-900 dark:text-stone-100 ${fontScale.cls}`}>
                <sup className="mr-1.5 select-none font-mono text-[10px] font-semibold text-stone-500">
                  {leftV.verse}
                </sup>
                {renderHighlightedText(leftV.text.trim())}
              </p>

              {/* Companion verse */}
              <p
                className={`rounded-lg bg-amber-50/60 px-2.5 py-2 font-sans text-stone-800 md:rounded-none md:border-l md:border-stone-200/80 md:bg-transparent md:py-0 md:pl-3.5 md:pr-0 dark:bg-amber-950/25 dark:text-amber-100/95 md:dark:border-stone-800 md:dark:bg-transparent ${fontScale.companionCls}`}
              >
                <span className="mr-1.5 inline-block rounded bg-amber-200/70 px-1 py-0.2 font-mono text-[9px] font-bold uppercase text-amber-950 md:hidden dark:bg-amber-900/60 dark:text-amber-200">
                  {companionLang === 'zh' ? '中文' : 'BBE'}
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

  const headerRefLabel = passage?.reference || selectedRef;
  const activeModeBadge =
    companionLang === 'zh'
      ? `${translation.toUpperCase()} + 中文`
      : sideBySide
      ? 'WEB + BBE'
      : translation.toUpperCase();

  return (
    <div
      ref={settingsWrapRef}
      className="relative rounded-xl border border-stone-200 bg-parchment-50 dark:border-stone-800 dark:bg-stone-950/70"
    >
      {/* Kindle-Style Compact Single Header Bar: [Passage Ref] [Listen] [EN/中文] [Aa] */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-3.5 py-2.5 dark:border-stone-800">
        <div className="flex min-w-0 items-center gap-2">
          <BookOpen className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
          <span className="truncate font-serif text-base sm:text-lg font-bold text-stone-900 dark:text-parchment-50">
            {headerRefLabel}
          </span>
          {!loading && (
            <span
              className={`hidden sm:inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                passage?.isOfflineFallback
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
                  : 'bg-parchment-200/80 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
              }`}
            >
              {passage?.isOfflineFallback ? (
                <>
                  <WifiOff className="h-2.5 w-2.5" /> Offline
                </>
              ) : (
                activeModeBadge
              )}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* 1. Listen / Stop */}
          {speechSupported && (
            <button
              type="button"
              onClick={toggleSpeak}
              aria-pressed={isSpeaking}
              title={
                isSpeaking
                  ? 'Stop reading aloud'
                  : `Read verse-by-verse (${effectiveVoiceLang}, ${speechRate}x)`
              }
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                isSpeaking
                  ? 'border-red-600 bg-red-600 text-white shadow-sm'
                  : 'border-stone-200 bg-white/90 text-stone-700 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="h-3 w-3 fill-current" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
                  <span>Listen</span>
                </>
              )}
            </button>
          )}

          {/* 2. 1-Tap EN <-> 中文 Toggle */}
          <button
            type="button"
            aria-pressed={companionLang === 'zh'}
            onClick={() => {
              const next = companionLang === 'zh' ? 'off' : 'zh';
              setCompanionLanguage(next);
              if (next === 'zh') setSideBySide(false);
            }}
            title={
              companionLang === 'zh'
                ? 'Switch to English only'
                : 'Enable English + 简体中文 side-by-side'
            }
            className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition ${
              companionLang === 'zh'
                ? 'border-amber-600 bg-amber-100 text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-stone-200 bg-white/90 text-stone-700 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
            <span>{companionLang === 'zh' ? '中文' : 'EN'}</span>
          </button>

          {/* 3. Kindle-Style Aa Settings Trigger */}
          <button
            type="button"
            onClick={() => setSettingsOpen((v) => !v)}
            aria-expanded={settingsOpen}
            aria-haspopup="dialog"
            aria-label="Open reading settings"
            title="Translation, font size, Word Helper & audio speed"
            className={`inline-flex min-h-[34px] min-w-[38px] items-center justify-center rounded-lg border px-2.5 py-1 font-serif text-sm font-bold transition ${
              settingsOpen
                ? 'border-stone-900 bg-stone-900 text-parchment-50 dark:border-amber-500 dark:bg-amber-500 dark:text-stone-950'
                : 'border-stone-200 bg-white/90 text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100'
            }`}
          >
            Aa
          </button>
        </div>
      </div>

      {/* Kindle-Style Aa Reading Settings Popover */}
      <ReaderSettingsPopover
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        translation={translation}
        onSelectTranslation={(code) => {
          setSideBySide(false);
          setPreferredTranslation(code);
        }}
        sideBySide={sideBySide}
        onToggleSideBySide={() => {
          if (companionLang === 'zh') setCompanionLanguage('off');
          setSideBySide((v) => !v);
        }}
        companionLang={companionLang}
        fontScaleIdx={fontScaleIdx}
        onChangeFontScale={setFontScaleIdx}
        wordHelperOn={wordHelperOn}
        onToggleWordHelper={() => {
          setWordHelperOn(!wordHelperOn);
          setActiveTerm(null);
        }}
        speechSupported={speechSupported}
        speechRate={speechRate}
        onChangeSpeechRate={setSpeechRate}
        voiceLang={voiceLang}
        onChangeVoiceLang={setVoiceLang}
      />

      {/* Reference selector tabs (when an event has multiple scriptureRefs) */}
      {refs.length > 1 && (
        <div className="flex flex-wrap gap-1.5 border-b border-stone-200/70 bg-parchment-50 px-3 py-2 dark:border-stone-800/80 dark:bg-stone-950/40">
          {refs.map((ref) => {
            const active = ref === selectedRef;
            return (
              <button
                key={ref}
                type="button"
                aria-pressed={active}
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

      {/* Inline Bilingual Tap-to-Explain Word Popover Card */}
      {activeTerm && (
        <GlossaryPopover
          term={activeTerm}
          companionLang={companionLang}
          isSaved={isWordSaved(activeTerm.id)}
          onToggleSave={() => toggleWordBankTerm(activeTerm.id, selectedRef)}
          onClose={() => setActiveTerm(null)}
        />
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
        ) : companionLang === 'zh' && passage && companionPassage ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              <span>{TRANSLATION_META[translation].name}</span>
              <span className="text-amber-800 dark:text-amber-400">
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
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-stone-400">
              <span>Modern vs. Simple English</span>
              <span>WEB + BBE</span>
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
            {passage.isOfflineFallback && (
              <div className="mb-2.5 flex items-center justify-between gap-2 rounded-lg bg-amber-50/80 px-3 py-1.5 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                <span>Showing offline study excerpt.</span>
                <button
                  type="button"
                  onClick={() => setRetryCounter((c) => c + 1)}
                  className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold text-amber-800 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/40"
                >
                  <RefreshCw className="h-3 w-3" /> Retry live API
                </button>
              </div>
            )}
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
                  aria-pressed={isSelected}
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
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
