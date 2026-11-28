import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { EVENTS, getEventsForEra } from '../data';
import {
  DEFAULT_STUDY_STATE,
  studyStorage,
  type StudyState,
  type ThemeMode,
} from '../services/storage';

interface StudyContextValue {
  state: StudyState;
  isLoaded: boolean;
  activeEventId: string | null;
  isOrderModalOpen: boolean;
  openEvent: (eventId: string) => void;
  closeEvent: () => void;
  openOrderModal: () => void;
  closeOrderModal: () => void;
  toggleComplete: (eventId: string) => void;
  toggleBookmark: (eventId: string) => void;
  saveNote: (eventId: string, note: string) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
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

  // Escape key closes active drawer or modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isOrderModalOpen) setIsOrderModalOpen(false);
        else if (activeEventId) setActiveEventId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEventId, isOrderModalOpen]);

  const openEvent = useCallback((eventId: string) => {
    setActiveEventId(eventId);
    setState((prev) => ({
      ...prev,
      lastViewedEventId: eventId,
    }));
  }, []);

  const closeEvent = useCallback(() => {
    setActiveEventId(null);
  }, []);

  const openOrderModal = useCallback(() => setIsOrderModalOpen(true), []);
  const closeOrderModal = useCallback(() => setIsOrderModalOpen(false), []);

  const toggleComplete = useCallback((eventId: string) => {
    setState((prev) => {
      const exists = prev.completedEventIds.includes(eventId);
      const completedEventIds = exists
        ? prev.completedEventIds.filter((id) => id !== eventId)
        : [...prev.completedEventIds, eventId];
      return { ...prev, completedEventIds };
    });
  }, []);

  const toggleBookmark = useCallback((eventId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedEventIds.includes(eventId);
      const bookmarkedEventIds = exists
        ? prev.bookmarkedEventIds.filter((id) => id !== eventId)
        : [...prev.bookmarkedEventIds, eventId];
      return { ...prev, bookmarkedEventIds };
    });
  }, []);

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
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const resetProgress = useCallback(async () => {
    await studyStorage.clear();
    setState((prev) => ({
      ...DEFAULT_STUDY_STATE,
      theme: prev.theme,
    }));
  }, []);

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
      openEvent,
      closeEvent,
      openOrderModal,
      closeOrderModal,
      toggleComplete,
      toggleBookmark,
      saveNote,
      toggleTheme,
      setTheme,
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
      openEvent,
      closeEvent,
      openOrderModal,
      closeOrderModal,
      toggleComplete,
      toggleBookmark,
      saveNote,
      toggleTheme,
      setTheme,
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
