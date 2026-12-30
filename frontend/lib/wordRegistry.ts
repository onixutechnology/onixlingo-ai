export interface RegisteredWord {
  key: string;
  word: string;
  translation?: string;
  note?: string;
  starred?: boolean;
  mistakes?: number;
  lang: 'en' | 'fr' | 'zh';
  level: string;
  lessonId: string;
  lessonTitle?: string;
  uses: number;
  lastUsedAt: number;
}

export interface WordAchievement {
  id: string;
  title: string;
  threshold: number;
  desc: string;
}

export const WORD_ACHIEVEMENTS: WordAchievement[] = [
  { id: 'words_10', title: 'Primer Léxico', threshold: 10, desc: 'Domina tus primeras 10 palabras registradas.' },
  { id: 'words_25', title: 'Vocabulario Activo', threshold: 25, desc: 'Acumula 25 términos practicados en lecciones.' },
  { id: 'words_50', title: 'Base Ejecutiva', threshold: 50, desc: 'Alcanza 50 palabras dominadas con control.' },
  { id: 'words_100', title: 'Centurión Léxico', threshold: 100, desc: 'Registra 100 palabras entre niveles y sesiones.' },
  { id: 'words_250', title: 'Dominio Avanzado', threshold: 250, desc: 'Domina 250 palabras o expresiones clave.' },
  { id: 'words_500', title: 'Maestro de Vocabulario', threshold: 500, desc: 'Registra 500 palabras activas en tu historial.' },
];

const STORAGE_KEY = 'onix_word_registry_v1';
const NOTEBOOK_NOTES_KEY = 'onix_notebook_notes_v1';
const MAX_WORDS_STORED = 800;

export function normalizeLangCode(lang?: string): 'en' | 'fr' | 'zh' {
  const clean = (lang || 'en').toLowerCase();
  if (clean.startsWith('fr')) return 'fr';
  if (clean.startsWith('zh')) return 'zh';
  return 'en';
}

export function inferLevelFromLesson(lessonId?: string, explicitLevel?: string): string {
  if (explicitLevel && explicitLevel.trim()) {
    return explicitLevel.trim().toUpperCase();
  }
  const lid = (lessonId || '').toLowerCase();
  const std = lid.match(/^(?:fr-|zh-)?(a1|a2|b1|b2|c1|c2|toeic|tfi|m1|m2|pro|exec|mastery|a|b|c)(?:-|$)/);
  if (std) return std[1].toUpperCase();
  const pro = lid.match(/^pro-(?:exec-)?([a-z0-9]+)-/);
  if (pro) return pro[1].toUpperCase();
  const modMatch = lid.match(/_mod_(\d+)/);
  if (modMatch) {
    const num = parseInt(modMatch[1], 10);
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    return levels[Math.min(5, Math.max(0, Math.floor((num - 1) / 10)))];
  }
  return 'A1';
}

function isConciseVocabTerm(raw: string, maxWords = 4): boolean {
  const text = (raw || '').trim();
  if (!text || text.length < 1 || text.length > 48) return false;
  if (/[.!?。！？]$/.test(text) && text.split(/\s+/).length > 3) return false;
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return wordCount <= maxWords;
}

function readRegistryMap(): Record<string, RegisteredWord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeRegistryMap(map: Record<string, RegisteredWord>): void {
  if (typeof window === 'undefined') return;
  try {
    const entries = Object.values(map).sort((a, b) => b.lastUsedAt - a.lastUsedAt);
    const trimmed = entries.slice(0, MAX_WORDS_STORED);
    const compact: Record<string, RegisteredWord> = {};
    for (const item of trimmed) {
      compact[item.key] = item;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getRegisteredWords(langFilter?: string): RegisteredWord[] {
  const all = Object.values(readRegistryMap());
  const filtered = langFilter && langFilter !== 'all'
    ? all.filter((item) => item.lang === normalizeLangCode(langFilter))
    : all;
  return filtered.sort((a, b) => b.lastUsedAt - a.lastUsedAt);
}

export function recordPracticedWords(
  items: Array<{
    word: string;
    translation?: string;
    note?: string;
    isMistake?: boolean;
    starred?: boolean;
    lang?: string;
    level?: string;
    lessonId: string;
    lessonTitle?: string;
  }>,
  options?: { allowLongerManual?: boolean }
): RegisteredWord[] {
  if (typeof window === 'undefined' || items.length === 0) return [];
  const map = readRegistryMap();
  const now = Date.now();
  let changed = false;
  const maxWords = options?.allowLongerManual ? 8 : 4;

  for (const item of items) {
    const cleanWord = (item.word || '').trim().replace(/^['"“”‘’]+|['"“”‘’]+$/g, '');
    if (!isConciseVocabTerm(cleanWord, maxWords)) continue;
    const lang = normalizeLangCode(item.lang);
    const key = `${lang}:${cleanWord.toLowerCase()}`;
    const existing = map[key];
    const level = inferLevelFromLesson(item.lessonId, item.level);

    if (existing) {
      const nextMistakes = (existing.mistakes || 0) + (item.isMistake ? 1 : 0);
      map[key] = {
        ...existing,
        translation: existing.translation || (item.translation ? item.translation.trim() : undefined),
        note: item.note !== undefined ? item.note : existing.note,
        starred: item.starred !== undefined ? item.starred : Boolean(existing.starred || item.isMistake),
        mistakes: nextMistakes,
        level: existing.level || level,
        lessonId: item.lessonId || existing.lessonId,
        lessonTitle: item.lessonTitle || existing.lessonTitle,
        uses: existing.uses + 1,
        lastUsedAt: now,
      };
    } else {
      map[key] = {
        key,
        word: cleanWord,
        translation: item.translation ? item.translation.trim() : undefined,
        note: item.note,
        starred: Boolean(item.starred || item.isMistake),
        mistakes: item.isMistake ? 1 : 0,
        lang,
        level,
        lessonId: item.lessonId,
        lessonTitle: item.lessonTitle,
        uses: 1,
        lastUsedAt: now,
      };
    }
    changed = true;
  }

  if (changed) {
    writeRegistryMap(map);
  }
  return getRegisteredWords();
}

export function saveWordNote(wordKey: string, note: string, langFilter?: string): RegisteredWord[] {
  if (typeof window === 'undefined' || !wordKey) return [];
  const map = readRegistryMap();
  const existing = map[wordKey];
  if (!existing) return getRegisteredWords(langFilter);
  map[wordKey] = {
    ...existing,
    note,
  };
  writeRegistryMap(map);
  return getRegisteredWords(langFilter);
}

export function saveWordTranslation(wordKey: string, translation: string, langFilter?: string): RegisteredWord[] {
  if (typeof window === 'undefined' || !wordKey) return [];
  const map = readRegistryMap();
  const existing = map[wordKey];
  if (!existing) return getRegisteredWords(langFilter);
  const cleaned = translation.trim();
  map[wordKey] = {
    ...existing,
    translation: cleaned || undefined,
  };
  writeRegistryMap(map);
  return getRegisteredWords(langFilter);
}

export function toggleWordStar(wordKey: string, langFilter?: string, forceState?: boolean): RegisteredWord[] {
  if (typeof window === 'undefined' || !wordKey) return [];
  const map = readRegistryMap();
  const existing = map[wordKey];
  if (!existing) return getRegisteredWords(langFilter);
  map[wordKey] = {
    ...existing,
    starred: forceState !== undefined ? forceState : !existing.starred,
  };
  writeRegistryMap(map);
  return getRegisteredWords(langFilter);
}

export function getLessonNotebookNote(lessonId: string, lang?: string): string {
  if (typeof window === 'undefined' || !lessonId) return '';
  try {
    const raw = localStorage.getItem(NOTEBOOK_NOTES_KEY);
    if (!raw) return '';
    const parsed = JSON.parse(raw);
    const normLang = normalizeLangCode(lang);
    return parsed?.[`${normLang}:${lessonId}`] || '';
  } catch {
    return '';
  }
}

export function saveLessonNotebookNote(lessonId: string, lang: string | undefined, content: string): void {
  if (typeof window === 'undefined' || !lessonId) return;
  try {
    const raw = localStorage.getItem(NOTEBOOK_NOTES_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const normLang = normalizeLangCode(lang);
    parsed[`${normLang}:${lessonId}`] = content;
    localStorage.setItem(NOTEBOOK_NOTES_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore quota errors
  }
}

export function extractLectureKeywords(text: string): string[] {
  if (!text) return [];
  const matches = new Set<string>();
  const quotedRe = /['‘’"“”]([^'‘’"“”]{1,30})['‘’"“”]/g;
  let m: RegExpExecArray | null;
  while ((m = quotedRe.exec(text)) !== null) {
    const candidate = m[1].trim();
    if (isConciseVocabTerm(candidate) && candidate.length >= 2) {
      matches.add(candidate);
    }
  }
  return Array.from(matches).slice(0, 8);
}
