import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { EVENTS, getEventsForEra } from '../data';
import {
  DEFAULT_STUDY_STATE,
  sanitizeStudyState,
  studyStorage,
  type CompanionLanguage,
  type PreferredTranslation,
  type SpeechSpeed,
  type StudyState,
  type ThemeMode,
} from '../services/storage';

interface StudyContextValue {
  state: StudyState;
  isLoaded: boolean;
  activeEventId: string | null;
  isOrderModalOpen: boolean;
  isBackupModalOpen: boolean;
  announcement: string;
  announce: (msg: string) => void;
  openEvent: (eventId: string) => void;
  closeEvent: () => void;
  openOrderModal: () => void;
  closeOrderModal: () => void;
  openBackupModal: () => void;
  closeBackupModal: () => void;
  toggleComplete: (eventId: string) => void;
  toggleBookmark: (eventId: string) => void;
  saveNote: (eventId: string, note: string) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setCompanionLanguage: (lang: CompanionLanguage) => void;
  setPreferredTranslation: (translation: PreferredTranslation) => void;
  setFontScaleIdx: (idx: number) => void;
  setSpeechRate: (rate: SpeechSpeed) => void;
  setWordHelperOn: (on: boolean) => void;
  toggleWordBankTerm: (termId: string, savedFromRef?: string) => void;
  setWordMastered: (termId: string, mastered: boolean) => void;
  isWordSaved: (termId: string) => boolean;
  wordBankCount: number;
  exportStudyStateJson: () => string;
  importStudyStateJson: (raw: string) => { ok: boolean; error?: string; summary?: string };
  recordShowdownResult: (correct: boolean, currentStreak: number) => void;
  recordTimelineResult: (isPerfect: boolean) => void;
  resetProgress: () => Promise<void>;
  isCompleted: (eventId: string) => boolean;
  isBookmarked: (eventId: string) => boolean;
  getEraProgress: (eraId: string) => { completed: number; total: number; percent: number };
  overallProgress: { completed: number; total: number; percent: number };
  nextRecommendedEventId: string;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudyState>(DEFAULT_STUDY_STATE);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeEventId, setActiveEventId] = useState<string | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    let mounted = true;
    studyStorage.load().then((loaded) => {
      if (!mounted) return;
      setState(loaded);
      setIsLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    studyStorage.save(state);
  }, [state, isLoaded]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  const announce = useCallback((msg: string) => {
    setAnnouncement('');
    window.setTimeout(() => setAnnouncement(msg), 20);
  }, []);

  const openEvent = useCallback((eventId: string) => {
    setActiveEventId(eventId);
    setState((prev) => ({
      ...prev,
      lastViewedEventId: eventId,
    }));
  }, []);

  const closeEvent = useCallback(() => setActiveEventId(null), []);
  const openOrderModal = useCallback(() => setIsOrderModalOpen(true), []);
  const closeOrderModal = useCallback(() => setIsOrderModalOpen(false), []);
  const openBackupModal = useCallback(() => setIsBackupModalOpen(true), []);
  const closeBackupModal = useCallback(() => setIsBackupModalOpen(false), []);

  const toggleComplete = useCallback(
    (eventId: string) => {
      setState((prev) => {
        const exists = prev.completedEventIds.includes(eventId);
        const completedEventIds = exists
          ? prev.completedEventIds.filter((id) => id !== eventId)
          : [...prev.completedEventIds, eventId];
        announce(exists ? 'Marked event as unstudied.' : 'Marked event as studied.');
        return { ...prev, completedEventIds };
      });
    },
    [announce],
  );

  const toggleBookmark = useCallback(
    (eventId: string) => {
      setState((prev) => {
        const exists = prev.bookmarkedEventIds.includes(eventId);
        const bookmarkedEventIds = exists
          ? prev.bookmarkedEventIds.filter((id) => id !== eventId)
          : [...prev.bookmarkedEventIds, eventId];
        announce(exists ? 'Removed bookmark.' : 'Saved event bookmark.');
        return { ...prev, bookmarkedEventIds };
      });
    },
    [announce],
  );

  const saveNote = useCallback((eventId: string, note: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (note.trim() === '') {
        delete nextNotes[eventId];
      } else {
        nextNotes[eventId] = note;
      }
      return { ...prev, notes: nextNotes };
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const next: ThemeMode = prev.theme === 'dark' ? 'light' : 'dark';
      announce(`Switched to ${next} theme.`);
      return { ...prev, theme: next };
    });
  }, [announce]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setCompanionLanguage = useCallback(
    (companionLanguage: CompanionLanguage) => {
      setState((prev) => ({ ...prev, companionLanguage }));
      announce(
        companionLanguage === 'zh'
          ? 'Enabled English and Simplified Chinese bilingual mode.'
          : 'Switched to English only mode.',
      );
    },
    [announce],
  );

  const setPreferredTranslation = useCallback(
    (preferredTranslation: PreferredTranslation) => {
      setState((prev) => ({ ...prev, preferredTranslation }));
      announce(`Switched English translation to ${preferredTranslation.toUpperCase()}.`);
    },
    [announce],
  );

  const setFontScaleIdx = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(2, Math.round(idx)));
    setState((prev) => ({ ...prev, fontScaleIdx: clamped }));
  }, []);

  const setSpeechRate = useCallback((speechRate: SpeechSpeed) => {
    setState((prev) => ({ ...prev, speechRate }));
  }, []);

  const setWordHelperOn = useCallback(
    (wordHelperOn: boolean) => {
      setState((prev) => ({ ...prev, wordHelperOn }));
      announce(`Easy-Read Word Helper turned ${wordHelperOn ? 'on' : 'off'}.`);
    },
    [announce],
  );

  const toggleWordBankTerm = useCallback(
    (termId: string, savedFromRef?: string) => {
      setState((prev) => {
        const next = { ...prev.wordBank };
        const existed = Boolean(next[termId]);
        if (existed) {
          delete next[termId];
        } else {
          next[termId] = {
            termId,
            savedAt: Date.now(),
            mastered: false,
            savedFromRef,
          };
        }
        announce(existed ? 'Removed term from Word Bank.' : 'Saved term to My Word Bank.');
        return { ...prev, wordBank: next };
      });
    },
    [announce],
  );

  const setWordMastered = useCallback(
    (termId: string, mastered: boolean) => {
      setState((prev) => {
        const existing = prev.wordBank[termId];
        announce(mastered ? 'Marked word as mastered.' : 'Marked word for more practice.');
        if (!existing) {
          return {
            ...prev,
            wordBank: {
              ...prev.wordBank,
              [termId]: { termId, savedAt: Date.now(), mastered },
            },
          };
        }
        return {
          ...prev,
          wordBank: {
            ...prev.wordBank,
            [termId]: { ...existing, mastered },
          },
        };
      });
    },
    [announce],
  );

  const exportStudyStateJson = useCallback(() => {
    return JSON.stringify(
      {
        app: 'chronos-scripture',
        version: 1,
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2,
    );
  }, [state]);

  const importStudyStateJson = useCallback(
    (raw: string): { ok: boolean; error?: string; summary?: string } => {
      const trimmed = raw.trim();
      if (!trimmed) return { ok: false, error: 'Please paste a backup JSON or sync code first.' };
      try {
        let jsonText = trimmed;
        // Support compact Base64 sync code prefix "CHRONOS1:"
        if (trimmed.startsWith('CHRONOS1:')) {
          const b64 = trimmed.slice('CHRONOS1:'.length).trim();
          const binary = window.atob(b64);
          const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
          jsonText = new TextDecoder().decode(bytes);
        }
        const parsed = JSON.parse(jsonText) as { data?: unknown } & Record<string, unknown>;
        const payload = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        if (!payload || typeof payload !== 'object') {
          return { ok: false, error: 'Invalid backup format.' };
        }
        const nextState = sanitizeStudyState(payload, state.theme);
        setState(nextState);
        const summary = `Restored ${nextState.completedEventIds.length} studied events, ${
          Object.keys(nextState.wordBank).length
        } Word Bank terms, and ${Object.keys(nextState.notes).length} personal notes.`;
        announce(summary);
        return { ok: true, summary };
      } catch {
        return {
          ok: false,
          error: 'Could not read backup data. Make sure you pasted the complete JSON or CHRONOS1 sync code.',
        };
      }
    },
    [state.theme, announce],
  );

  const recordShowdownResult = useCallback((correct: boolean, currentStreak: number) => {
    setState((prev) => ({
      ...prev,
      challengeStats: {
        ...prev.challengeStats,
        showdownBestStreak: Math.max(prev.challengeStats.showdownBestStreak, currentStreak),
        showdownTotalCorrect: prev.challengeStats.showdownTotalCorrect + (correct ? 1 : 0),
        showdownTotalPlayed: prev.challengeStats.showdownTotalPlayed + 1,
      },
    }));
  }, []);

  const recordTimelineResult = useCallback((isPerfect: boolean) => {
    setState((prev) => ({
      ...prev,
      challengeStats: {
        ...prev.challengeStats,
        timelinePerfectRounds:
          prev.challengeStats.timelinePerfectRounds + (isPerfect ? 1 : 0),
        timelineTotalPlayed: prev.challengeStats.timelineTotalPlayed + 1,
      },
    }));
  }, []);

  const resetProgress = useCallback(async () => {
    await studyStorage.clear();
    setState((prev) => ({
      ...DEFAULT_STUDY_STATE,
      theme: prev.theme,
      companionLanguage: prev.companionLanguage,
      preferredTranslation: prev.preferredTranslation,
      fontScaleIdx: prev.fontScaleIdx,
      speechRate: prev.speechRate,
      wordHelperOn: prev.wordHelperOn,
      wordBank: prev.wordBank,
    }));
    announce('Reset reading progress.');
  }, [announce]);

  const completedSet = useMemo(
    () => new Set(state.completedEventIds),
    [state.completedEventIds],
  );
  const bookmarkedSet = useMemo(
    () => new Set(state.bookmarkedEventIds),
    [state.bookmarkedEventIds],
  );

  const isCompleted = useCallback((id: string) => completedSet.has(id), [completedSet]);
  const isBookmarked = useCallback((id: string) => bookmarkedSet.has(id), [bookmarkedSet]);
  const isWordSaved = useCallback(
    (termId: string) => Boolean(state.wordBank[termId]),
    [state.wordBank],
  );
  const wordBankCount = useMemo(
    () => Object.keys(state.wordBank).length,
    [state.wordBank],
  );

  const getEraProgress = useCallback(
    (eraId: string) => {
      const eraEvents = getEventsForEra(eraId);
      const total = eraEvents.length;
      const completed = eraEvents.filter((e) => completedSet.has(e.id)).length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed, total, percent };
    },
    [completedSet],
  );

  const overallProgress = useMemo(() => {
    const total = EVENTS.length;
    const completed = EVENTS.filter((e) => completedSet.has(e.id)).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percent };
  }, [completedSet]);

  const nextRecommendedEventId = useMemo(() => {
    const sorted = [...EVENTS].sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
    const firstUncompleted = sorted.find((e) => !completedSet.has(e.id));
    if (firstUncompleted) return firstUncompleted.id;
    return state.lastViewedEventId ?? sorted[0].id;
  }, [completedSet, state.lastViewedEventId]);

  const value = useMemo<StudyContextValue>(
    () => ({
      state,
      isLoaded,
      activeEventId,
      isOrderModalOpen,
      isBackupModalOpen,
      announcement,
      announce,
      openEvent,
      closeEvent,
      openOrderModal,
      closeOrderModal,
      openBackupModal,
      closeBackupModal,
      toggleComplete,
      toggleBookmark,
      saveNote,
      toggleTheme,
      setTheme,
      setCompanionLanguage,
      setPreferredTranslation,
      setFontScaleIdx,
      setSpeechRate,
      setWordHelperOn,
      toggleWordBankTerm,
      setWordMastered,
      isWordSaved,
      wordBankCount,
      exportStudyStateJson,
      importStudyStateJson,
      recordShowdownResult,
      recordTimelineResult,
      resetProgress,
      isCompleted,
      isBookmarked,
      getEraProgress,
      overallProgress,
      nextRecommendedEventId,
    }),
    [
      state,
      isLoaded,
      activeEventId,
      isOrderModalOpen,
      isBackupModalOpen,
      announcement,
      announce,
      openEvent,
      closeEvent,
      openOrderModal,
      closeOrderModal,
      openBackupModal,
      closeBackupModal,
      toggleComplete,
      toggleBookmark,
      saveNote,
      toggleTheme,
      setTheme,
      setCompanionLanguage,
      setPreferredTranslation,
      setFontScaleIdx,
      setSpeechRate,
      setWordHelperOn,
      toggleWordBankTerm,
      setWordMastered,
      isWordSaved,
      wordBankCount,
      exportStudyStateJson,
      importStudyStateJson,
      recordShowdownResult,
      recordTimelineResult,
      resetProgress,
      isCompleted,
      isBookmarked,
      getEraProgress,
      overallProgress,
      nextRecommendedEventId,
    ],
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
};

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
