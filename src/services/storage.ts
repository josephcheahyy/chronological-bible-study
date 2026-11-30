export type ThemeMode = 'light' | 'dark';

export type CompanionLanguage = 'off' | 'zh' | 'ms';

export interface WordBankItem {
  termId: string;
  savedAt: number;
  mastered: boolean;
  savedFromRef?: string;
}

export interface ChallengeStats {
  showdownBestStreak: number;
  showdownTotalCorrect: number;
  showdownTotalPlayed: number;
  timelinePerfectRounds: number;
  timelineTotalPlayed: number;
}

export const DEFAULT_CHALLENGE_STATS: ChallengeStats = {
  showdownBestStreak: 0,
  showdownTotalCorrect: 0,
  showdownTotalPlayed: 0,
  timelinePerfectRounds: 0,
  timelineTotalPlayed: 0,
};

export interface StudyState {
  completedEventIds: string[];
  bookmarkedEventIds: string[];
  notes: Record<string, string>;
  lastViewedEventId: string | null;
  theme: ThemeMode;
  companionLanguage: CompanionLanguage;
  wordBank: Record<string, WordBankItem>;
  challengeStats: ChallengeStats;
}

export const DEFAULT_STUDY_STATE: StudyState = {
  completedEventIds: [],
  bookmarkedEventIds: [],
  notes: {},
  lastViewedEventId: null,
  theme: 'light',
  companionLanguage: 'off',
  wordBank: {},
  challengeStats: { ...DEFAULT_CHALLENGE_STATS },
};

/**
 * Storage contract designed so LocalStorage can be swapped for
 * SQLite, IndexedDB, or Supabase with zero UI changes.
 */
export interface IStudyStorage {
  load(): Promise<StudyState>;
  save(state: StudyState): Promise<void>;
  clear(): Promise<void>;
}

const STORAGE_KEY = 'chronos-scripture-study-v1';

export class LocalStorageStudyAdapter implements IStudyStorage {
  async load(): Promise<StudyState> {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const prefersDark =
          typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-color-scheme: dark)').matches;
        return {
          ...DEFAULT_STUDY_STATE,
          theme: prefersDark ? 'dark' : 'light',
          challengeStats: { ...DEFAULT_CHALLENGE_STATS },
        };
      }
      const parsed = JSON.parse(raw) as Partial<StudyState>;
      const lang: CompanionLanguage =
        parsed.companionLanguage === 'zh' || parsed.companionLanguage === 'ms'
          ? parsed.companionLanguage
          : 'off';

      return {
        completedEventIds: Array.isArray(parsed.completedEventIds)
          ? parsed.completedEventIds
          : [],
        bookmarkedEventIds: Array.isArray(parsed.bookmarkedEventIds)
          ? parsed.bookmarkedEventIds
          : [],
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        lastViewedEventId:
          typeof parsed.lastViewedEventId === 'string'
            ? parsed.lastViewedEventId
            : null,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        companionLanguage: lang,
        wordBank:
          parsed.wordBank && typeof parsed.wordBank === 'object'
            ? parsed.wordBank
            : {},
        challengeStats: {
          ...DEFAULT_CHALLENGE_STATS,
          ...(parsed.challengeStats && typeof parsed.challengeStats === 'object'
            ? parsed.challengeStats
            : {}),
        },
      };
    } catch {
      return { ...DEFAULT_STUDY_STATE, challengeStats: { ...DEFAULT_CHALLENGE_STATS } };
    }
  }

  async save(state: StudyState): Promise<void> {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota or private-mode errors gracefully
    }
  }

  async clear(): Promise<void> {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}

export const studyStorage: IStudyStorage = new LocalStorageStudyAdapter();
