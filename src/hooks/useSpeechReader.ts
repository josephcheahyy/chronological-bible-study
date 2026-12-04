import { useCallback, useEffect, useRef, useState } from 'react';
import type { SpeechSpeed } from '../services/storage';

export type SpeechVoiceLang = 'en-US' | 'zh-CN';

export interface SpeechQueueItem {
  verse: number;
  text: string;
}

interface UseSpeechReaderOptions {
  items: SpeechQueueItem[];
  rate: SpeechSpeed;
  lang: SpeechVoiceLang;
  resetKey: string;
}

interface UseSpeechReaderResult {
  speechSupported: boolean;
  isSpeaking: boolean;
  activeVerseNumber: number | null;
  toggleSpeak: () => void;
  stop: () => void;
}

function pickBestVoice(lang: SpeechVoiceLang): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const prefix = lang.toLowerCase().slice(0, 2);
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const match = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  return match ?? null;
}

/**
 * Verse-by-verse Web Speech API reader.
 * Speaking one verse per utterance prevents Chrome/Android's ~15-second long-utterance cutoff
 * and enables real-time active-verse highlighting.
 */
export function useSpeechReader({
  items,
  rate,
  lang,
  resetKey,
}: UseSpeechReaderOptions): UseSpeechReaderResult {
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeVerseNumber, setActiveVerseNumber] = useState<number | null>(null);

  const sessionIdRef = useRef(0);
  const itemsRef = useRef<SpeechQueueItem[]>(items);
  itemsRef.current = items;

  const stop = useCallback(() => {
    sessionIdRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveVerseNumber(null);
  }, []);

  // Stop speaking cleanly when passage, language, or speed changes
  useEffect(() => {
    stop();
  }, [resetKey, lang, rate, stop]);

  // Stop on unmount
  useEffect(() => {
    return () => {
      sessionIdRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakAtIndex = useCallback(
    (index: number, sessionId: number) => {
      if (!speechSupported) return;
      if (sessionId !== sessionIdRef.current) return;

      const queue = itemsRef.current;
      if (index >= queue.length) {
        setIsSpeaking(false);
        setActiveVerseNumber(null);
        return;
      }

      const current = queue[index];
      const cleaned = current.text.replace(/\s+/g, ' ').trim();
      if (!cleaned) {
        speakAtIndex(index + 1, sessionId);
        return;
      }

      setActiveVerseNumber(current.verse);

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = lang;
      utterance.rate = rate;
      const voice = pickBestVoice(lang);
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        if (sessionId !== sessionIdRef.current) return;
        speakAtIndex(index + 1, sessionId);
      };

      utterance.onerror = (ev) => {
        if (sessionId !== sessionIdRef.current) return;
        // 'interrupted' / 'canceled' happen naturally on stop()
        if (ev.error === 'interrupted' || ev.error === 'canceled') return;
        setIsSpeaking(false);
        setActiveVerseNumber(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [speechSupported, lang, rate],
  );

  const toggleSpeak = useCallback(() => {
    if (!speechSupported) return;
    if (isSpeaking) {
      stop();
      return;
    }

    const queue = itemsRef.current.filter((item) => item.text.trim().length > 0);
    if (queue.length === 0) return;

    sessionIdRef.current += 1;
    const currentSession = sessionIdRef.current;
    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    speakAtIndex(0, currentSession);
  }, [speechSupported, isSpeaking, stop, speakAtIndex]);

  return {
    speechSupported,
    isSpeaking,
    activeVerseNumber,
    toggleSpeak,
    stop,
  };
}
