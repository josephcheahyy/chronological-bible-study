export type ThemeMode = 'light' | 'dark';

export type CompanionLanguage = 'off' | 'zh';

export type PreferredTranslation = 'bbe' | 'web' | 'kjv';

export type SpeechSpeed = 0.75 | 0.9 | 1.0;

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
  preferredTranslation: PreferredTranslation;
  fontScaleIdx: number;
  speechRate: SpeechSpeed;
  wordHelperOn: boolean;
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
  preferredTranslation: 'web',
  fontScaleIdx: 1,
  speechRate: 0.9,
  wordHelperOn: true,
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

/**
 * Sanitizes and migrates any persisted or imported JSON payload into a valid StudyState.
 * Safely migrates legacy companionLanguage values (e.g., 'ms') back to 'off'.
 */
export function sanitizeStudyState(
  parsed: unknown,
  fallbackTheme: ThemeMode = 'light',
): StudyState {
  if (!parsed || typeof parsed !== 'object') {
    return {
      ...DEFAULT_STUDY_STATE,
      theme: fallbackTheme,
      challengeStats: { ...DEFAULT_CHALLENGE_STATS },
    };
  }

  const obj = parsed as Record<string, unknown>;
  const companionLanguage: CompanionLanguage = obj.companionLanguage === 'zh' ? 'zh' : 'off';

  const preferredTranslation: PreferredTranslation =
    obj.preferredTranslation === 'bbe' ||
    obj.preferredTranslation === 'web' ||
    obj.preferredTranslation === 'kjv'
      ? obj.preferredTranslation
      : 'web';

  const rawFontIdx = typeof obj.fontScaleIdx === 'number' ? Math.round(obj.fontScaleIdx) : 1;
  const fontScaleIdx = Math.max(0, Math.min(2, rawFontIdx));

  const speechRate: SpeechSpeed =
    obj.speechRate === 0.75 || obj.speechRate === 0.9 || obj.speechRate === 1.0
      ? obj.speechRate
      : 0.9;

  const wordHelperOn = typeof obj.wordHelperOn === 'boolean' ? obj.wordHelperOn : true;

  const rawWordBank =
    obj.wordBank && typeof obj.wordBank === 'object'
      ? (obj.wordBank as Record<string, unknown>)
      : {};
  const cleanWordBank: Record<string, WordBankItem> = {};
  for (const [k, v] of Object.entries(rawWordBank)) {
    if (v && typeof v === 'object') {
      const item = v as Partial<WordBankItem>;
      if (typeof item.termId === 'string') {
        cleanWordBank[k] = {
          termId: item.termId,
          savedAt: typeof item.savedAt === 'number' ? item.savedAt : Date.now(),
          mastered: Boolean(item.mastered),
          savedFromRef: typeof item.savedFromRef === 'string' ? item.savedFromRef : undefined,
        };
      }
    }
  }

  const rawNotes =
    obj.notes && typeof obj.notes === 'object'
      ? (obj.notes as Record<string, unknown>)
      : {};
  const cleanNotes: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawNotes)) {
    if (typeof v === 'string' && v.trim() !== '') {
      cleanNotes[k] = v;
    }
  }

  const rawStats =
    obj.challengeStats && typeof obj.challengeStats === 'object'
      ? (obj.challengeStats as Partial<ChallengeStats>)
      : {};

  return {
    completedEventIds: Array.isArray(obj.completedEventIds)
      ? obj.completedEventIds.filter((id): id is string => typeof id === 'string')
      : [],
    bookmarkedEventIds: Array.isArray(obj.bookmarkedEventIds)
      ? obj.bookmarkedEventIds.filter((id): id is string => typeof id === 'string')
      : [],
    notes: cleanNotes,
    lastViewedEventId: typeof obj.lastViewedEventId === 'string' ? obj.lastViewedEventId : null,
    theme: obj.theme === 'dark' ? 'dark' : obj.theme === 'light' ? 'light' : fallbackTheme,
    companionLanguage,
    preferredTranslation,
    fontScaleIdx,
    speechRate,
    wordHelperOn,
    wordBank: cleanWordBank,
    challengeStats: {
      showdownBestStreak:
        typeof rawStats.showdownBestStreak === 'number' ? rawStats.showdownBestStreak : 0,
      showdownTotalCorrect:
        typeof rawStats.showdownTotalCorrect === 'number' ? rawStats.showdownTotalCorrect : 0,
      showdownTotalPlayed:
        typeof rawStats.showdownTotalPlayed === 'number' ? rawStats.showdownTotalPlayed : 0,
      timelinePerfectRounds:
        typeof rawStats.timelinePerfectRounds === 'number' ? rawStats.timelinePerfectRounds : 0,
      timelineTotalPlayed:
        typeof rawStats.timelineTotalPlayed === 'number' ? rawStats.timelineTotalPlayed : 0,
    },
  };
}

export class LocalStorageStudyAdapter implements IStudyStorage {
  async load(): Promise<StudyState> {
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const fallbackTheme: ThemeMode = prefersDark ? 'dark' : 'light';

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return sanitizeStudyState(null, fallbackTheme);
      }
      return sanitizeStudyState(JSON.parse(raw), fallbackTheme);
    } catch {
      return sanitizeStudyState(null, fallbackTheme);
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
