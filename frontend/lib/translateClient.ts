import apiClient from '@/lib/apiClient';
import { normalizeLangCode } from '@/lib/wordRegistry';

export const MAX_TRANSLATIONS_PER_LESSON = 5;

function quotaKey(lessonId: string, lang?: string): string {
  const norm = normalizeLangCode(lang);
  return `onix_tx_quota_${norm}_${lessonId || 'default'}`;
}

export function getLessonTranslationsUsed(lessonId: string, lang?: string): number {
  if (typeof window === 'undefined' || !lessonId) return 0;
  try {
    const raw = sessionStorage.getItem(quotaKey(lessonId, lang));
    const parsed = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? Math.min(MAX_TRANSLATIONS_PER_LESSON, parsed) : 0;
  } catch {
    return 0;
  }
}

export function incrementLessonTranslationsUsed(lessonId: string, lang?: string): number {
  if (typeof window === 'undefined' || !lessonId) return 1;
  const next = Math.min(MAX_TRANSLATIONS_PER_LESSON, getLessonTranslationsUsed(lessonId, lang) + 1);
  try {
    sessionStorage.setItem(quotaKey(lessonId, lang), String(next));
  } catch {}
  return next;
}

export function resetLessonTranslationsUsed(lessonId: string, lang?: string): void {
  if (typeof window === 'undefined' || !lessonId) return;
  try {
    sessionStorage.removeItem(quotaKey(lessonId, lang));
  } catch {}
}

export function getReturnToOriginalLabel(lang?: string): string {
  const norm = normalizeLangCode(lang);
  if (norm === 'fr') return 'Regresar al francés';
  if (norm === 'zh') return 'Regresar al chino';
  return 'Regresar al inglés';
}

export async function translateLive(
  text: string,
  sourceLang?: string,
  targetLang = 'es'
): Promise<string | null> {
  const clean = (text || '').trim();
  if (!clean) return null;
  const normSource = normalizeLangCode(sourceLang);

  // 1. Ruta directa en Next.js (traducción en vivo sin almacenamiento)
  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: clean,
        sourceLang: normSource,
        targetLang,
      }),
    });
    if (res.ok) {
      const payload = await res.json();
      const candidate = (payload?.translatedText || '').trim();
      if (candidate && candidate.toLowerCase() !== clean.toLowerCase()) {
        return candidate;
      }
    }
  } catch {
    // Continuar al respaldo FastAPI
  }

  // 2. Respaldo en backend FastAPI
  try {
    const { data } = await apiClient.post(
      '/ai/translate',
      {
        text: clean,
        source_lang: normSource,
        target_lang: targetLang,
      },
      { timeout: 5000 }
    );
    const candidate = (data?.translated_text || '').trim();
    if (candidate && candidate.toLowerCase() !== clean.toLowerCase()) {
      return candidate;
    }
  } catch {
    // Sin traducción disponible
  }

  return null;
}
