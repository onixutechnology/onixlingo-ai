export interface PausedLessonItem {
  id: string;
  section: string;
  title: string;
  href: string;
  timestamp: number;
  sessionKey?: string;
  progressLabel?: string;
}

const RESUME_LIST_KEY = 'onix_resume_lessons_v1';
const LEGACY_RESUME_KEY = 'onix_resume_lesson';
const RESUME_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_PAUSED_LESSONS = 12;

function emitResumeUpdate(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new Event('onix_resume_updated'));
  } catch {}
}

function normalizePausedItem(raw: any): PausedLessonItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const href = typeof raw.href === 'string' ? raw.href.trim() : '';
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  if (!href || !title) return null;
  const timestamp = typeof raw.timestamp === 'number' && Number.isFinite(raw.timestamp) ? raw.timestamp : Date.now();
  if (Date.now() - timestamp > RESUME_TTL_MS) return null;

  return {
    id: (typeof raw.id === 'string' && raw.id.trim()) ? raw.id.trim() : href,
    section: (typeof raw.section === 'string' && raw.section.trim()) ? raw.section.trim() : 'Inicio',
    title,
    href,
    timestamp,
    sessionKey: typeof raw.sessionKey === 'string' && raw.sessionKey.trim() ? raw.sessionKey.trim() : undefined,
    progressLabel: typeof raw.progressLabel === 'string' && raw.progressLabel.trim() ? raw.progressLabel.trim() : undefined,
  };
}

function persistList(items: PausedLessonItem[]): PausedLessonItem[] {
  if (typeof window === 'undefined') return items;
  const trimmed = [...items]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, MAX_PAUSED_LESSONS);

  try {
    localStorage.setItem(RESUME_LIST_KEY, JSON.stringify(trimmed));
    if (trimmed.length > 0) {
      localStorage.setItem(LEGACY_RESUME_KEY, JSON.stringify(trimmed[0]));
    } else {
      localStorage.removeItem(LEGACY_RESUME_KEY);
    }
  } catch {}

  return trimmed;
}

export function getPausedLessons(): PausedLessonItem[] {
  if (typeof window === 'undefined') return [];
  const deduped = new Map<string, PausedLessonItem>();
  let needsSync = false;

  try {
    const rawList = localStorage.getItem(RESUME_LIST_KEY);
    if (rawList) {
      const parsed = JSON.parse(rawList);
      if (Array.isArray(parsed)) {
        for (const entry of parsed) {
          const item = normalizePausedItem(entry);
          if (item) {
            const existing = deduped.get(item.href);
            if (!existing || item.timestamp > existing.timestamp) {
              deduped.set(item.href, item);
            }
          } else {
            needsSync = true;
          }
        }
      }
    }
  } catch {
    needsSync = true;
  }

  try {
    const legacyRaw = localStorage.getItem(LEGACY_RESUME_KEY);
    if (legacyRaw) {
      const legacy = normalizePausedItem(JSON.parse(legacyRaw));
      if (legacy) {
        const existing = deduped.get(legacy.href);
        if (!existing || legacy.timestamp > existing.timestamp) {
          deduped.set(legacy.href, legacy);
          needsSync = true;
        }
      } else {
        localStorage.removeItem(LEGACY_RESUME_KEY);
      }
    }
  } catch {}

  const list = Array.from(deduped.values())
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, MAX_PAUSED_LESSONS);

  if (needsSync) {
    persistList(list);
  }

  return list;
}

export function savePausedLesson(
  input: Omit<PausedLessonItem, 'id' | 'timestamp'> & { id?: string; timestamp?: number }
): PausedLessonItem[] {
  if (typeof window === 'undefined') return [];
  const normalized = normalizePausedItem({
    ...input,
    id: input.id || input.href,
    timestamp: input.timestamp ?? Date.now(),
  });
  if (!normalized) return getPausedLessons();

  const current = getPausedLessons().filter(
    (item) => item.id !== normalized.id && item.href !== normalized.href
  );
  const next = persistList([normalized, ...current]);
  emitResumeUpdate();
  return next;
}

export function removePausedLesson(idOrHref?: string | null, clearSession = false): PausedLessonItem[] {
  if (typeof window === 'undefined') return [];
  const key = (idOrHref || '').trim();
  const current = getPausedLessons();

  if (!key) return current;

  const removed = current.filter((item) => item.id === key || item.href === key);
  if (clearSession) {
    for (const item of removed) {
      if (item.sessionKey) {
        try {
          localStorage.removeItem(item.sessionKey);
        } catch {}
      }
    }
  }

  const remaining = current.filter((item) => item.id !== key && item.href !== key);
  const next = persistList(remaining);
  emitResumeUpdate();
  return next;
}

export function formatPausedRelativeTime(timestamp: number): string {
  const diffMin = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
  if (diffMin < 1) return 'Ahora';
  if (diffMin < 60) return `Hace ${diffMin} min`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `Hace ${diffHours} h`;
  const diffDays = Math.floor(diffHours / 24);
  return diffDays === 1 ? 'Ayer' : `Hace ${diffDays} d`;
}
