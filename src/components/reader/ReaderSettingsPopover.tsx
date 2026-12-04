import React from 'react';
import { Columns2, Sparkles, Volume2, X } from 'lucide-react';
import type { CompanionLanguage, PreferredTranslation, SpeechSpeed } from '../../services/storage';
import { TRANSLATION_META } from '../../services/scriptureApi';
import type { SpeechVoiceLang } from '../../hooks/useSpeechReader';

interface ReaderSettingsPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  translation: PreferredTranslation;
  onSelectTranslation: (code: PreferredTranslation) => void;
  sideBySide: boolean;
  onToggleSideBySide: () => void;
  companionLang: CompanionLanguage;
  fontScaleIdx: number;
  onChangeFontScale: (idx: number) => void;
  wordHelperOn: boolean;
  onToggleWordHelper: () => void;
  speechSupported: boolean;
  speechRate: SpeechSpeed;
  onChangeSpeechRate: (rate: SpeechSpeed) => void;
  voiceLang: SpeechVoiceLang;
  onChangeVoiceLang: (lang: SpeechVoiceLang) => void;
}

const TRANSLATIONS: PreferredTranslation[] = ['bbe', 'web', 'kjv'];
const FONT_LABELS = ['Compact', 'Standard', 'Large'] as const;
const SPEECH_SPEEDS: SpeechSpeed[] = [0.75, 0.9, 1.0];

export const ReaderSettingsPopover: React.FC<ReaderSettingsPopoverProps> = ({
  isOpen,
  onClose,
  translation,
  onSelectTranslation,
  sideBySide,
  onToggleSideBySide,
  companionLang,
  fontScaleIdx,
  onChangeFontScale,
  wordHelperOn,
  onToggleWordHelper,
  speechSupported,
  speechRate,
  onChangeSpeechRate,
  voiceLang,
  onChangeVoiceLang,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="Reading settings"
      className="absolute right-3 top-12 z-30 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-stone-200 bg-white/98 p-4 shadow-xl backdrop-blur-md space-y-4 dark:border-stone-700 dark:bg-stone-900/98"
    >
      <div className="flex items-center justify-between border-b border-stone-200/80 pb-2 dark:border-stone-800">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Reading Settings
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reading settings"
          className="rounded-lg p-1 text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* 1. English Translation & Side-by-Side */}
      <div className="space-y-2">
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          English Translation
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {TRANSLATIONS.map((code) => {
            const active = (!sideBySide || companionLang === 'zh') && translation === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectTranslation(code)}
                title={TRANSLATION_META[code].badge}
                className={`min-h-[34px] rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-stone-900 text-parchment-50 shadow-sm dark:bg-amber-500 dark:text-stone-950'
                    : 'border border-stone-200 bg-parchment-50 text-stone-700 hover:bg-parchment-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
                }`}
              >
                {TRANSLATION_META[code].shortLabel}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={sideBySide && companionLang === 'off'}
          onClick={onToggleSideBySide}
          className={`flex min-h-[34px] w-full items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${
            sideBySide && companionLang === 'off'
              ? 'border-indigo-600 bg-indigo-700 text-white dark:bg-indigo-500 dark:text-stone-950'
              : 'border-stone-200 bg-parchment-50 text-stone-700 hover:bg-parchment-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
          }`}
        >
          <Columns2 className="h-3.5 w-3.5" /> Compare Modern (WEB) + Simple (BBE)
        </button>
      </div>

      {/* 2. Text Size */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Text Size
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {FONT_LABELS.map((label, idx) => {
            const active = fontScaleIdx === idx;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeFontScale(idx)}
                className={`min-h-[34px] rounded-lg px-2 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-stone-900 text-parchment-50 dark:bg-amber-500 dark:text-stone-950'
                    : 'border border-stone-200 bg-parchment-50 text-stone-700 hover:bg-parchment-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Easy-Read Word Helper */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-200/80 bg-parchment-50/80 px-3 py-2.5 dark:border-stone-800 dark:bg-stone-950/60">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-stone-800 dark:text-stone-100">
            <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            Easy-Read Word Helper
          </div>
          <p className="text-[10px] text-stone-500 dark:text-stone-400">
            Tap dotted words for plain meanings & 中文
          </p>
        </div>
        <button
          type="button"
          aria-pressed={wordHelperOn}
          onClick={onToggleWordHelper}
          className={`min-h-[30px] rounded-full px-3 py-1 font-mono text-[11px] font-bold transition ${
            wordHelperOn
              ? 'bg-amber-600 text-stone-950'
              : 'bg-stone-200 text-stone-600 dark:bg-stone-800 dark:text-stone-400'
          }`}
        >
          {wordHelperOn ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* 4. Audio Speed & Voice Language */}
      {speechSupported && (
        <div className="space-y-2 border-t border-stone-200/80 pt-3 dark:border-stone-800">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <Volume2 className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
            Audio Reader Speed
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {SPEECH_SPEEDS.map((spd) => {
              const active = speechRate === spd;
              return (
                <button
                  key={spd}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeSpeechRate(spd)}
                  className={`min-h-[32px] rounded-lg font-mono text-xs font-bold transition ${
                    active
                      ? 'bg-stone-900 text-parchment-50 dark:bg-amber-500 dark:text-stone-950'
                      : 'border border-stone-200 bg-parchment-50 text-stone-700 hover:bg-parchment-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
                  }`}
                >
                  {spd}x
                </button>
              );
            })}
          </div>

          {companionLang === 'zh' && (
            <div className="pt-1">
              <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Read Aloud Voice
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  aria-pressed={voiceLang === 'en-US'}
                  onClick={() => onChangeVoiceLang('en-US')}
                  className={`min-h-[32px] rounded-lg text-xs font-bold transition ${
                    voiceLang === 'en-US'
                      ? 'bg-stone-900 text-parchment-50 dark:bg-amber-500 dark:text-stone-950'
                      : 'border border-stone-200 bg-parchment-50 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
                  }`}
                >
                  English (en-US)
                </button>
                <button
                  type="button"
                  aria-pressed={voiceLang === 'zh-CN'}
                  onClick={() => onChangeVoiceLang('zh-CN')}
                  className={`min-h-[32px] rounded-lg text-xs font-bold transition ${
                    voiceLang === 'zh-CN'
                      ? 'bg-stone-900 text-parchment-50 dark:bg-amber-500 dark:text-stone-950'
                      : 'border border-stone-200 bg-parchment-50 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
                  }`}
                >
                  简体中文 (zh-CN)
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
