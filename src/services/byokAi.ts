import type { VerseContextResult } from './verseContext';

export type ByokProvider = 'gemini' | 'openai';

export interface ByokConfig {
  provider: ByokProvider;
  apiKey: string;
}

const BYOK_STORAGE_KEY = 'chronos-byok-config-v1';

/**
 * Strictly browser-local BYOK storage (never committed, never sent to any backend).
 */
export function loadByokConfig(): ByokConfig {
  try {
    const raw = window.localStorage.getItem(BYOK_STORAGE_KEY);
    if (!raw) return { provider: 'gemini', apiKey: '' };
    const parsed = JSON.parse(raw) as Partial<ByokConfig>;
    return {
      provider: parsed.provider === 'openai' ? 'openai' : 'gemini',
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
    };
  } catch {
    return { provider: 'gemini', apiKey: '' };
  }
}

export function saveByokConfig(config: ByokConfig): void {
  try {
    window.localStorage.setItem(BYOK_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage errors
  }
}

export function clearByokConfig(): void {
  try {
    window.localStorage.removeItem(BYOK_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Zero-key fallback: builds a rich, copy-ready chronological & ESL-friendly prompt
 * that users can paste into any external AI chat.
 */
export function buildChronologicalStudyPrompt(
  ref: string,
  passageText: string,
  context: VerseContextResult,
): string {
  const eventTitles = context.matchedEvents
    .slice(0, 3)
    .map((m) => `- #${m.event.chronologicalOrder} ${m.event.title} (${m.event.dateLabel})`)
    .join('\n');

  return [
    `Please explain this Bible passage in clear, simple everyday English (CEFR B1 level — no church jargon) for a non-native English learner:`,
    ``,
    `Passage: ${ref}`,
    `Book Position: ${context.book.name} (Standard Bible #${context.book.canonicalOrder}, Chronological #${context.book.chronologicalOrder}, ${context.book.category})`,
    `Historical Era: Era ${context.primaryEra.order} — ${context.primaryEra.name} (${context.primaryEra.dateRangeLabel})`,
    `World History Context: ${context.primaryEra.worldHistoryContext}`,
    eventTitles ? `Related Chronological Events:\n${eventTitles}` : '',
    passageText ? `\nPassage Text:\n"${passageText.trim().slice(0, 1200)}"` : '',
    ``,
    `Please break down:`,
    `1. Sentence-by-sentence plain English paraphrase.`,
    `2. Who is speaking, to whom, and what real-world situation they were facing.`,
    `3. Any ancient idioms, cultural customs, or hard English words explained simply.`,
    `4. The main takeaway ("so what?") and one common misunderstanding to avoid.`,
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * Optional client-side BYOK call directly from the user's browser to Gemini or OpenAI.
 */
export async function requestByokPlainExplanation(
  config: ByokConfig,
  prompt: string,
): Promise<string> {
  const key = config.apiKey.trim();
  if (!key) {
    throw new Error('Please enter your personal API key first.');
  }

  if (config.provider === 'gemini') {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      key,
    )}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 900 },
      }),
    });
    if (!res.ok) {
      throw new Error(`Gemini API returned HTTP ${res.status}. Check your key or quota.`);
    }
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('No explanation text returned by Gemini.');
    return text.trim();
  }

  // OpenAI Chat Completions
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.4,
      max_tokens: 900,
      messages: [
        {
          role: 'system',
          content:
            'You are a warm, historically accurate Bible study companion who explains passages in crystal-clear everyday English for non-native English learners.',
        },
        { role: 'user', content: prompt },
      ],
    }),
  });
  if (!res.ok) {
    throw new Error(`OpenAI API returned HTTP ${res.status}. Check your key or quota.`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error('No explanation text returned by OpenAI.');
  return text.trim();
}
