export const CERTIFICATION_EXAM_MINUTES = 20;
export const CERTIFICATION_EXAM_SECONDS = CERTIFICATION_EXAM_MINUTES * 60;

const SIMULATOR_PREFIXES = [
  'toeic_listening',
  'toeic_reading',
  'toeic_mock',
  'toefl_mock',
  'ielts_mock',
];

export function isSimulatorLessonId(lessonId?: string | null): boolean {
  const clean = (lessonId || '').trim().toLowerCase();
  if (!clean) return false;
  return (
    SIMULATOR_PREFIXES.includes(clean) ||
    SIMULATOR_PREFIXES.some((prefix) => clean.startsWith(`${prefix}_v`))
  );
}

export function isLevelCertificationLessonId(lessonId?: string | null): boolean {
  const clean = (lessonId || '').trim().toLowerCase();
  if (!clean) return false;
  return clean.endsWith('-cert') || clean.endsWith('-cert-basics') || clean.endsWith('_mod_cert');
}

export function isCertificationLessonId(lessonId?: string | null): boolean {
  return isLevelCertificationLessonId(lessonId) || isSimulatorLessonId(lessonId);
}
