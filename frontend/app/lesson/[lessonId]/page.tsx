'use client';
import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import {
  Volume2, ArrowRight, XCircle, CheckCircle2, AlertTriangle, Play, RefreshCw, X,
  Clock, Zap, Check, X as XIcon, Save, BookOpen, Brain, Target, Flame, Award,
  Trophy, Lightbulb, Settings, Download, Share2, Eye, EyeOff, BarChart3,
  MessageSquare, Mic, MicOff, Pause, SkipForward, HelpCircle, MapPin, Filter,
  TrendingUp, Star, Heart, Lock, Unlock, Copy, ChevronDown, ChevronUp, Menu,
  Radio, Grid, List, Search, Calendar, Users, Repeat2, RotateCw, ChevronRight, Star as Sparkles, NotebookPen,
  Languages, Loader2
} from 'lucide-react';

import LessonComplete from '@/components/lesson/LessonComplete';
import WritingEvaluator from '@/components/lesson/WritingEvaluator';
import SpeakingEvaluator from '@/components/lesson/SpeakingEvaluator';
import WordNotebookModal from '@/components/lesson/WordNotebookModal';
import {
  translateLive,
  MAX_TRANSLATIONS_PER_LESSON,
  getLessonTranslationsUsed,
  incrementLessonTranslationsUsed,
  resetLessonTranslationsUsed,
  getReturnToOriginalLabel,
} from '@/lib/translateClient';
import { savePausedLesson, removePausedLesson } from '@/lib/resumeLessons';
import { useAvatarStore } from '@/store/avatarStore';
import { useUIStore } from '@/store/uiStore';
import { useSearchParams } from 'next/navigation';
import apiClient, { API_ORIGIN } from '@/lib/apiClient';
import confetti from 'canvas-confetti';
import MiniVortexTransition from '@/components/MiniVortexTransition';
import { downloadSessionReportPdf } from '@/lib/certificatePdf';
import { CERTIFICATION_EXAM_SECONDS, isLevelCertificationLessonId } from '@/lib/certification';
import {
  getRegisteredWords,
  recordPracticedWords,
  extractLectureKeywords,
  type RegisteredWord
} from '@/lib/wordRegistry';

const API_URL = API_ORIGIN;


// ============================================================================
// ======================== TIPOS DE DATOS EXPANDIDOS =======================
// ============================================================================

interface QuizQuestion {
  id?: string;
  type?: string;
  question: string;
  options?: string[];
  correct_answer?: string;
  correct_answers?: string[];
  parts?: string[];
  correct_order?: string[];
  explanation?: string;
  tts_text?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  category?: string;
  hints?: string[];
  pronunciation_guide?: string;
  image_url?: string;
}

interface LecturePart {
  visual: string;
  audio: string;
  duration?: number;
  subtitle?: string;
}

interface LessonStage {
  id: string;
  type: string;
  title?: string;
  parts?: LecturePart[];
  questions?: QuizQuestion[];
  scenario?: string;
  content?: any;
  duration?: number;
  tags?: string[];
}

interface LessonData {
  id: string;
  title: string;
  level?: string;
  stages: LessonStage[];
  total_xp?: number;
  difficulty?: string;
  category?: string;
  author?: string;
  completion_message?: string;
}

interface LessonStats {
  correctAnswers: number;
  totalQuestionsAnswered: number;
  xpAccumulated: number;
  timeSpent: number;
  accuracy: number;
  streakCount: number;
  perfectStages: number;
  averageResponseTime: number;
}

interface UserProgress {
  userId: string;
  lessonId: string;
  completedAt: string;
  score: number;
  xpEarned: number;
  timeSpent: number;
  answers: any[];
  difficulty: string;
}

interface AnalyticsEvent {
  type: string;
  timestamp: number;
  data: any;
}

// ============================================================================
// ==================== COMPONENTE PRINCIPAL MEJORADO =======================
// ============================================================================

export default function LessonRunnerEngine() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const lessonType = searchParams.get('type') || 'standard';
  const { setSpeaking, setGesture } = useAvatarStore();
  const { mode, activeLanguage, userTier, energy, checkAndResetDailyLimits } = useUIStore();
  
  useEffect(() => {
    checkAndResetDailyLimits();
  }, [checkAndResetDailyLimits]);

  const isPro =
    mode === 'professional' ||
    lessonType === 'pro' ||
    (params?.lessonId as string || '').includes('mock') ||
    (params?.lessonId as string || '').startsWith('pro-');

  // ⏱️ DETECTAR MODO DE TIEMPO
  const timeMode = searchParams.get('timeMode') || 'basic';

  const isSimulator = useMemo(() => {
    const lid = (params?.lessonId as string || '').toLowerCase();
    return ['toeic_listening', 'toeic_reading', 'toeic_mock', 'toefl_mock', 'ielts_mock'].includes(lid) ||
           ['toeic_listening_v', 'toeic_reading_v', 'toeic_mock_v', 'toefl_mock_v', 'ielts_mock_v'].some(prefix => lid.startsWith(prefix));
  }, [params?.lessonId]);

  const isCertExam = useMemo(() => {
    return isLevelCertificationLessonId(params?.lessonId as string);
  }, [params?.lessonId]);

  const defaultExamSeconds = useMemo(() => {
    if (isCertExam) return CERTIFICATION_EXAM_SECONDS;
    const lid = (params?.lessonId as string || '').toLowerCase();
    const baseLid = lid.split('_v')[0];
    const limits: Record<string, number> = {
      toeic_listening: 2700,
      toeic_reading: 4500,
      toeic_mock: 7200,
      toefl_mock: 10800,
      ielts_mock: 10200
    };
    return limits[baseLid] || 7200;
  }, [params?.lessonId, isCertExam]);

  const initialSeconds = useMemo(() => {
    if (isSimulator || isCertExam) return defaultExamSeconds;
    return timeMode === 'advanced' ? 300 : timeMode === 'intermediate' ? 600 : 0;
  }, [isSimulator, isCertExam, defaultExamSeconds, timeMode]);

  // ✅ CORRECCIÓN 2: El userId ahora es dinámico (Estado real)
  const [userId, setUserId] = useState<string>('estudiante_anonimo');

  useEffect(() => {
    useUIStore.getState().regenerateEnergy();
    // Al cargar la página, leemos quién es el usuario real
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUserId(storedUser);
    }
  }, []);

  // ========== ESTADOS GLOBALES EXPANDIDOS ==========
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const finishSubmittedRef = useRef(false);

  // ========== ESTADOS DE PAIRING DRILL ==========
  const [selectedLeft, setSelectedLeft] = useState<{ id: string; word: string } | null>(null);
  const [selectedRight, setSelectedRight] = useState<{ id: string; word: string } | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [shuffledLeft, setShuffledLeft] = useState<any[]>([]);
  const [shuffledRight, setShuffledRight] = useState<any[]>([]);
  const [usedWords, setUsedWords] = useState<RegisteredWord[]>([]);
  const [showNotebookModal, setShowNotebookModal] = useState(false);
  const [focusedWordKey, setFocusedWordKey] = useState<string | null>(null);
  const [translationsUsed, setTranslationsUsed] = useState(0);
  const [questionTranslation, setQuestionTranslation] = useState<string | null>(null);
  const [showQuestionTranslation, setShowQuestionTranslation] = useState(false);
  const [translatingQuestion, setTranslatingQuestion] = useState(false);
  const [questionTranslateError, setQuestionTranslateError] = useState(false);
  const [lectureTranslation, setLectureTranslation] = useState<string | null>(null);
  const [translatingLecture, setTranslatingLecture] = useState(false);
  const [lectureTranslateError, setLectureTranslateError] = useState(false);

  const currentLessonIdStr = lesson?.id || (Array.isArray(params?.lessonId) ? params.lessonId[0] : (params?.lessonId as string)) || '';

  useEffect(() => {
    setUsedWords(getRegisteredWords(activeLanguage));
    setTranslationsUsed(getLessonTranslationsUsed(currentLessonIdStr, activeLanguage));
  }, [activeLanguage, currentLessonIdStr]);

  const consumeTranslationCredit = useCallback((): boolean => {
    const used = getLessonTranslationsUsed(currentLessonIdStr, activeLanguage);
    if (used >= MAX_TRANSLATIONS_PER_LESSON) return false;
    const next = incrementLessonTranslationsUsed(currentLessonIdStr, activeLanguage);
    setTranslationsUsed(next);
    return true;
  }, [currentLessonIdStr, activeLanguage]);

  // ========== ESTADÍSTICAS MEJORADAS ==========
  const [stats, setStats] = useState<LessonStats>({
    correctAnswers: 0,
    totalQuestionsAnswered: 0,
    xpAccumulated: 0,
    timeSpent: 0,
    accuracy: 0,
    streakCount: 0,
    perfectStages: 0,
    averageResponseTime: 0
  });

  // ========== ESTADOS DE EJERCICIOS ==========
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    text: string;
    explanation?: string;
    correctAnswer?: string;
    responseTime?: number;
  } | null>(null);

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [sentenceBuilder, setSentenceBuilder] = useState<string[]>([]);
  const [wordPool, setWordPool] = useState<string[]>([]);
  const [lecturePartIndex, setLecturePartIndex] = useState(0);

  // ========== CARACTERÍSTICAS PRO ==========
  const [seconds, setSeconds] = useState(() => {
    const lid = (params?.lessonId as string || '').toLowerCase();
    if (isLevelCertificationLessonId(lid)) {
      return CERTIFICATION_EXAM_SECONDS;
    }
    const isSim = ['toeic_listening', 'toeic_reading', 'toeic_mock', 'toefl_mock', 'ielts_mock'].includes(lid) ||
                  ['toeic_listening_v', 'toeic_reading_v', 'toeic_mock_v', 'toefl_mock_v', 'ielts_mock_v'].some(prefix => lid.startsWith(prefix));
    if (isSim) {
      const baseLid = lid.split('_v')[0];
      const limits: Record<string, number> = {
        toeic_listening: 2700,
        toeic_reading: 4500,
        toeic_mock: 7200,
        toefl_mock: 10800,
        ielts_mock: 10200
      };
      return limits[baseLid] || 7200;
    }
    const modeVal = searchParams.get('timeMode') || 'basic';
    return modeVal === 'advanced' ? 300 : modeVal === 'intermediate' ? 600 : 0;
  });
  
  // ========== RETOMAR LECCIÓN / PROGRESO GUARDADO ==========
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [pendingResumeState, setPendingResumeState] = useState<any>(null);
  const [isActive, setIsActive] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showHints, setShowHints] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [accessibilityMode, setAccessibilityMode] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [liveSubtitle, setLiveSubtitle] = useState<string | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');

  // ========== CARACTERÍSTICAS NORMALES EXPANDIDAS ==========
  const [showProgress, setShowProgress] = useState(true);
  const [contentView, setContentView] = useState<'grid' | 'list'>('grid');
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [notes, setNotes] = useState<{ [key: string]: string }>({});
  const [filterCategory, setFilterCategory] = useState<string | null>(null);

  // ========== GESTIÓN DE RESPUESTAS Y HISTORIAL ==========
  const [answerHistory, setAnswerHistory] = useState<any[]>([]);
  const [responseStartTime, setResponseStartTime] = useState<number | null>(null);
  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEvent[]>([]);
  const [retryCount, setRetryCount] = useState(0);
  const [skipCount, setSkipCount] = useState(0);

  // ========== MODO OSCURO Y TEMAS ==========
  const [colorScheme, setColorScheme] = useState<'light' | 'dark' | 'auto'>('auto');
  const [fontSize, setFontSize] = useState(16);

  // ========== REFERENCIA PARA TRACKING ==========
  const responseTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lectureStartTimeRef = useRef<number>(Date.now());

  // ============================================================================
  // ==================== FUNCIONES UTILIDAD BASE =============================
  // ============================================================================

  // [FUNCIÓN 1] Formatear tiempo
  const formatTime = useCallback((secs: number): string => {
    const hours = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const rs = secs % 60;
    if (hours > 0) {
      return `${hours}:${mins < 10 ? '0' : ''}${mins}:${rs < 10 ? '0' : ''}${rs}`;
    }
    return `${mins}:${rs < 10 ? '0' : ''}${rs}`;
  }, []);

  // [FUNCIÓN 2] Normalizar texto (tolera tildes, diacríticos y ligaduras en teclado básico)
  const normalizeText = useCallback((text: string): string => {
    return text
      .trim()
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/œ/g, 'oe')
      .replace(/æ/g, 'ae')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ');
  }, []);

  // [FUNCIÓN 3] Calcular precisión
  const calculateAccuracy = useCallback((): number => {
    if (stats.totalQuestionsAnswered === 0) return 0;
    return Math.round((stats.correctAnswers / stats.totalQuestionsAnswered) * 100);
  }, [stats]);

  // [FUNCIÓN 4] Guardar en localStorage
  const saveToLocalStorage = useCallback((key: string, value: any): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Error silenciado para producción
    }
  }, []);

  // [FUNCIÓN 5] Cargar desde localStorage
  const loadFromLocalStorage = useCallback((key: string, defaultValue: any = null): any => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      // Error silenciado para producción
      return defaultValue;
    }
  }, []);

  // [FUNCIÓN 6 - FALLBACK] Reproductor local en caso de desconexión
  const fallbackSpeakText = useCallback((text: string, rate: number = 0.9, langOverride?: string): void => {
    if (typeof window === 'undefined' || !window.speechSynthesis || !soundEnabled) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    
    // Mapear idioma activo para el lector del navegador
    const langMap: Record<string, string> = { en: 'en-US', fr: 'fr-FR', zh: 'zh-CN', es: 'es-ES' };
    const targetLang = langOverride || langMap[activeLanguage] || 'en-US';
    
    // Seleccionar una voz que coincida con el idioma objetivo
    const targetVoice = voices.find(v => v.lang.startsWith(targetLang));
    if (targetVoice) utterance.voice = targetVoice;

    utterance.lang = targetLang;
    utterance.rate = rate * playbackSpeed;
    utterance.onstart = () => {
      setSpeaking(true);
      setLiveSubtitle(text);
    };
    utterance.onend = () => {
      setSpeaking(false);
      setLiveSubtitle(null);
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setLiveSubtitle(null);
    };

    window.speechSynthesis.speak(utterance);
  }, [soundEnabled, playbackSpeed, activeLanguage, setSpeaking]);

  // [FUNCIÓN 6 - PREMIUM] Reproducir sonido ultra-realista con Google Cloud TTS
  const speakText = useCallback((text: string, rate: number = 0.9, langOverride?: string, translateTo?: string): void => {
    if (!soundEnabled || !text?.trim()) return;

    const speechLang = langOverride || activeLanguage;
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current = null;
    }

    try {
      const ttsParams: Record<string, string> = { text, lang: speechLang };
      if (translateTo) ttsParams.translate_to = translateTo;

      apiClient
        .get('/ai/tts', { params: ttsParams, responseType: 'blob' })
        .then((res) => {
          const objectUrl = URL.createObjectURL(res.data);
          const audio = new Audio(objectUrl);
          activeAudioRef.current = audio;
          audio.playbackRate = playbackSpeed;
          audio.onplay = () => {
            setSpeaking(true);
            setLiveSubtitle(text);
          };
          audio.onended = () => {
            setSpeaking(false);
            setLiveSubtitle(null);
            if (activeAudioRef.current === audio) activeAudioRef.current = null;
            URL.revokeObjectURL(objectUrl);
          };
          audio.onerror = () => {
            setSpeaking(false);
            setLiveSubtitle(null);
            if (activeAudioRef.current === audio) activeAudioRef.current = null;
            URL.revokeObjectURL(objectUrl);
            fallbackSpeakText(text, rate, speechLang === 'es' ? 'es-ES' : undefined);
          };
          audio.play().catch(() => {
            if (activeAudioRef.current === audio) activeAudioRef.current = null;
            URL.revokeObjectURL(objectUrl);
            fallbackSpeakText(text, rate, speechLang === 'es' ? 'es-ES' : undefined);
          });
        })
        .catch(() => {
          setSpeaking(false);
          fallbackSpeakText(text, rate, speechLang === 'es' ? 'es-ES' : undefined);
        });
    } catch {
      fallbackSpeakText(text, rate, speechLang === 'es' ? 'es-ES' : undefined);
    }
  }, [soundEnabled, playbackSpeed, activeLanguage, setSpeaking, fallbackSpeakText]);

  const handleLeftClick = useCallback((item: { id: string; word: string }) => {
    if (matchedPairs.includes(item.id)) return;
    if (selectedLeft?.id === item.id) {
      setSelectedLeft(null);
      return;
    }
    setSelectedLeft(item);
    
    if (selectedRight) {
      if (item.id === selectedRight.id) {
        setMatchedPairs(prev => [...prev, item.id]);
        setSelectedLeft(null);
        setSelectedRight(null);
        const stagePairs: any[] = (lesson?.stages[currentStageIndex] as any)?.pairs || [];
        const matchedPair = stagePairs.find((p: any, idx: number) => (p.id || String(idx)) === item.id);
        const nextWords = recordPracticedWords([{
          word: matchedPair?.source || matchedPair?.en || item.word,
          lang: activeLanguage,
          level: lesson?.level,
          lessonId: lesson?.id || String(params?.lessonId || ''),
          lessonTitle: lesson?.title,
        }]);
        if (nextWords.length > 0) setUsedWords(nextWords.filter(w => w.lang === (activeLanguage === 'fr' || activeLanguage === 'zh' ? activeLanguage : 'en')));
        if (soundEnabled && !isSimulator) speakText("Excellent");
      } else {
        if (soundEnabled && !isSimulator) speakText("Wrong");
        setSelectedLeft(null);
        setSelectedRight(null);
      }
    }
  }, [matchedPairs, selectedLeft, selectedRight, soundEnabled, speakText, isSimulator, lesson, currentStageIndex, activeLanguage, params?.lessonId]);

  const handleRightClick = useCallback((item: { id: string; word: string }) => {
    if (matchedPairs.includes(item.id)) return;
    if (selectedRight?.id === item.id) {
      setSelectedRight(null);
      return;
    }
    setSelectedRight(item);
    
    if (selectedLeft) {
      if (item.id === selectedLeft.id) {
        setMatchedPairs(prev => [...prev, item.id]);
        setSelectedLeft(null);
        setSelectedRight(null);
        const stagePairs: any[] = (lesson?.stages[currentStageIndex] as any)?.pairs || [];
        const matchedPair = stagePairs.find((p: any, idx: number) => (p.id || String(idx)) === item.id);
        const nextWords = recordPracticedWords([{
          word: matchedPair?.source || matchedPair?.en || selectedLeft.word,
          lang: activeLanguage,
          level: lesson?.level,
          lessonId: lesson?.id || String(params?.lessonId || ''),
          lessonTitle: lesson?.title,
        }]);
        if (nextWords.length > 0) setUsedWords(nextWords.filter(w => w.lang === (activeLanguage === 'fr' || activeLanguage === 'zh' ? activeLanguage : 'en')));
        if (soundEnabled && !isSimulator) speakText("Excellent");
      } else {
        if (soundEnabled && !isSimulator) speakText("Wrong");
        setSelectedLeft(null);
        setSelectedRight(null);
      }
    }
  }, [matchedPairs, selectedLeft, selectedRight, soundEnabled, speakText, isSimulator, lesson, currentStageIndex, activeLanguage, params?.lessonId]);

  // [FUNCIÓN 7] Detener reproducción de audio
  const stopSpeech = useCallback((): void => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setLiveSubtitle(null);
  }, [setSpeaking]);

  // [FUNCIÓN 8] Manejar salida de la lección
  const handleExit = useCallback((): void => {
    const hasRealProgress =
      currentStageIndex > 0 || currentQuestionIndex > 0 || answerHistory.length > 0;
    if (hasRealProgress) {
      const sessionState = {
        currentStageIndex,
        currentQuestionIndex,
        stats,
        answerHistory,
        timestamp: Date.now()
      };
      try {
        localStorage.setItem(`session_${params?.lessonId}`, JSON.stringify(sessionState));
      } catch(e){}
    } else {
      try {
        localStorage.removeItem(`session_${params?.lessonId}`);
      } catch(e){}
    }

    if (lessonType === 'vocab') router.push('/dashboard/vocabulary'); 
    else if (isPro || (params?.lessonId as string || '').includes('mock')) router.push('/dashboard/pro');
    else router.push('/dashboard');
  }, [router, isPro, lessonType, currentStageIndex, currentQuestionIndex, stats, answerHistory, params?.lessonId]);

  // AUTOGUARDADO EN TIEMPO REAL (solo cuando existe avance real)
  useEffect(() => {
    if (!lesson || isSimulator) return;
    const currentHref = typeof window !== 'undefined' ? `${window.location.pathname}${window.location.search}` : '';
    if (showResults) {
      if (currentHref) removePausedLesson(currentHref);
      return;
    }
    const hasRealProgress =
      currentStageIndex > 0 || currentQuestionIndex > 0 || answerHistory.length > 0;
    if (!hasRealProgress) return;

    const sessionState = {
      currentStageIndex,
      currentQuestionIndex,
      stats,
      answerHistory,
      timestamp: Date.now()
    };
    try {
      localStorage.setItem(`session_${params?.lessonId}`, JSON.stringify(sessionState));
      if (currentHref) {
        savePausedLesson({
          section: isPro ? 'Exec' : lessonType === 'vocab' ? 'Vocab' : 'Inicio',
          title: lesson.title || String(params?.lessonId || 'Lección'),
          href: currentHref,
          sessionKey: `session_${params?.lessonId}`,
          progressLabel: `Fase ${currentStageIndex + 1}/${lesson.stages.length}`,
        });
      }
    } catch(e){}
  }, [lesson, isSimulator, showResults, isPro, lessonType, currentStageIndex, currentQuestionIndex, stats, answerHistory, params?.lessonId]);

  // [FUNCIÓN 9] Registrar evento analítico
  const trackEvent = useCallback((eventType: string, data: any): void => {
    const event: AnalyticsEvent = {
      type: eventType,
      timestamp: Date.now(),
      data
    };
    setAnalyticsEvents(prev => [...prev, event]);
  }, []);

  // [FUNCIÓN 10] Copiar texto al portapapeles
  const copyToClipboard = useCallback(async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      trackEvent('copy_text', { text });
    } catch (e) {
      // Error silenciado para producción
    }
  }, [trackEvent]);

  // ============================================================================
  // ==================== FUNCIONES PRO (50 NUEVAS) ===========================
  // ============================================================================

  // [PRO 1] Análisis avanzado de respuestas
  const analyzeAnswerPattern = useCallback((questionType: string): string => {
    const relevantAnswers = answerHistory.filter(a => a.type === questionType);
    const correctRate = relevantAnswers.length > 0
      ? (relevantAnswers.filter(a => a.isCorrect).length / relevantAnswers.length) * 100
      : 0;

    if (correctRate >= 90) return 'Dominado';
    if (correctRate >= 70) return 'Competente';
    if (correctRate >= 50) return 'Desarrollando';
    return 'Iniciante';
  }, [answerHistory]);

  // [PRO 2] Generar reporte detallado JSON
  const generateDetailedReport = useCallback((): string => {
    return JSON.stringify({
      lessonId: lesson?.id,
      userId,
      timestamp: new Date().toISOString(),
      totalTime: seconds,
      accuracy: calculateAccuracy(),
      stats,
      answerHistory,
      analyticsEvents,
      difficulty: lesson?.difficulty
    }, null, 2);
  }, [lesson, userId, seconds, stats, answerHistory, analyticsEvents, calculateAccuracy]);

  // [PRO 4] Compartir progreso en redes sociales
  const shareProgress = useCallback(async (platform: 'twitter' | 'linkedin'): Promise<void> => {
    const message = `¡Acabo de completar ${lesson?.title} con ${calculateAccuracy()}% de precisión en OnixLingo! 🎓`;
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=onixlingo.com`
    };

    if (typeof window !== 'undefined') {
      window.open(urls[platform], '_blank');
    }
    trackEvent('share_progress', { platform });
  }, [lesson, calculateAccuracy, trackEvent]);

  // [PRO 5] Análisis de patrones de errores
  const identifyWeakAreas = useCallback((): { category: string; weakness: number }[] => {
    const categoryStats: { [key: string]: { correct: number; total: number } } = {};

    answerHistory.forEach(answer => {
      const cat = answer.category || 'general';
      if (!categoryStats[cat]) {
        categoryStats[cat] = { correct: 0, total: 0 };
      }
      categoryStats[cat].total++;
      if (answer.isCorrect) categoryStats[cat].correct++;
    });

    return Object.entries(categoryStats)
      .map(([cat, stats]) => ({
        category: cat,
        weakness: 100 - ((stats.correct / stats.total) * 100)
      }))
      .sort((a, b) => b.weakness - a.weakness);
  }, [answerHistory]);

  // [PRO 6] Recomendaciones personalizadas
  const getPersonalizedRecommendations = useCallback((): string[] => {
    const weakAreas = identifyWeakAreas();
    const recommendations: string[] = [];

    if (weakAreas[0]?.weakness > 40) {
      recommendations.push(`⚠️ Practica más: ${weakAreas[0].category}`);
    }
    if (calculateAccuracy() < 70) {
      recommendations.push('📚 Revisa la teoría antes de continuar');
    }
    if (stats.streakCount > 5) {
      recommendations.push('🔥 ¡Excelente racha! Mantén el momentum');
    }

    return recommendations;
  }, [identifyWeakAreas, calculateAccuracy, stats.streakCount]);

  // [PRO 3] Exportar reporte real de sesión en PDF
  const exportReportPDF = useCallback(async (): Promise<void> => {
    if (exportingPdf) return;
    setExportingPdf(true);
    try {
      const weakAreas = identifyWeakAreas();
      const recommendations = getPersonalizedRecommendations();
      await downloadSessionReportPdf({
        lessonTitle: lesson?.title || 'Sesión OnixLingo PRO',
        studentName: userId && userId !== 'estudiante_anonimo' ? userId : 'Estudiante OnixLingo',
        stageLabel: `Fase ${currentStageIndex + 1} de ${lesson?.stages?.length || 1}`,
        accuracy: calculateAccuracy(),
        correctAnswers: stats.correctAnswers,
        totalQuestionsAnswered: stats.totalQuestionsAnswered,
        xpAccumulated: stats.xpAccumulated,
        elapsedTime: formatTime(seconds),
        focusArea: weakAreas[0]?.category,
        recommendation: recommendations[0],
      });
      trackEvent('export_pdf', { accuracy: calculateAccuracy() });
    } finally {
      setExportingPdf(false);
    }
  }, [
    exportingPdf,
    identifyWeakAreas,
    getPersonalizedRecommendations,
    lesson,
    userId,
    currentStageIndex,
    calculateAccuracy,
    stats.correctAnswers,
    stats.totalQuestionsAnswered,
    stats.xpAccumulated,
    formatTime,
    seconds,
    trackEvent,
  ]);

  // [PRO 7] Modo competitivo con ranking
  const getLeaderboardPosition = useCallback(async (): Promise<number> => {
    // Simulación de API call
    try {
      const response = await fetch(`${API_URL}/api/v1/leaderboard/${lesson?.id}`, {
        method: 'GET'
      });
      if (response.ok) {
        const data = await response.json();
        return data.position || 0;
      }
    } catch (e) {
      // Error silenciado
    }
    return 0;
  }, [lesson?.id]);

  // [PRO 8] Cálculo inteligente de XP con multiplicadores
  const calculateAdvancedXP = useCallback((isCorrect: boolean, difficulty: string, timeSpent: number): number => {
    let baseXP = isCorrect ? 10 : 0;

    // Multiplicador por dificultad
    const difficultyMultiplier = {
      easy: 1,
      medium: 1.5,
      hard: 2.5
    };

    // Bonus por velocidad (responder rápido)
    const speedBonus = timeSpent < 10 ? 5 : timeSpent < 20 ? 2 : 0;

    // Bonus por racha
    const streakBonus = stats.streakCount > 0 ? Math.min(stats.streakCount * 0.5, 5) : 0;

    return Math.round(
      baseXP * (difficultyMultiplier[difficulty as keyof typeof difficultyMultiplier] || 1) +
      speedBonus +
      streakBonus
    );
  }, [stats.streakCount]);

  // [PRO 9] Sistema de logros desbloqueables
  const checkAchievements = useCallback((): string[] => {
    const achievements: string[] = [];

    if (calculateAccuracy() === 100) achievements.push('🏆 Perfeccionista');
    if (stats.streakCount >= 10) achievements.push('🔥 Racha Imparable');
    if (stats.perfectStages >= lesson?.stages.length! * 0.8) achievements.push('⭐ Maestría');
    if (seconds < 300 && stats.totalQuestionsAnswered >= 20) achievements.push('⚡ Velocista');
    if (hintsUsed === 0 && stats.correctAnswers > 0) achievements.push('🎯 Sin Ayuda');

    return achievements;
  }, [calculateAccuracy, stats, lesson, seconds, hintsUsed]);

  // [PRO 10] Grabación de sesión para reproducción
  const startSessionRecording = useCallback((): void => {
    lectureStartTimeRef.current = Date.now();
    trackEvent('session_recording_start', {});
  }, [trackEvent]);

  // [PRO 11] Análisis de tiempo de respuesta
  const analyzeResponseTimes = useCallback((): { average: number; median: number; fastest: number; slowest: number } => {
    const times = answerHistory.map(a => a.responseTime || 0).filter(t => t > 0);
    if (times.length === 0) return { average: 0, median: 0, fastest: 0, slowest: 0 };

    times.sort((a, b) => a - b);
    const average = Math.round(times.reduce((a, b) => a + b) / times.length);
    const median = times[Math.floor(times.length / 2)];

    return {
      average,
      median,
      fastest: times[0],
      slowest: times[times.length - 1]
    };
  }, [answerHistory]);

  // [PRO 12] Sistema de desafíos personalizados
  const generateCustomChallenge = useCallback((): { title: string; description: string; reward: number } => {
    const challenges = [
      { title: 'Racha de 5', description: 'Responde 5 preguntas correctas seguidas', reward: 50 },
      { title: 'Velocista', description: 'Completa 10 preguntas en menos de 30 segundos', reward: 100 },
      { title: 'Perfeccionista', description: 'Obtén 100% de precisión en 15 preguntas', reward: 150 }
    ];

    return challenges[Math.floor(Math.random() * challenges.length)];
  }, []);

  // [PRO 13] Comparativa con sesiones anteriores
  const compareWithPreviousSessions = useCallback(async (): Promise<any> => {
    const previousData = loadFromLocalStorage(`lesson_${lesson?.id}_history`, []);

    if (previousData.length === 0) return null;

    const lastSession = previousData[previousData.length - 1];
    return {
      accuracyDelta: calculateAccuracy() - (lastSession.accuracy || 0),
      timeDelta: seconds - (lastSession.timeSpent || 0),
      xpDelta: stats.xpAccumulated - (lastSession.xpAccumulated || 0),
      improved: calculateAccuracy() > (lastSession.accuracy || 0)
    };
  }, [lesson, calculateAccuracy, seconds, stats.xpAccumulated, loadFromLocalStorage]);

  // [PRO 14] Soporte para múltiples idiomas en pronunciación
  const getSpeechLanguage = useCallback((contentLanguage: string): string => {
    const langMap: { [key: string]: string } = {
      'en': 'en-US',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'de': 'de-DE',
      'pt': 'pt-BR',
      'ja': 'ja-JP'
    };
    return langMap[contentLanguage] || 'en-US';
  }, []);

  // [PRO 15] Generador de certificados
  const generateCertificate = useCallback((): string => {
    return `
      =====================================
      CERTIFICADO DE LOGRO
      =====================================
      Usuario: ${userId}
      Lección: ${lesson?.title}
      Precisión: ${calculateAccuracy()}%
      XP Ganado: ${stats.xpAccumulated}
      Fecha: ${new Date().toLocaleDateString()}
      =====================================
    `;
  }, [userId, lesson, calculateAccuracy, stats.xpAccumulated]);

  // [PRO 16] Modo oscuro avanzado con AMOLED
  const getThemeColors = useCallback((): { bg: string; fg: string; accent: string } => {
    const themes = {
      light: { bg: 'bg-white', fg: 'text-slate-900', accent: 'bg-[#D4AF37]/20' },
      dark: { bg: 'bg-slate-50', fg: 'text-slate-900', accent: 'bg-[#D4AF37]/20' },
      amoled: { bg: 'bg-white', fg: 'text-slate-900', accent: 'bg-[#D4AF37]/20' }
    };
    return themes[colorScheme as keyof typeof themes] || themes.light;
  }, [colorScheme]);

  // [PRO 17] Micrófono para pronunciación
  const startPronunciationCheck = useCallback(async (): Promise<void> => {
    if (!('webkitSpeechRecognition' in window)) {
      // No soportado
      return;
    }

    trackEvent('pronunciation_check_start', {});
    // Implementación completa requeriría Web Speech API
    // Pronunciación iniciada
  }, [trackEvent]);

  // [PRO 18] Editor de notas avanzado con sincronización
  const saveNoteWithSync = useCallback(async (stageId: string, noteText: string): Promise<void> => {
    const newNotes = { ...notes, [stageId]: noteText };
    setNotes(newNotes);
    saveToLocalStorage(`notes_${lesson?.id}`, newNotes);
    trackEvent('note_saved', { stageId, length: noteText.length });
  }, [lesson, notes, saveToLocalStorage, trackEvent]);

  // [PRO 19] Sistema de pistas inteligentes (3 niveles)
  const getIntelligentHint = useCallback((question: QuizQuestion, hintLevel: 1 | 2 | 3 = 1): string => {
    const hints = question.hints || [];

    if (hints[hintLevel - 1]) return hints[hintLevel - 1];

    switch (hintLevel) {
      case 1:
        return `Mira la pregunta: "${question.question.substring(0, 20)}..."`;
      case 2:
        return `Respuesta tiene ${question.correct_answer?.length || 0} caracteres`;
      case 3:
        return `Primera letra: ${question.correct_answer?.charAt(0) || '?'}`;
      default:
        return 'No hay más pistas disponibles';
    }
  }, []);

  // [PRO 20] Gestor de almacenamiento en caché
  const cacheLesson = useCallback((): void => {
    saveToLocalStorage(`lesson_cache_${lesson?.id}`, {
      lesson,
      timestamp: Date.now()
    });
    trackEvent('lesson_cached', {});
  }, [lesson, saveToLocalStorage, trackEvent]);

  // [PRO 21] Sincronización en tiempo real con servidor
  const syncProgressRealtime = useCallback(async (): Promise<void> => {
    try {
      await fetch(`${API_URL}/api/v1/progress/realtime`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          lessonId: lesson?.id,
          stats,
          analyticsEvents
        })
      });
    } catch (e) {
      // Error sincronizando
    }
  }, [userId, lesson, stats, analyticsEvents]);

  // [PRO 22] Análisis de patrones de aprendizaje
  const identifyLearningPattern = useCallback((): string => {
    const correctRatio = calculateAccuracy() / 100;

    if (correctRatio >= 0.9) return 'Visual Learner - Responde rápido a ejercicios';
    if (stats.averageResponseTime > 30) return 'Analytical Learner - Necesita más tiempo para pensar';
    if (hintsUsed > stats.totalQuestionsAnswered * 0.3) return 'Support Learner - Usa muchas pistas';

    return 'Balanced Learner';
  }, [calculateAccuracy, stats, hintsUsed]);

  // [PRO 23] Generador de rutas de aprendizaje adaptativas
  const generateAdaptivePath = useCallback((): string[] => {
    const weakAreas = identifyWeakAreas();
    const path: string[] = [];

    if (weakAreas.length > 0) {
      path.push(`Repasa: ${weakAreas[0].category}`);
      path.push(`Practica: ${weakAreas[0].category} - Nivel Avanzado`);
    }

    path.push(`Siguiente lección recomendada`);
    return path;
  }, [identifyWeakAreas]);

  // [PRO 24] Integración con API de traducción
  const translateContent = useCallback(async (text: string, targetLang: string): Promise<string> => {
    // Simulación - en producción usarías Google Translate API
    trackEvent('translation_requested', { targetLang, textLength: text.length });
    return `[Translated to ${targetLang}]: ${text}`;
  }, [trackEvent]);

  // [PRO 25] Dashboard de analítica en tiempo real
  const getRealTimeAnalytics = useCallback((): any => {
    return {
      currentAccuracy: calculateAccuracy(),
      sessionTime: formatTime(seconds),
      questionsCompleted: stats.totalQuestionsAnswered,
      streakCurrent: stats.streakCount,
      xpRate: Math.round(stats.xpAccumulated / Math.max(seconds, 1) * 60),
      avgResponseTime: Math.round(stats.averageResponseTime)
    };
  }, [calculateAccuracy, formatTime, seconds, stats]);

  // [PRO 26] Exportar transcripción de lección
  const exportTranscript = useCallback((): string => {
    let transcript = `TRANSCRIPCIÓN DE: ${lesson?.title}\n`;
    transcript += `Generado: ${new Date().toLocaleString()}\n\n`;

    lesson?.stages.forEach((stage, idx) => {
      transcript += `--- ETAPA ${idx + 1}: ${stage.title} ---\n`;
      if (stage.parts) {
        stage.parts.forEach(part => {
          transcript += `${part.visual}\n`;
        });
      }
      transcript += '\n';
    });

    return transcript;
  }, [lesson]);

  // [PRO 27] Sistema de notificaciones push
  const sendPushNotification = useCallback((title: string, message: string): void => {
    if (!('Notification' in window)) return;

    if (Notification.permission === 'granted') {
      new Notification(title, { body: message });
    }
    trackEvent('notification_sent', { title });
  }, [trackEvent]);

  // [PRO 28] Integración de video tutorial contextual
  const loadContextualVideo = useCallback((concept: string): string => {
    // URL simulada
    return `https://videos.onixlingo.com/tutorials/${concept.replace(/\s+/g, '-')}`;
  }, []);

  // [PRO 29] Predicción de completación
  const predictCompletionTime = useCallback((): number => {
    const avgTimePerQuestion = stats.averageResponseTime || 15;
    const remainingQuestions = lesson?.stages.reduce((acc, stage) =>
      acc + (stage.questions?.length || 0), 0) || 0;

    return Math.round((remainingQuestions - stats.totalQuestionsAnswered) * avgTimePerQuestion);
  }, [stats, lesson]);

  // [PRO 30] Modo de repaso intensivo
  const enableIntensiveReviewMode = useCallback((): void => {
    const wrongAnswers = answerHistory.filter(a => !a.isCorrect);
    // Filtraría solo las preguntas mal respondidas
    trackEvent('intensive_review_activated', { questionCount: wrongAnswers.length });
  }, [answerHistory, trackEvent]);

  // [PRO 31] Generador de flashcards automáticos
  const generateFlashcards = useCallback((): any[] => {
    const flashcards: any[] = [];

    answerHistory.filter(a => !a.isCorrect).forEach(answer => {
      flashcards.push({
        question: answer.question,
        answer: answer.correctAnswer,
        difficulty: answer.difficulty || 'medium'
      });
    });

    return flashcards;
  }, [answerHistory]);

  // [PRO 32] Integración Spaced Repetition
  const scheduleSpacedRepetition = useCallback((questionId: string): Date => {
    const intervals = [1, 3, 7, 14, 30]; // días
    const lastReview = loadFromLocalStorage(`last_review_${questionId}`, null);

    if (!lastReview) {
      return new Date(Date.now() + intervals[0] * 24 * 60 * 60 * 1000);
    }

    const daysSinceReview = Math.floor((Date.now() - lastReview) / (24 * 60 * 60 * 1000));
    const nextInterval = intervals.find(i => i > daysSinceReview) || 30;

    return new Date(Date.now() + nextInterval * 24 * 60 * 60 * 1000);
  }, [loadFromLocalStorage]);

  // [PRO 33] Sistema de colaboración en grupo
  const shareWithStudyGroup = useCallback(async (groupId: string): Promise<void> => {
    try {
      await fetch(`${API_URL}/api/v1/study-groups/${groupId}/share`, {
        method: 'POST',
        body: JSON.stringify({
          userId,
          lessonId: lesson?.id,
          progress: stats
        })
      });
      trackEvent('shared_with_group', { groupId });
    } catch (e) {
      // Error compartiendo
    }
  }, [userId, lesson, stats, trackEvent]);

  // [PRO 34] Integración de análisis automatizado para feedback personalizado
  const getAIFeedback = useCallback(async (answer: string, question: string): Promise<string> => {
    // Simulación - en producción llamarías a un modelo LLM
    trackEvent('ai_feedback_requested', { answerLength: answer.length });
    return `Feedback del Sistema: Tu respuesta "${answer}" fue ${answer.length > 5 ? 'completa' : 'breve'}`;
  }, [trackEvent]);

  // [PRO 35] Gestor de sesiones guardadas
  const saveSessionState = useCallback((): void => {
    const sessionState = {
      currentStageIndex,
      currentQuestionIndex,
      stats,
      answerHistory,
      timestamp: Date.now()
    };
    saveToLocalStorage(`session_${lesson?.id}`, sessionState);
    trackEvent('session_saved', {});
  }, [currentStageIndex, currentQuestionIndex, stats, answerHistory, lesson, saveToLocalStorage, trackEvent]);

  // [PRO 36] Recuperación de sesiones previas
  const recoverPreviousSession = useCallback((): boolean => {
    const saved = loadFromLocalStorage(`session_${lesson?.id}`, null);

    if (saved && Date.now() - saved.timestamp < 24 * 60 * 60 * 1000) {
      setCurrentStageIndex(saved.currentStageIndex);
      setCurrentQuestionIndex(saved.currentQuestionIndex);
      setStats(saved.stats);
      setAnswerHistory(saved.answerHistory);
      return true;
    }
    return false;
  }, [lesson, loadFromLocalStorage]);

  // [PRO 37] Análisis de competencia por nivel
  const assessCompetencyLevel = useCallback((): 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' => {
    const accuracy = calculateAccuracy();
    const avgTime = stats.averageResponseTime;

    if (accuracy >= 95 && avgTime < 8) return 'C2';
    if (accuracy >= 85 && avgTime < 12) return 'C1';
    if (accuracy >= 75 && avgTime < 18) return 'B2';
    if (accuracy >= 65 && avgTime < 25) return 'B1';
    if (accuracy >= 50 && avgTime < 35) return 'A2';
    return 'A1';
  }, [calculateAccuracy, stats.averageResponseTime]);

  // [PRO 38] Exportar a formatos múltiples
  const exportInMultipleFormats = useCallback(async (formats: ('json' | 'csv' | 'pdf')[]): Promise<void> => {
    const report = generateDetailedReport();

    formats.forEach(format => {
      // Exportando formato
      trackEvent(`export_${format}`, {});
    });
  }, [generateDetailedReport, trackEvent]);

  // [PRO 39] Integración de gamificación avanzada
  const calculateBadges = useCallback((): string[] => {
    const badges: string[] = [];

    if (calculateAccuracy() >= 90) badges.push('🥇 Gold Badge');
    if (stats.streakCount > 20) badges.push('🔥 Streak Master');
    if (stats.perfectStages > lesson?.stages.length! * 0.5) badges.push('⭐ Stage Master');

    return badges;
  }, [calculateAccuracy, stats, lesson]);

  // [PRO 40] Sistema de puntos y niveles
  const calculatePlayerLevel = useCallback((): number => {
    return Math.floor(stats.xpAccumulated / 1000) + 1;
  }, [stats.xpAccumulated]);

  // [PRO 41] Sugerencias de mejora basadas en Sistema
  const getAIImprovementSuggestions = useCallback((): string[] => {
    const suggestions: string[] = [];
    const weakAreas = identifyWeakAreas();

    if (weakAreas[0]?.weakness > 50) {
      suggestions.push(`🎯 Enfócate en: ${weakAreas[0].category}`);
    }
    if (stats.averageResponseTime > 30) {
      suggestions.push('⚡ Intenta responder más rápido');
    }
    if (hintsUsed > stats.totalQuestionsAnswered * 0.5) {
      suggestions.push('💪 Intenta menos pistas, confía en ti');
    }

    return suggestions;
  }, [identifyWeakAreas, stats, hintsUsed]);

  // [PRO 42] Integración con calendario de estudio
  const scheduleStudyReminder = useCallback((daysFromNow: number): void => {
    const reminderDate = new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000);
    saveToLocalStorage(`reminder_${lesson?.id}`, reminderDate.toISOString());
    trackEvent('study_reminder_scheduled', { daysFromNow });
  }, [lesson, saveToLocalStorage, trackEvent]);

  // [PRO 43] Análisis de interferencia de idiomas
  const analyzeLanguageInterference = useCallback((): string => {
    const errorPatterns = answerHistory.filter(a => !a.isCorrect).map(a => a.answer);

    if (errorPatterns.some(p => p && p.includes(' '))) {
      return 'Posible interferencia de estructura del español';
    }

    return 'Patrones de error normales';
  }, [answerHistory]);

  // [PRO 44] Sistema de mentoría
  const requestMentor = useCallback(async (topic: string): Promise<void> => {
    trackEvent('mentor_requested', { topic });
    // Mentor solicitado
  }, [trackEvent]);

  // [PRO 45] Análisis predictivo de éxito
  const predictSuccessRate = useCallback((): number => {
    if (stats.totalQuestionsAnswered < 10) return 0;

    const currentAccuracy = calculateAccuracy();
    const trend = answerHistory.length > 5
      ? answerHistory.slice(-5).filter(a => a.isCorrect).length / 5
      : 0.5;

    return Math.round((currentAccuracy + trend * 100) / 2);
  }, [stats, answerHistory, calculateAccuracy]);

  // [PRO 46] Integraciones externas (Slack, Teams)
  const sendToExternalPlatform = useCallback(async (platform: 'slack' | 'teams'): Promise<void> => {
    const message = `✅ Completé ${lesson?.title} con ${calculateAccuracy()}% precisión`;
    trackEvent('sent_to_external', { platform });
  }, [lesson, calculateAccuracy, trackEvent]);

  // [PRO 47] Alternar modo de accesibilidad real (texto amplio + subtítulos + audio pausado)
  const enableAccessibilityMode = useCallback((): void => {
    setAccessibilityMode(prev => {
      const next = !prev;
      if (next) {
        setFontSize(20);
        setSubtitlesEnabled(true);
        setPlaybackSpeed(0.75);
        trackEvent('accessibility_mode_enabled', {});
      } else {
        setFontSize(16);
        setSubtitlesEnabled(false);
        setPlaybackSpeed(1);
        trackEvent('accessibility_mode_disabled', {});
      }
      return next;
    });
  }, [trackEvent]);

  // [PRO 48] Integración de biometría
  const authenticateWithBiometric = useCallback(async (): Promise<boolean> => {
    if (!window.isSecureContext) return false;

    try {
      // Simulación de WebAuthn
      trackEvent('biometric_auth_attempted', {});
      return true;
    } catch (e) {
      return false;
    }
  }, [trackEvent]);

  // [PRO 49] Almacenamiento encriptado de datos sensibles
  const saveEncryptedData = useCallback((key: string, data: any): void => {
    // En producción, usarías una librería como TweetNaCl.js
    const encrypted = btoa(JSON.stringify(data)); // Base64 encoding simple
    saveToLocalStorage(`encrypted_${key}`, encrypted);
    trackEvent('data_encrypted', {});
  }, [saveToLocalStorage, trackEvent]);

  // [PRO 50] Dashboard ejecutivo con KPIs
  const getExecutiveKPIs = useCallback((): any => {
    return {
      totalXP: stats.xpAccumulated,
      currentLevel: calculatePlayerLevel(),
      accuracy: calculateAccuracy(),
      completionRate: Math.round((currentStageIndex / (lesson?.stages.length || 1)) * 100),
      studyStreak: stats.streakCount,
      estimatedCompletion: predictCompletionTime(),
      learningPattern: identifyLearningPattern(),
      competencyLevel: assessCompetencyLevel()
    };
  }, [stats, calculatePlayerLevel, calculateAccuracy, currentStageIndex, lesson, predictCompletionTime, identifyLearningPattern, assessCompetencyLevel]);

  // ============================================================================
  // ==================== FUNCIONES NORMAL (25 NUEVAS) =========================
  // ============================================================================

  // [NORMAL 1] Cambiar vista (grid/list)
  const toggleViewMode = useCallback((): void => {
    setContentView(contentView === 'grid' ? 'list' : 'grid');
  }, [contentView]);

  // [NORMAL 2] Añadir bookmarks
  const addBookmark = useCallback((stageId: string): void => {
    setBookmarks(prev =>
      prev.includes(stageId)
        ? prev.filter(id => id !== stageId)
        : [...prev, stageId]
    );
  }, []);

  // [NORMAL 3] Cargar bookmarks guardados
  const loadSavedBookmarks = useCallback((): void => {
    const saved = loadFromLocalStorage(`bookmarks_${lesson?.id}`, []);
    setBookmarks(saved);
  }, [lesson, loadFromLocalStorage]);

  // [NORMAL 4] Guardar nota en etapa
  const addNoteToStage = useCallback((stageId: string, noteText: string): void => {
    setNotes(prev => ({ ...prev, [stageId]: noteText }));
    saveToLocalStorage(`notes_${lesson?.id}`, notes);
  }, [lesson, notes, saveToLocalStorage]);

  // [NORMAL 5] Filtrar por categoría
  const filterStagesByCategory = useCallback((category: string): void => {
    setFilterCategory(category === filterCategory ? null : category);
  }, [filterCategory]);

  // [NORMAL 6] Obtener estadísticas rápidas
  const getQuickStats = useCallback((): any => {
    return {
      correct: stats.correctAnswers,
      total: stats.totalQuestionsAnswered,
      accuracy: calculateAccuracy()
    };
  }, [stats, calculateAccuracy]);

  // [NORMAL 7] Reiniciar lección
  const restartLesson = useCallback((): void => {
    finishSubmittedRef.current = false;
    setCurrentStageIndex(0);
    setCurrentQuestionIndex(0);
    setStats({
      correctAnswers: 0,
      totalQuestionsAnswered: 0,
      xpAccumulated: 0,
      timeSpent: 0,
      accuracy: 0,
      streakCount: 0,
      perfectStages: 0,
      averageResponseTime: 0
    });
    setSeconds(0);
    setShowResults(false);
    setQuestionTranslation(null);
    setShowQuestionTranslation(false);
    setQuestionTranslateError(false);
    setLectureTranslation(null);
    setLectureTranslateError(false);
    resetLessonTranslationsUsed(currentLessonIdStr, activeLanguage);
    setTranslationsUsed(0);
  }, [currentLessonIdStr, activeLanguage]);

  // [NORMAL 8] Omitir pregunta
  const skipQuestion = useCallback((): void => {
    setSkipCount(prev => prev + 1);
    trackEvent('question_skipped', { questionIndex: currentQuestionIndex });
    nextQuestionOrStage();
  }, [currentQuestionIndex, trackEvent]);

  // [NORMAL 9] Obtener pista
  const requestHint = useCallback((question: QuizQuestion): string => {
    setHintsUsed(prev => prev + 1);
    trackEvent('hint_requested', { questionIndex: currentQuestionIndex });
    return getIntelligentHint(question);
  }, [currentQuestionIndex, trackEvent, getIntelligentHint]);

  // [NORMAL 10] Pausar lección
  const pauseLesson = useCallback((): void => {
    setIsActive(!isActive);
    trackEvent(isActive ? 'lesson_paused' : 'lesson_resumed', {});
  }, [isActive, trackEvent]);

  // [NORMAL 11] Obtener lista de preguntas respondidas
  const getAnsweredQuestions = useCallback((): any[] => {
    return answerHistory.map(answer => ({
      ...answer,
      correct: answer.isCorrect
    }));
  }, [answerHistory]);

  // [NORMAL 12] Mostrar resumen por etapa
  const getStagesSummary = useCallback((): any[] => {
    return lesson?.stages.map((stage, idx) => ({
      stageName: stage.title,
      questionCount: stage.questions?.length || 0,
      completed: idx <= currentStageIndex
    })) || [];
  }, [lesson, currentStageIndex]);

  // [NORMAL 13] Cambiar velocidad de reproducción
  const setPlaybackSpeedValue = useCallback((speed: number): void => {
    setPlaybackSpeed(Math.max(0.5, Math.min(2, speed)));
  }, []);

  // [NORMAL 14] Alternar subtítulos
  const toggleSubtitles = useCallback((): void => {
    setSubtitlesEnabled(!subtitlesEnabled);
  }, [subtitlesEnabled]);

  // [NORMAL 15] Alternar sonido
  const toggleSound = useCallback((): void => {
    setSoundEnabled(!soundEnabled);
    stopSpeech();
  }, [soundEnabled, stopSpeech]);

  // [NORMAL 16] Obtener tiempo total gastado
  const getTotalTimeSpent = useCallback((): string => {
    return formatTime(seconds);
  }, [seconds, formatTime]);

  // [NORMAL 17] Mostrar retroalimentación visual
  const showVisualFeedback = useCallback((isCorrect: boolean): void => {
    trackEvent('visual_feedback_shown', { isCorrect });
  }, [trackEvent]);

  // [NORMAL 18] Reproducción de video de explicación
  const playExplanationVideo = useCallback((videoId: string): void => {
    trackEvent('explanation_video_played', { videoId });
    // Reproduciendo
  }, [trackEvent]);

  // [NORMAL 19] Limpiar datos locales
  const clearLocalData = useCallback((): void => {
    setAnswerHistory([]);
    setNotes({});
    setBookmarks([]);
    trackEvent('local_data_cleared', {});
  }, [trackEvent]);

  // [NORMAL 20] Obtener progreso en porcentaje
  const getProgressPercentage = useCallback((): number => {
    if (!lesson) return 0;
    
    // 1. Calcular total de pasos en toda la lección
    let total = 0;
    for (const stage of lesson.stages) {
      if (stage.type === 'theory' && stage.parts) {
        total += stage.parts.length;
      } else if (stage.type === 'pairing_drill') {
        total += 1;
      } else if (['quiz', 'gamified_quiz', 'quiz_choice', 'fill_input', 'listening_match'].includes(stage.type) && stage.questions) {
        total += stage.questions.length;
      } else {
        total += 1;
      }
    }
    
    if (total === 0) return 0;
    
    // 2. Calcular pasos completados hasta el momento actual
    let current = 0;
    for (let i = 0; i < currentStageIndex; i++) {
      const stage = lesson.stages[i];
      if (stage.type === 'theory' && stage.parts) {
        current += stage.parts.length;
      } else if (stage.type === 'pairing_drill') {
        current += 1;
      } else if (['quiz', 'gamified_quiz', 'quiz_choice', 'fill_input', 'listening_match'].includes(stage.type) && stage.questions) {
        current += stage.questions.length;
      } else {
        current += 1;
      }
    }
    
    // Añadir progreso de la etapa actual
    const currentStage = lesson.stages[currentStageIndex];
    if (currentStage) {
      if (currentStage.type === 'theory') {
        current += lecturePartIndex;
      } else if (currentStage.type === 'pairing_drill') {
        const totalPairs = (currentStage as any).pairs?.length || 1;
        current += matchedPairs.length / totalPairs;
      } else if (['quiz', 'gamified_quiz', 'quiz_choice', 'fill_input', 'listening_match'].includes(currentStage.type) && currentStage.questions) {
        current += currentQuestionIndex;
      }
    }
    
    return Math.round((current / total) * 100);
  }, [lesson, currentStageIndex, lecturePartIndex, currentQuestionIndex, matchedPairs.length]);

  // [NORMAL 21] Validar entrada de usuario
  const validateUserInput = useCallback((input: string): { valid: boolean; message: string } => {
    if (!input || input.trim().length === 0) {
      return { valid: false, message: 'La respuesta no puede estar vacía' };
    }
    if (input.length > 500) {
      return { valid: false, message: 'La respuesta es muy larga' };
    }
    return { valid: true, message: 'Validación exitosa' };
  }, []);

  // [NORMAL 22] Obtener categorías disponibles
  const getAvailableCategories = useCallback((): string[] => {
    const categories = new Set<string>();
    lesson?.stages.forEach(stage => {
      stage.tags?.forEach(tag => categories.add(tag));
    });
    return Array.from(categories);
  }, [lesson]);

  // [NORMAL 23] Reproducir sonido de éxito/error
  const playFeedbackSound = useCallback((isCorrect: boolean): void => {
    const sound = isCorrect ? 'success' : 'error';
    trackEvent('feedback_sound_played', { sound });
  }, [trackEvent]);

  // [NORMAL 24] Obtener sugerencia rápida
  const getQuickTip = useCallback((): string => {
    const tips = [
      '💡 Lee la pregunta cuidadosamente',
      '🎧 Escucha la pronunciación',
      '📝 Escribe respuestas completas',
      '⏱️ No te apures, tienes tiempo',
      '🔄 Revisa tu respuesta antes de enviar'
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  }, []);

  // [NORMAL 25] Exportar notas como texto
  const exportNotesAsText = useCallback((): string => {
    let notesText = `NOTAS DE: ${lesson?.title}\n`;
    notesText += `Generado: ${new Date().toLocaleString()}\n\n`;

    Object.entries(notes).forEach(([stageId, noteText]) => {
      notesText += `--- Nota para etapa ${stageId} ---\n${noteText}\n\n`;
    });

    return notesText;
  }, [lesson, notes]);

  // ============================================================================
  // ==================== EFECTO PARA CRONÓMETRO ==============================
  // ============================================================================

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(s => {
          if (timeMode !== 'basic' || isSimulator || isCertExam) {
            if (s <= 1) {
              clearInterval(interval);
              finishLesson(); // Finalizar examen al agotarse el tiempo
              return 0;
            }
            return s - 1;
          } else {
            return s + 1;
          }
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeMode, isSimulator, isCertExam]);

  // ============================================================================
  // ==================== EFECTO PARA CARGA DE LECCIÓN =======================
  // ============================================================================


  useEffect(() => {
    const initLesson = async () => {
      try {
        const lessonId = params?.lessonId as string;
        if (!lessonId) throw new Error("ID inválido");

        const isSim = ['toeic_listening', 'toeic_reading', 'toeic_mock', 'toefl_mock', 'ielts_mock'].includes(lessonId.toLowerCase()) ||
                      ['toeic_listening_v', 'toeic_reading_v', 'toeic_mock_v', 'toefl_mock_v', 'ielts_mock_v'].some(prefix => lessonId.toLowerCase().startsWith(prefix));
        if (isSim) {
          // Protection check
          if (userTier !== 'executive') {
            setError("Los simuladores oficiales de preparación (TOEIC, TOEFL, IELTS) son exclusivos de OnixLingo EXECUTIVE. Actualiza tu suscripción para acceder.");
            setLoading(false);
            return;
          }

          // Start or resume exam session on backend
          try {
            const startRes = await apiClient.post(`/progress/exam/${lessonId}/start`);
            if (startRes.data?.remaining_seconds) {
              setSeconds(startRes.data.remaining_seconds);
            }
          } catch (startErr: any) {
            setError(startErr.response?.data?.detail || "No se pudo iniciar la sesión del simulador de examen.");
            setLoading(false);
            return;
          }
        }

        const { data } = await apiClient.get(`/lessons/${lessonId}?lang=${activeLanguage}`);

        const normalizedStages = data.stages.map((s: any) => {
          if (s.type === 'lecture' && s.content && !s.parts) {
            s.parts = [{ visual: s.content.visual || s.content.text, audio: s.content.audio || "" }];
          }
          if ((s.type === 'gamified_quiz' || s.type === 'quiz') && s.content?.questions && !s.questions) {
            s.questions = s.content.questions;
          }
          return s;
        });

        data.stages = normalizedStages;
        setLesson(data);

        // estas llamadas NO deben meter dependencias nuevas:
        if (!isSim) {
          const savedSession = loadFromLocalStorage(`session_${lessonId}`, null);
          const hasRealSavedProgress = Boolean(
            savedSession &&
            ((savedSession.currentStageIndex ?? 0) > 0 ||
              (savedSession.currentQuestionIndex ?? 0) > 0 ||
              (Array.isArray(savedSession.answerHistory) && savedSession.answerHistory.length > 0))
          );
          if (savedSession && hasRealSavedProgress && Date.now() - savedSession.timestamp < 24 * 60 * 60 * 1000) {
            setPendingResumeState(savedSession);
            setShowResumePrompt(true);
          } else if (savedSession) {
            try { localStorage.removeItem(`session_${lessonId}`); } catch {}
          }
        }
        loadSavedBookmarks();       // useCallback
      } catch (err: any) {
        setError(err.message || "No se pudo cargar la lección");
      } finally {
        setLoading(false);
      }
    };

    initLesson();
    // 👇 IMPORTANTE: sin lesson?.id ni otras refs inestables
  }, [params?.lessonId, isPro, activeLanguage, userTier]);

  // ============================================================================
  // ==================== EFECTO PARA INSTRUCCIONES EN ESPAÑOL (VOZ AVATAR) ====
  // ============================================================================

  useEffect(() => {
    if (!lesson || isSimulator) return;
    const stage = lesson.stages[currentStageIndex];
    if (!stage) return;

    if (stage.type === "lecture" || stage.type === "theory") {
      const part = stage.parts ? stage.parts[lecturePartIndex] : null;
      if (part && part.visual) {
        const timer = setTimeout(() => {
          // Solicitamos traducción y lectura por el avatar de la explicación técnica completa
          speakText(part.visual, 0.95, "es", "es");
        }, 700);
        return () => clearTimeout(timer);
      }
    } else {
      let instruction = "";

      if (stage.type === "quiz") {
        if (currentQuestionIndex === 0) {
          instruction = `Comenzamos la sección de comprensión ejecutiva. Responde las siguientes quince preguntas con el vocabulario estratégico.`;
        }
      } else if (stage.type === "gamified_quiz") {
        if (currentQuestionIndex === 0) {
          instruction = `Iniciamos los ejercicios de sintaxis y estructura. Reordena las frases y completa los textos con precisión formal.`;
        }
      } else if (stage.type === "pairing_drill") {
        instruction = `Empareja las palabras del vocabulario clave en inglés con su traducción correspondiente en francés.`;
      }

      if (instruction) {
        const timer = setTimeout(() => {
          speakText(instruction, 0.95, "es");
        }, 700);
        return () => clearTimeout(timer);
      }
    }
  }, [currentStageIndex, lecturePartIndex, currentQuestionIndex, lesson, speakText]);

  // ============================================================================
  // ==================== EFECTO PARA INICIALIZAR PREGUNTA ====================
  // ============================================================================

  useEffect(() => {
    if (!lesson) return;
    const stage = lesson.stages[currentStageIndex];
    if (stage?.questions) {
      const q = stage.questions[currentQuestionIndex];
      if (q.type === 'order_sentence' && q.parts) {
        setWordPool([...q.parts]);
        setSentenceBuilder([]);
      }
      setTextInput('');
      setSelectedOption(null);
      setFeedback(null);
      setResponseStartTime(Date.now());
    }
  }, [currentStageIndex, currentQuestionIndex, lesson]);

  // ============================================================================
  // ==================== EFECTO PARA PAIRING DRILL ===========================
  // ============================================================================

  useEffect(() => {
    if (!lesson) return;
    const stage = lesson.stages[currentStageIndex];
    if (stage?.type === 'pairing_drill') {
      const pairs = (stage as any).pairs || [];
      const leftItems = pairs.map((p: any) => ({ id: p.id, word: p.en || p.source }));
      const rightItems = pairs.map((p: any) => ({ id: p.id, word: p.es || p.fr || p.target }));
      
      setShuffledLeft([...leftItems].sort(() => Math.random() - 0.5));
      setShuffledRight([...rightItems].sort(() => Math.random() - 0.5));
      setSelectedLeft(null);
      setSelectedRight(null);
      setMatchedPairs([]);
    }
  }, [currentStageIndex, lesson]);

  // ============================================================================
  // ==================== FUNCIÓN FINALIZAR LECCIÓN (CONECTADA) =================
  // ============================================================================

  const finishLesson = async () => {
    if (finishSubmittedRef.current) return;
    finishSubmittedRef.current = true;
    setIsActive(false);
    setIsSaving(true);

    // Consume 20% de energía si es plan gratuito
    const { consumeEnergy, userTier } = useUIStore.getState();
    if (userTier === 'free') {
      consumeEnergy(20);
    }

    // Calcular métricas finales
    const accuracy = stats.totalQuestionsAnswered > 0
      ? Math.round((stats.correctAnswers / stats.totalQuestionsAnswered) * 100)
      : 0;

    const baseXP = lesson?.total_xp || 100;
    const totalXP = baseXP + stats.xpAccumulated; // XP total ganado en esta sesión

    // 1. Calcular total de preguntas reales
    const totalQuestions = lesson?.stages.reduce((acc, stage) =>
      acc + (stage.questions ? stage.questions.length : 1), 0) || 1;

    const payload = {
      lesson_id: lesson?.id,
      lesson_type: lessonType,
      current_step: totalQuestions, // Enviamos que completó todo
      total_steps: totalQuestions,
      score: accuracy,
      stars: accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1,
      language: activeLanguage,
      user_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };

    try {
      if (isSimulator) {
        try {
          await apiClient.post(`/progress/exam/${lesson?.id}/submit?score=${accuracy}`);
        } catch (exSubmitErr) {
          console.error("Error submitting exam to backend:", exSubmitErr);
        }
      }
      // LLAMADA AL BACKEND PARA GUARDAR Y DESBLOQUEAR
      await apiClient.post('/progress/complete', payload);
      // Progreso guardado

      // 2. GUARDADO LOCAL (FALLBACK Y UI RAPIDA)
      const progress: UserProgress = {
        userId,
        lessonId: lesson?.id || '',
        completedAt: new Date().toISOString(),
        score: accuracy,
        xpEarned: totalXP,
        timeSpent: seconds,
        answers: answerHistory,
        difficulty: lesson?.difficulty || 'medium'
      };

      saveToLocalStorage(`progress_${lesson?.id}`, progress);

      // Limpiar sesión guardada ya que se terminó la lección
      try {
        localStorage.removeItem(`session_${lesson?.id}`);
      } catch(e){}
      resetLessonTranslationsUsed(lesson?.id || currentLessonIdStr, activeLanguage);

    } catch (error) {
      // Error crítico manejado
    } finally {
      setIsSaving(false);
      setShowResults(true); // Muestra la pantalla de "Lección Completada"
    }
  };


  // ============================================================================
  // ==================== FUNCIÓN SIGUIENTE ETAPA ============================
  // ============================================================================

  const recordLectureStageKeywords = useCallback(() => {
    if (!lesson || isSimulator) return;
    const stg = lesson.stages[currentStageIndex];
    if (!stg || (stg.type !== 'lecture' && stg.type !== 'theory') || !stg.parts) return;
    const keywords = stg.parts.flatMap((p: any) => extractLectureKeywords(p?.visual || ''));
    if (keywords.length > 0) {
      recordPracticedWords(
        keywords.map((kw) => ({
          word: kw,
          lang: activeLanguage,
          level: lesson.level,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
        }))
      );
      setUsedWords(getRegisteredWords(activeLanguage));
    }
  }, [lesson, isSimulator, currentStageIndex, activeLanguage]);

  const nextStage = () => {
    if (!lesson) return;
    recordLectureStageKeywords();
    setQuestionTranslation(null);
    setShowQuestionTranslation(false);
    setQuestionTranslateError(false);
    setLectureTranslation(null);
    setLectureTranslateError(false);
    if (currentStageIndex < lesson.stages.length - 1) {
      setCurrentStageIndex(prev => prev + 1);
      setCurrentQuestionIndex(0);
      setLecturePartIndex(0);
    } else {
      finishLesson();
    }
  };

  // ============================================================================
  // ==================== FUNCIÓN SIGUIENTE PREGUNTA ==========================
  // ============================================================================

  const nextQuestionOrStage = () => {
    setFeedback(null);
    setQuestionTranslation(null);
    setShowQuestionTranslation(false);
    setQuestionTranslateError(false);
    setGesture('idle'); // Restablecemos el gesto del avatar a reposo
    if (lesson?.stages[currentStageIndex].questions && currentQuestionIndex < (lesson.stages[currentStageIndex].questions!.length - 1)) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      nextStage();
    }
  };

  // ============================================================================
  // ==================== FUNCIÓN MANEJAR PALABRAS ============================
  // ============================================================================

  const handleWordClick = (word: string, index: number, fromPool: boolean) => {
    if (feedback) return;
    if (fromPool) {
      const newPool = [...wordPool];
      newPool.splice(index, 1);
      setWordPool(newPool);
      setSentenceBuilder([...sentenceBuilder, word]);
    } else {
      const newBuilder = [...sentenceBuilder];
      newBuilder.splice(index, 1);
      setSentenceBuilder(newBuilder);
      setWordPool([...wordPool, word]);
    }
  };

  // ============================================================================
  // ==================== FUNCIÓN VALIDAR RESPUESTA ===========================
  // ============================================================================

  const validateAnswer = (question: QuizQuestion) => {
    let isCorrect = false;
    const clean = (str: string) => (str ? str.trim() : "");

    // Tiempo de respuesta en segundos
    const responseTime = responseStartTime
      ? Math.floor((Date.now() - responseStartTime) / 1000)
      : 0;

    // --- 1. LÓGICA DE CORRECCIÓN ---
    if (
      question.type === "quiz_choice" ||
      question.type === "listening_match" ||
      (!question.type && question.options)
    ) {
      isCorrect =
        normalizeText(selectedOption || "") ===
        normalizeText(question.correct_answer || "");
    } else if (question.type === "fill_input") {
      const answers = question.correct_answers || [question.correct_answer || ""];
      isCorrect = answers.some(
        (ans) => normalizeText(ans) === normalizeText(textInput)
      );
    } else if (question.type === "order_sentence") {
      if (question.correct_order) {
        isCorrect =
          JSON.stringify(sentenceBuilder) ===
          JSON.stringify(question.correct_order);
      } else {
        isCorrect =
          normalizeText(sentenceBuilder.join(" ")) ===
          normalizeText(question.correct_answer || "");
      }
    }

    // --- 2. CÁLCULO DE XP ---
    const xpGained = isPro
      ? calculateAdvancedXP(isCorrect, question.difficulty || "medium", responseTime)
      : isCorrect
        ? 10
        : 0;

    // --- 3. ACTUALIZAR ESTADÍSTICAS ---
    setStats((prev) => ({
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
      totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
      xpAccumulated: prev.xpAccumulated + xpGained,
      timeSpent: prev.timeSpent + responseTime,
      // accuracy se recalcula después, pero si quieres aquí:
      accuracy:
        prev.totalQuestionsAnswered + 1 > 0
          ? Math.round(
            ((prev.correctAnswers + (isCorrect ? 1 : 0)) /
              (prev.totalQuestionsAnswered + 1)) *
            100
          )
          : 0,
      streakCount: isCorrect ? prev.streakCount + 1 : 0,
      perfectStages: prev.perfectStages,
      averageResponseTime:
        prev.totalQuestionsAnswered + 1 > 0
          ? Math.round(
            (prev.averageResponseTime * prev.totalQuestionsAnswered +
              responseTime) /
            (prev.totalQuestionsAnswered + 1)
          )
          : responseTime,
    }));

    // --- 4. GUARDAR EN HISTORIAL ---
    setAnswerHistory((prev) => [
      ...prev,
      {
        question: question.question,
        answer:
          selectedOption ||
          textInput ||
          sentenceBuilder.join(" "),
        correctAnswer:
          question.correct_answer ||
          (question.correct_order
            ? question.correct_order.join(" ")
            : ""),
        isCorrect,
        responseTime,
        difficulty: question.difficulty,
        category: question.category,
        type: question.type,
        explanation: question.explanation,
      },
    ]);

    if (!isSimulator) {
      const targetTerm =
        question.correct_answer ||
        question.correct_answers?.[0] ||
        (question.correct_order ? question.correct_order.join(' ') : '');
      if (targetTerm) {
        recordPracticedWords([{
          word: targetTerm,
          isMistake: !isCorrect,
          lang: activeLanguage,
          level: lesson?.level,
          lessonId: lesson?.id || String(params?.lessonId || ''),
          lessonTitle: lesson?.title,
        }]);
        setUsedWords(getRegisteredWords(activeLanguage));
      }
    }

    // --- 4.5 SIMULATOR BYPASS ---
    if (isSimulator) {
      if (isPro) {
        saveSessionState();
      }
      nextQuestionOrStage();
      return;
    }

    // --- 5. SETEAR FEEDBACK PARA MOSTRAR EN UI ---
    setFeedback({
      isCorrect,
      text: isCorrect ? "¡Excelente! 🎉" : "Respuesta Incorrecta",
      explanation: question.explanation,
      correctAnswer: isCorrect
        ? undefined
        : question.correct_answer ||
        (question.correct_order
          ? question.correct_order.join(" ")
          : ""),
      responseTime,
    });

    if (isCorrect) {
      setGesture('happy');
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#0f766e', '#d97706', '#0284c7', '#10b981'] // Paleta OnixLingo Premium (teal, amber, blue, emerald)
      });
    } else {
      setGesture('confused');
    }

    // --- 6. AUDIO OPCIONAL ---
    if (soundEnabled) {
      speakText(isCorrect ? "Correct!" : "Check the explanation.");
    }

    // --- 7. AUTO-SAVE SESIÓN EN PRO ---
    if (isPro) {
      saveSessionState();
    }
  };


  // ============================================================================
  // ==================== RENDERS CONDICIONALES ==============================
  // ============================================================================

  if (userTier === 'free' && energy < 20) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 p-6 relative overflow-hidden font-sans">
      <AnimatedMeshBackground className="absolute inset-0 z-[0] opacity-30 mix-blend-screen" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-[#D4AF37]/20"></div>
        
        <div className="bg-slate-50/80 border border-slate-800 p-6 md:p-10 max-w-md w-full shadow-2xl rounded-none text-center relative z-10 backdrop-blur-md">
          <div className="w-16 h-16 bg-[#D4AF37]/20/10 border border-teal-500/30 text-teal-400 flex items-center justify-center mx-auto mb-6">
            <Zap size={32} className="animate-pulse" />
          </div>
          <h2 className="text-xl font-serif font-black italic uppercase tracking-wider text-teal-400 mb-2">
            Energía Insuficiente
          </h2>
          <p className="text-[10px] text-black leading-relaxed mb-8 uppercase tracking-wider">
            Completar una lección normal consume 20% de energía. Tu energía actual es de {energy}%.
          </p>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => router.push('/dashboard/pricing')}
              className="w-full py-4 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/20 text-slate-900 font-black text-[9px] uppercase tracking-[0.2em] transition-all rounded-none shadow-none shadow-teal-600/30"
            >
              Subir a Pro / Executive
            </button>
            <button 
              onClick={() => router.push('/dashboard')}
              className="w-full py-3 border border-slate-700 bg-transparent text-black hover:text-slate-900 font-black text-[9px] uppercase tracking-[0.2em] transition-all rounded-none"
            >
              Volver al Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 font-bold animate-pulse">
      <Zap className="mr-3 animate-spin" /> Cargando Lección...
    </div>
  );

  if (isSaving) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 font-bold">
      <Save className="animate-bounce mr-2" /> Guardando Progreso...
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-10 bg-white">
      <AlertTriangle size={48} className="text-[#D4AF37] mb-4" />
      <h2 className="text-xl font-bold text-slate-900 mb-2">Error de Conexión</h2>
      <p className="text-black mb-4 text-center">{error}</p>
      <button onClick={() => window.location.reload()} className="bg-[#D4AF37]/20 text-slate-900 px-6 py-2 rounded-none font-bold">
        Reintentar
      </button>
    </div>
  );

  if (showResults) {
    const finalAccuracy = stats.totalQuestionsAnswered > 0
      ? Math.round((stats.correctAnswers / stats.totalQuestionsAnswered) * 100)
      : 0;
    const finalXP = (lesson?.total_xp || 100) + stats.xpAccumulated;

    return (
      <LessonComplete
        xpEarned={finalXP}
        accuracy={finalAccuracy}
        lessonId={lesson?.id || ''}
        lessonType={lessonType as any}
        totalSteps={lesson?.stages.length || 1}
        onRetry={restartLesson}
        onExit={handleExit}
        answerHistory={answerHistory}
        completionMessage={lesson?.completion_message}
        lessonTitle={lesson?.title}
        skipSave={true}
        isCertificationExam={isSimulator || isCertExam}
      />
    );
  }

  const currentStage = lesson?.stages[currentStageIndex];
  if (!currentStage) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-10 bg-white text-slate-900">
      <AlertTriangle size={48} className="text-[#D4AF37] mb-4" />
      <h2 className="text-xl font-bold text-slate-900 mb-2">La lección está vacía</h2>
      <p className="text-black mb-4 text-center">No se encontraron etapas (stages) para esta lección o el backend devolvió datos incompletos.</p>
      <div className="bg-white p-4 rounded text-xs font-mono w-full max-w-2xl overflow-auto text-left mb-6 max-h-64">
        {JSON.stringify(lesson, null, 2)}
      </div>
      <button onClick={() => window.location.reload()} className="bg-[#D4AF37]/20 text-slate-900 px-6 py-2 rounded-none font-bold">
        Volver a intentar
      </button>
    </div>
  );

  // ============================================================================
  // ==================== RENDER PRINCIPAL ====================================
  // ============================================================================

  const usedWordsPanel = !isSimulator ? (
    <div className="mt-1.5 p-1.5 sm:p-2 rounded-xl border border-slate-200 border-l-[3px] border-l-amber-500 bg-gradient-to-r from-amber-50/45 via-white to-white shadow-xs space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="w-5 h-5 rounded-md bg-amber-100 border border-amber-300/80 text-amber-800 flex items-center justify-center shrink-0">
            <NotebookPen size={11} />
          </div>
          <span className="text-[10.5px] font-black uppercase tracking-wide text-slate-900 leading-none truncate">
            Palabras usadas
          </span>
          <span className="text-[9px] font-black px-1.5 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-800 shrink-0 leading-none">
            {usedWords.length}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setFocusedWordKey(null);
            setShowNotebookModal(true);
          }}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-400/90 hover:bg-amber-400 border border-amber-500/70 text-black text-[9.5px] font-black uppercase tracking-wider transition-colors shrink-0 shadow-2xs"
        >
          <NotebookPen size={10} />
          <span>Abrir Libreta</span>
        </button>
      </div>
      {usedWords.length > 0 ? (
        <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-100">
          {usedWords.slice(0, 8).map((w) => (
            <button
              key={w.key}
              type="button"
              onClick={() => {
                setFocusedWordKey(w.key);
                setShowNotebookModal(true);
              }}
              title={w.note ? `${w.note} · Toca para abrir en libreta` : 'Toca para abrir en tu libreta'}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border border-slate-200 bg-white hover:bg-amber-50 hover:border-amber-300 text-[11px] font-bold text-slate-900 transition-colors shadow-2xs"
            >
              <span>{w.word}</span>
              {w.note && (
                <span className="text-[8.5px] font-black text-amber-800 bg-amber-100 px-1 rounded">Nota</span>
              )}
              <span className="text-[8.5px] font-black font-mono text-blue-700 bg-blue-50 border border-blue-200/80 px-1 rounded">
                ×{w.uses}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-[10px] font-medium text-black pt-1 border-t border-slate-100">
          Las palabras que practiques aparecerán aquí automáticamente.
        </p>
      )}
    </div>
  ) : null;

  return (
    <MiniVortexTransition>
    <div className={`h-[100dvh] overflow-hidden flex flex-col transition-colors duration-500 bg-white text-slate-900`} style={{ fontSize: `${fontSize}px` }}>

      {/* HEADER */}
      {isPro ? (
        <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 px-2.5 sm:px-6 py-2 flex items-center justify-between gap-2.5 sticky top-0 z-20">
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              onClick={handleExit}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all shrink-0"
            >
              <X size={14} />
              <span>Atrás</span>
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="hidden sm:inline-flex px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            >
              Inicio
            </button>
          </div>

          <div className="flex-1 min-w-0 max-w-md space-y-1">
            <div className="flex items-center justify-between gap-2 text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider">
              <span className="text-amber-800 whitespace-nowrap">
                Fase {currentStageIndex + 1}/{lesson?.stages.length || 1}
              </span>
              <div className="flex items-center gap-2 text-black font-mono">
                <span>{stats.totalQuestionsAnswered > 0 ? `${calculateAccuracy()}% prec.` : `${stats.correctAnswers} aciertos`}</span>
                <span className="text-amber-700">+{stats.xpAccumulated} XP</span>
                <span className="text-blue-700">{getProgressPercentage()}%</span>
              </div>
            </div>
            <div className="w-full h-2 bg-slate-200/90 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-yellow-500 to-blue-600 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(4, getProgressPercentage())}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className={`flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-lg border transition-colors duration-300 ${timeMode !== 'basic' && seconds < 60 ? 'bg-rose-50 border-rose-300 animate-pulse' : 'bg-slate-50 border-slate-200'}`}>
              <Clock size={12} className={timeMode !== 'basic' && seconds < 60 ? 'text-rose-600' : 'text-amber-700'} />
              <span className={`font-mono text-xs sm:text-sm font-black tracking-wider ${timeMode !== 'basic' && seconds < 60 ? 'text-rose-700' : 'text-slate-900'}`}>{formatTime(seconds)}</span>
            </div>
            <button onClick={() => setShowSettings(!showSettings)} className="p-1.5 hover:bg-slate-100 rounded-lg border border-transparent hover:border-slate-200 text-black hover:text-slate-900">
              <Settings size={16} />
            </button>
          </div>
        </header>
      ) : (
        <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 px-2.5 sm:px-6 py-2 flex items-center justify-between gap-2.5 sticky top-0 z-20">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleExit}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black text-[11px] font-black uppercase tracking-wider transition-colors"
            >
              <X size={13} />
              <span>Atrás</span>
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="hidden sm:inline-flex px-2 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-[11px] font-black uppercase tracking-wider transition-colors"
            >
              Inicio
            </button>
            {userTier === 'free' && (
              <div className="flex items-center">
                {/* Cuerpo de la Batería */}
                <div className="relative w-11 h-4 bg-slate-50 rounded-[4px] border border-slate-700 p-0.5 flex items-center shadow-[inset_0_1.5px_4px_rgba(0,0,0,0.8)] overflow-hidden">
                  <div 
                    className={`h-full rounded-[2px] transition-all duration-500 ${
                      energy > 50 
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]' 
                        : energy > 20 
                          ? 'bg-gradient-to-r from-amber-500 to-yellow-400 shadow-[0_0_10px_rgba(245,158,11,0.5)]' 
                          : 'bg-gradient-to-r from-rose-600 to-rose-400 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.6)]'
                    }`}
                    style={{ width: `${energy}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-slate-900 font-mono leading-none tracking-wider drop-shadow-[0_1.5px_2px_rgba(0,0,0,1)]">
                    {energy}%
                  </span>
                </div>
                {/* Polo Positivo */}
                <div className="w-[2px] h-2 bg-slate-700 rounded-r-[1.5px] -ml-[1px] shadow-none shrink-0" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 max-w-md space-y-1">
            <div className="flex items-center justify-between gap-2 text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider">
              <span className="text-black whitespace-nowrap">
                Fase {currentStageIndex + 1}/{lesson?.stages.length || 1}
              </span>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-black">
                  {stats.totalQuestionsAnswered > 0 ? `${calculateAccuracy()}%` : `${stats.correctAnswers} ✓`}
                </span>
                <span className="text-amber-700">+{stats.xpAccumulated} XP</span>
                <span className="text-blue-700">{getProgressPercentage()}%</span>
              </div>
            </div>
            <div className="w-full h-2 bg-slate-200/90 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-sky-500 to-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(4, getProgressPercentage())}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {timeMode !== 'basic' && (
              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border transition-colors ${seconds < 60 ? 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse' : 'bg-slate-50 border-slate-200 text-black'}`}>
                <Clock size={11} />
                <span className="font-mono text-[10px] font-black">{formatTime(seconds)}</span>
              </div>
            )}
            <span className="font-black text-slate-900 hidden sm:block truncate max-w-[140px] text-right text-[10px] uppercase tracking-wider">{lesson?.title}</span>
          </div>
        </header>
      )}

      {/* SETTINGS MODAL PRO (~20% más compacto, colores nítidos y funciones reales) */}
      {isPro && showSettings && (
        <div
          className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center z-50 p-3"
          onClick={() => setShowSettings(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-2xl p-4 max-w-[336px] w-full shadow-2xl space-y-3"
          >
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-[9.5px] font-black uppercase tracking-wider">
                  PRO
                </span>
                <h2 className="text-[15px] font-black text-black tracking-tight">Configuración PRO</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-black flex items-center justify-center transition-colors"
                aria-label="Cerrar configuración"
              >
                <X size={15} />
              </button>
            </div>

            {/* Controles de audio y lectura */}
            <div className="space-y-2">
              <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11.5px] font-black text-black">Velocidad de audio</label>
                  <span className="text-[11px] font-black font-mono px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800">
                    {playbackSpeed}x
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.25"
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeedValue(parseFloat(e.target.value))}
                  className="w-full h-1.5 accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11.5px] font-black text-black">Tamaño de texto</label>
                  <span className="text-[11px] font-black font-mono px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800">
                    {fontSize}px
                  </span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="24"
                  value={fontSize}
                  onChange={(e) => setFontSize(parseInt(e.target.value))}
                  className="w-full h-1.5 accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Interruptores funcionales en cuadrícula compacta */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => toggleSound()}
                className={`py-2 px-2.5 rounded-xl border flex items-center justify-between gap-1.5 text-left transition-colors ${
                  soundEnabled
                    ? 'bg-emerald-50 border-emerald-300 text-black'
                    : 'bg-slate-100 border-slate-300 text-black'
                }`}
              >
                <span className="flex items-center gap-1.5 text-[11.5px] font-black">
                  {soundEnabled ? <Volume2 size={14} className="text-emerald-700 shrink-0" /> : <MicOff size={14} className="text-rose-700 shrink-0" />}
                  Sonido
                </span>
                <span className={`text-[9.5px] font-black uppercase ${soundEnabled ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {soundEnabled ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleSubtitles()}
                className={`py-2 px-2.5 rounded-xl border flex items-center justify-between gap-1.5 text-left transition-colors ${
                  subtitlesEnabled
                    ? 'bg-blue-50 border-blue-300 text-black'
                    : 'bg-slate-100 border-slate-300 text-black'
                }`}
              >
                <span className="flex items-center gap-1.5 text-[11.5px] font-black">
                  {subtitlesEnabled ? <Eye size={14} className="text-blue-700 shrink-0" /> : <EyeOff size={14} className="text-black shrink-0" />}
                  Subtítulos
                </span>
                <span className={`text-[9.5px] font-black uppercase ${subtitlesEnabled ? 'text-blue-700' : 'text-black'}`}>
                  {subtitlesEnabled ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowAnalytics(!showAnalytics)}
                className={`py-2 px-2.5 rounded-xl border flex items-center justify-between gap-1.5 text-left transition-colors ${
                  showAnalytics
                    ? 'bg-indigo-50 border-indigo-300 text-black'
                    : 'bg-slate-100 border-slate-300 text-black'
                }`}
              >
                <span className="flex items-center gap-1.5 text-[11.5px] font-black">
                  <BarChart3 size={14} className={showAnalytics ? 'text-indigo-700 shrink-0' : 'text-black shrink-0'} />
                  Analítica
                </span>
                <span className={`text-[9.5px] font-black uppercase ${showAnalytics ? 'text-indigo-700' : 'text-black'}`}>
                  {showAnalytics ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => enableAccessibilityMode()}
                className={`py-2 px-2.5 rounded-xl border flex items-center justify-between gap-1.5 text-left transition-colors ${
                  accessibilityMode
                    ? 'bg-amber-50 border-amber-400 text-black'
                    : 'bg-slate-100 border-slate-300 text-black'
                }`}
              >
                <span className="flex items-center gap-1.5 text-[11.5px] font-black">
                  <Check size={14} className={accessibilityMode ? 'text-amber-700 shrink-0' : 'text-black shrink-0'} />
                  Accesible
                </span>
                <span className={`text-[9.5px] font-black uppercase ${accessibilityMode ? 'text-amber-700' : 'text-black'}`}>
                  {accessibilityMode ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>

            {/* Panel en vivo cuando Analítica está activa */}
            {showAnalytics && (
              <div className="bg-indigo-50/80 border border-indigo-200 rounded-xl p-2.5 space-y-1.5">
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="bg-white rounded-lg border border-indigo-100 py-1 px-1.5">
                    <div className="text-[9px] font-black uppercase text-black">Precisión</div>
                    <div className="text-[12px] font-black text-emerald-700 font-mono">{calculateAccuracy()}%</div>
                  </div>
                  <div className="bg-white rounded-lg border border-indigo-100 py-1 px-1.5">
                    <div className="text-[9px] font-black uppercase text-black">Aciertos</div>
                    <div className="text-[12px] font-black text-blue-700 font-mono">
                      {stats.correctAnswers}/{stats.totalQuestionsAnswered}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-indigo-100 py-1 px-1.5">
                    <div className="text-[9px] font-black uppercase text-black">Mérito XP</div>
                    <div className="text-[12px] font-black text-amber-700 font-mono">+{stats.xpAccumulated}</div>
                  </div>
                </div>
                <p className="text-[10.5px] font-bold text-black leading-snug">
                  {getPersonalizedRecommendations()[0] || `Ritmo estable · Tiempo: ${formatTime(seconds)}`}
                </p>
              </div>
            )}

            <button
              type="button"
              disabled={exportingPdf}
              onClick={() => exportReportPDF()}
              className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-black text-[12px] uppercase tracking-wide flex items-center gap-1.5 justify-center transition-colors shadow-xs"
            >
              {exportingPdf ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              <span>{exportingPdf ? 'Generando PDF...' : 'Exportar reporte PDF'}</span>
            </button>
          </div>
        </div>
      )}

      {/* DIÁLOGO INTERACTIVO PARA RETOMAR SESIÓN GUARDADA */}
      {showResumePrompt && pendingResumeState && (
        <div className="fixed inset-0 bg-white/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white border-2 border-amber-950 p-6 md:p-8 max-w-md w-full shadow-2xl text-center rounded-none relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-amber-700" />
            <div className="flex justify-center mb-4 text-amber-700">
              <Sparkles size={40} className="animate-pulse" />
            </div>
            <h3 className="text-[18px] font-serif font-black italic uppercase tracking-wider text-amber-800 mb-2.5">¿Deseas retomar tu intento?</h3>
            <p className="text-[14px] font-medium text-black leading-relaxed mb-6">
              Hemos detectado un progreso guardado del <span className="text-black font-mono font-black">{new Date(pendingResumeState.timestamp).toLocaleDateString()}</span>. ¿Prefieres reanudar tu lección desde la etapa donde estabas o comenzar uno nuevo de cero?
            </p>
            <div className="flex flex-col gap-2.5">
              <button 
                onClick={() => {
                  setCurrentStageIndex(pendingResumeState.currentStageIndex);
                  setCurrentQuestionIndex(pendingResumeState.currentQuestionIndex);
                  setStats(pendingResumeState.stats);
                  setAnswerHistory(pendingResumeState.answerHistory);
                  if (Array.isArray(pendingResumeState.answerHistory) && pendingResumeState.answerHistory.length > 0) {
                    const backfilled = pendingResumeState.answerHistory
                      .map((item: any) => item?.correctAnswer)
                      .filter(Boolean)
                      .map((term: string) => ({
                        word: term,
                        lang: activeLanguage,
                        level: lesson?.level,
                        lessonId: lesson?.id || String(params?.lessonId || ''),
                        lessonTitle: lesson?.title,
                      }));
                    if (backfilled.length > 0) {
                      recordPracticedWords(backfilled);
                      setUsedWords(getRegisteredWords(activeLanguage));
                    }
                  }
                  setShowResumePrompt(false);
                }} 
                className="w-full py-3 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/45 border border-amber-700/40 text-black font-black text-[14px] uppercase tracking-widest transition-all rounded-none flex items-center justify-center gap-1.5"
              >
                SÍ, REANUDAR LECCIÓN <ChevronRight size={16} />
              </button>
              <button 
                onClick={() => {
                  localStorage.removeItem(`session_${params.lessonId}`);
                  if (typeof window !== 'undefined') {
                    removePausedLesson(`${window.location.pathname}${window.location.search}`);
                  }
                  setSeconds(initialSeconds);
                  setShowResumePrompt(false);
                }} 
                className="w-full py-2.5 border border-slate-900 bg-transparent text-black hover:bg-slate-100 font-black text-[12.5px] uppercase tracking-widest transition-all rounded-none"
              >
                NO, COMENZAR DE CERO
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 pt-2 pb-2 px-3 sm:pt-3 sm:pb-3 sm:px-6 flex items-start justify-center overflow-y-auto overscroll-none relative bg-slate-50/40">

        {/* Efectos de fondo Pro */}
        {isPro && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/20/5 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#D4AF37]/20/3 rounded-full blur-[120px] animate-pulse delay-700"></div>
          </div>
        )}

        {/* Subtítulos en vivo PRO cuando el audio está reproduciendo */}
        {isPro && subtitlesEnabled && liveSubtitle && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-md w-[90%] pointer-events-none">
            <div className="bg-white/95 border border-blue-300 shadow-lg rounded-xl px-3.5 py-2 text-center">
              <span className="block text-[9px] font-black uppercase tracking-wider text-blue-700 mb-0.5">
                Subtítulos en vivo
              </span>
              <p className="text-[12.5px] font-bold text-black leading-snug line-clamp-2">
                {liveSubtitle}
              </p>
            </div>
          </div>
        )}

        {/* Cinta compacta de analítica PRO durante la lección */}
        {isPro && showAnalytics && !showSettings && (
          <div className="fixed bottom-3 right-3 z-30 pointer-events-none hidden sm:flex items-center gap-2 bg-white/95 border border-indigo-200 shadow-md rounded-xl px-2.5 py-1.5 text-[10.5px] font-black text-black">
            <BarChart3 size={12} className="text-indigo-700 shrink-0" />
            <span className="text-emerald-700 font-mono">{calculateAccuracy()}% prec.</span>
            <span className="text-slate-300">·</span>
            <span className="text-blue-700 font-mono">{stats.correctAnswers}/{stats.totalQuestionsAnswered}</span>
            <span className="text-slate-300">·</span>
            <span className="text-amber-700 font-mono">+{stats.xpAccumulated} XP</span>
          </div>
        )}

        {/* MODO 1: LECTURE / THEORY (Jerarquía visual: contenido principal arriba, guía compacta abajo, ~20% más compacto) */}
        {(currentStage.type === 'lecture' || currentStage.type === 'theory') && currentStage.parts && (
          <div className="max-w-3xl lg:max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 items-start animate-in fade-in relative z-10 pb-16 sm:pb-4">
            {/* Nivel 1 (Protagonista): Tarjeta principal de explicación */}
            <section className="order-1 lg:order-2 lg:col-span-7 bg-white border border-slate-200 rounded-xl p-3 sm:p-4.5 shadow-xs flex flex-col gap-2.5">
              {/* Encabezado de etapa */}
              <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="min-w-0">
                  <div className="flex items-center gap-1 mb-0.5">
                    <Zap size={12} className="text-amber-600 shrink-0" />
                    <span className="text-[9.5px] font-black uppercase tracking-wider text-amber-700">
                      Fase {currentStageIndex + 1} de {lesson.stages.length} · Explicación
                    </span>
                  </div>
                  <h2 className="text-[15px] sm:text-[17px] font-black text-slate-900 leading-snug">
                    {currentStage.title}
                  </h2>
                </div>
                <span className="text-[9.5px] font-black font-mono px-1.5 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-800 shrink-0">
                  Parte {lecturePartIndex + 1}/{currentStage.parts.length}
                </span>
              </div>

              {/* Cuerpo de lectura */}
              <div
                style={{ fontSize: `${Math.max(12, Math.round(fontSize * 0.92))}px`, lineHeight: 1.5 }}
                className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-2.5 sm:p-3 font-medium text-slate-900 whitespace-pre-line"
              >
                {lectureTranslation ? (
                  <>
                    <span className="inline-block text-[8.5px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded mb-1 mr-2">
                      Traducción · Español
                    </span>
                    <div>{lectureTranslation}</div>
                  </>
                ) : (
                  currentStage.parts[lecturePartIndex]?.visual
                )}
              </div>
              {lectureTranslateError && (
                <p className="text-[10px] font-bold text-rose-700">
                  {translationsUsed >= MAX_TRANSLATIONS_PER_LESSON
                    ? 'Alcanzaste el límite de 5 traducciones en esta lección.'
                    : 'No se pudo traducir ahora. Intenta nuevamente.'}
                </p>
              )}

              {/* Barra de controles proporcionada */}
              <div className="flex items-center justify-between gap-1.5 pt-0.5 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakText(currentStage.parts![lecturePartIndex]?.visual, 1, activeLanguage, activeLanguage)}
                    className="px-2 py-2 rounded-xl border transition-colors bg-slate-100 border-slate-300 hover:bg-slate-200 text-slate-900 flex items-center justify-center gap-1 text-[9.5px] font-black uppercase tracking-wide whitespace-nowrap shrink-0"
                    aria-label="Escuchar explicación"
                  >
                    <Volume2 size={12} />
                    <span>Escuchar</span>
                  </button>
                  {!isSimulator && (
                    <button
                      type="button"
                      disabled={translatingLecture || (!lectureTranslation && translationsUsed >= MAX_TRANSLATIONS_PER_LESSON)}
                      onClick={async () => {
                        setLectureTranslateError(false);
                        if (lectureTranslation) {
                          setLectureTranslation(null);
                          return;
                        }
                        if (translationsUsed >= MAX_TRANSLATIONS_PER_LESSON) {
                          setLectureTranslateError(true);
                          return;
                        }
                        const rawText = currentStage.parts![lecturePartIndex]?.visual || '';
                        setTranslatingLecture(true);
                        const translated = await translateLive(rawText, activeLanguage, 'es');
                        setTranslatingLecture(false);
                        if (translated && consumeTranslationCredit()) {
                          setLectureTranslation(translated);
                        } else {
                          setLectureTranslateError(true);
                        }
                      }}
                      className={`px-2 py-2 rounded-xl border text-[9.5px] font-black tracking-wide transition-colors flex items-center justify-center gap-1 whitespace-nowrap shrink-0 disabled:opacity-50 ${
                        lectureTranslation
                          ? 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900'
                          : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-800'
                      }`}
                      title={`Traducciones restantes: ${MAX_TRANSLATIONS_PER_LESSON - translationsUsed}/${MAX_TRANSLATIONS_PER_LESSON}`}
                    >
                      {translatingLecture ? <Loader2 size={11} className="animate-spin" /> : <Languages size={11} />}
                      <span>
                        {translatingLecture
                          ? 'Traduciendo...'
                          : lectureTranslation
                            ? getReturnToOriginalLabel(activeLanguage)
                            : `Traducir (${MAX_TRANSLATIONS_PER_LESSON - translationsUsed}/5)`}
                      </span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLectureTranslation(null);
                    setLectureTranslateError(false);
                    if (lecturePartIndex < (currentStage.parts?.length || 0) - 1) setLecturePartIndex(prev => prev + 1);
                    else nextStage();
                  }}
                  className="px-2 py-2 rounded-xl border border-amber-500 bg-amber-400 hover:bg-amber-500 text-black flex items-center justify-center gap-1 text-[9.5px] font-black uppercase tracking-wide whitespace-nowrap shrink-0 transition-all"
                >
                  {lecturePartIndex < (currentStage.parts?.length || 0) - 1 ? 'Siguiente Parte' : 'Comenzar Práctica'} <ArrowRight size={11} />
                </button>
              </div>

              {isPro && (
                <button
                  type="button"
                  onClick={() => addBookmark(currentStage.id)}
                  className={`w-full py-1.5 rounded-xl flex items-center justify-center gap-1.5 text-[10px] font-black uppercase border ${
                    bookmarks.includes(currentStage.id)
                      ? 'bg-amber-50 border-amber-300 text-amber-800'
                      : 'bg-slate-50 text-black border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Heart size={11} /> {bookmarks.includes(currentStage.id) ? 'Guardado en marcadores' : 'Guardar explicación'}
                </button>
              )}
            </section>

            {/* Nivel 2 (Secundario): Guía rápida y mapa de fases compacto */}
            <aside className="order-2 lg:order-1 lg:col-span-5 bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3 shadow-xs space-y-2">
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-100">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-6 h-6 rounded-md bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                    <BookOpen size={12} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[9.5px] font-black uppercase tracking-wider text-amber-700">
                      Guía Rápida · {isPro ? 'Executive' : 'Curso General'}
                    </p>
                    <h3 className="text-[12px] font-black text-slate-900 truncate">
                      Ruta de esta lección
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={nextStage}
                  className="text-[10px] font-black uppercase tracking-wider text-blue-700 hover:text-blue-900 flex items-center gap-1 shrink-0 px-1.5 py-0.5 rounded-md bg-blue-50 border border-blue-200"
                >
                  Ir a práctica <ArrowRight size={10} />
                </button>
              </div>

              {/* Recomendación compacta */}
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-lg px-2.5 py-1.5 flex items-start gap-1.5">
                <Lightbulb size={12} className="text-amber-700 shrink-0 mt-0.5" />
                <p className="text-[10.5px] font-medium text-black leading-snug">
                  {isPro
                    ? 'Lee la estructura clave, escucha el audio e identifica 2 frases de alto impacto antes de pasar a la práctica.'
                    : 'Escucha la explicación completa, repite en voz alta las palabras nuevas y avanza al quiz para fijar el contenido.'}
                </p>
              </div>

              {/* Fases compactas */}
              <div className="space-y-1">
                {lesson.stages.map((st: LessonStage, sIdx: number) => {
                  const isCurr = sIdx === currentStageIndex;
                  const isDone = sIdx < currentStageIndex;
                  return (
                    <div
                      key={st.id || sIdx}
                      className={`flex items-center justify-between gap-2 px-2 py-1 rounded-md border text-[10.5px] ${
                        isCurr
                          ? 'bg-blue-50/80 border-blue-300 text-slate-900 font-black'
                          : isDone
                            ? 'bg-emerald-50/60 border-emerald-200 text-emerald-800 font-bold'
                            : 'bg-slate-50/70 border-slate-200/80 text-black font-semibold'
                      }`}
                    >
                      <span className="truncate">
                        {sIdx + 1}. {st.title || (st.type === 'lecture' || st.type === 'theory' ? 'Explicación' : 'Práctica')}
                      </span>
                      <span className="text-[9.5px] font-black uppercase shrink-0">
                        {isDone ? '✓ Listo' : isCurr ? 'Actual' : 'Pendiente'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* MODO: PAIRING DRILL */}
        {currentStage.type === 'pairing_drill' && (
          <div className="max-w-3xl w-full flex flex-col justify-center animate-in zoom-in-95 relative z-10">
            <div className="p-4 sm:p-6 rounded-2xl border bg-white border-slate-200 shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Zap size={15} className="text-amber-600 shrink-0" />
                  <h2 className="text-[14px] font-black uppercase tracking-wider text-slate-900 truncate">
                    {currentStage.title || "Emparejar Vocabulario"}
                  </h2>
                </div>
                <span className="text-[11.5px] font-black font-mono px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-800 shrink-0">
                  {matchedPairs.length}/{(currentStage as any).pairs?.length || 0}
                </span>
              </div>

              <p className="text-[14px] font-semibold text-black mb-4">
                Empareja cada término con su equivalente correcto:
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-5 mb-5">
                {/* Columna Izquierda */}
                <div className="space-y-2.5">
                  {shuffledLeft.map((item) => {
                    const isMatched = matchedPairs.includes(item.id);
                    const isSelected = selectedLeft?.id === item.id;
                    return (
                      <button
                        key={`left-${item.id}`}
                        onClick={() => handleLeftClick(item)}
                        disabled={isMatched}
                        className={`w-full px-3 py-2.5 rounded-xl border text-center font-bold text-[14px] sm:text-[16px] transition-all
                          ${isMatched
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-75 cursor-not-allowed'
                            : isSelected
                              ? 'bg-blue-50 border-blue-500 text-blue-900 scale-[0.99] shadow-xs'
                              : 'bg-white border-slate-200 text-black hover:border-blue-400 hover:bg-slate-50/70'
                          }
                        `}
                      >
                        {item.word}
                      </button>
                    );
                  })}
                </div>

                {/* Columna Derecha */}
                <div className="space-y-2.5">
                  {shuffledRight.map((item) => {
                    const isMatched = matchedPairs.includes(item.id);
                    const isSelected = selectedRight?.id === item.id;
                    return (
                      <button
                        key={`right-${item.id}`}
                        onClick={() => handleRightClick(item)}
                        disabled={isMatched}
                        className={`w-full px-3 py-2.5 rounded-xl border text-center font-bold text-[14px] sm:text-[16px] transition-all
                          ${isMatched
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-75 cursor-not-allowed'
                            : isSelected
                              ? 'bg-blue-50 border-blue-500 text-blue-900 scale-[0.99] shadow-xs'
                              : 'bg-white border-slate-200 text-black hover:border-blue-400 hover:bg-slate-50/70'
                          }
                        `}
                      >
                        {item.word}
                      </button>
                    );
                  })}
                </div>
              </div>

              {matchedPairs.length > 0 && matchedPairs.length === ((currentStage as any).pairs?.length || 0) ? (
                <div className="animate-in fade-in duration-300 space-y-3">
                  <div className="p-3 rounded-xl text-center font-bold text-[14px] bg-emerald-50 border border-emerald-200 text-emerald-800">
                    ¡Perfecto! Todas las parejas han sido completadas.
                  </div>
                  <button
                    onClick={nextStage}
                    className="w-full font-black py-3 rounded-xl flex items-center justify-center gap-2 text-[14px] uppercase tracking-wider transition-all bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black"
                  >
                    Continuar a la siguiente fase <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                <button
                  disabled
                  className="w-full font-black py-3 rounded-xl flex justify-center gap-2 text-[13px] uppercase tracking-wider bg-slate-100 text-black cursor-not-allowed border border-slate-200"
                >
                  Empareja todas las tarjetas para continuar
                </button>
              )}
            </div>
            {usedWordsPanel}
          </div>
        )}

        {/* MODO 2: QUIZ */}
        {['quiz', 'gamified_quiz', 'quiz_choice', 'fill_input', 'listening_match'].includes(currentStage.type) && currentStage.questions && (
          <div className="max-w-3xl w-full flex flex-col justify-center animate-in zoom-in-95 relative z-10">
            <div className="p-3 sm:p-4 rounded-2xl border bg-white border-slate-200 shadow-xs">
              <div className="flex justify-between items-center gap-2 mb-2 border-b border-slate-100 pb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[10.5px] font-black uppercase tracking-wider text-blue-700">
                    Fase {currentStageIndex + 1} · {currentStage.title || 'Práctica'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  {isPro && (
                    <div className="flex items-center gap-2.5 text-[10.5px] font-black uppercase tracking-wider text-amber-700">
                      <span>ACC: {calculateAccuracy()}%</span>
                      <span>🔥 {stats.streakCount}</span>
                    </div>
                  )}
                  <span className="text-[10.5px] font-black font-mono px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-black">
                    {currentQuestionIndex + 1} / {currentStage.questions.length}
                  </span>
                </div>
              </div>

              {(() => {
                const activeQuestion = currentStage.questions![currentQuestionIndex];
                if (!activeQuestion) return <div>Error cargando pregunta</div>;

                return (
                  <>
                    <div className="mb-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <h2
                          style={{ fontSize: `${Math.max(13, Math.round(fontSize * 1.12))}px`, lineHeight: 1.35 }}
                          className="min-w-0 flex-1 font-black text-slate-900"
                        >
                          {activeQuestion.question}
                        </h2>
                        {!isSimulator && (
                          <button
                            type="button"
                            disabled={translatingQuestion || (!questionTranslation && translationsUsed >= MAX_TRANSLATIONS_PER_LESSON)}
                            onClick={async () => {
                              setQuestionTranslateError(false);
                              if (questionTranslation) {
                                setShowQuestionTranslation(prev => !prev);
                                return;
                              }
                              if (translationsUsed >= MAX_TRANSLATIONS_PER_LESSON) {
                                setQuestionTranslateError(true);
                                return;
                              }
                              setTranslatingQuestion(true);
                              const textToTranslate = activeQuestion.tts_text || activeQuestion.question || '';
                              const translated = await translateLive(textToTranslate, activeLanguage, 'es');
                              setTranslatingQuestion(false);
                              if (translated && consumeTranslationCredit()) {
                                setQuestionTranslation(translated);
                                setShowQuestionTranslation(true);
                              } else {
                                setQuestionTranslateError(true);
                              }
                            }}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-xl border text-[10.5px] font-black transition-colors shrink-0 whitespace-nowrap disabled:opacity-50 ${
                              questionTranslation && showQuestionTranslation
                                ? 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900'
                                : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-800'
                            }`}
                            title={`Traducciones disponibles: ${MAX_TRANSLATIONS_PER_LESSON - translationsUsed}/${MAX_TRANSLATIONS_PER_LESSON}`}
                          >
                            {translatingQuestion ? <Loader2 size={11} className="animate-spin" /> : <Languages size={11} />}
                            <span>
                              {translatingQuestion
                                ? 'Traduciendo...'
                                : questionTranslation
                                  ? showQuestionTranslation
                                    ? 'Ocultar traducción'
                                    : 'Ver traducción'
                                  : `Traducir (${MAX_TRANSLATIONS_PER_LESSON - translationsUsed}/5)`}
                            </span>
                          </button>
                        )}
                      </div>

                      {questionTranslation && showQuestionTranslation && (
                        <div className="mt-2 w-full rounded-lg border border-emerald-200 bg-emerald-50/90 px-2.5 py-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="text-[10.5px] font-black uppercase tracking-wider text-emerald-700 shrink-0">
                            Traducción · Español:
                          </span>
                          <p className="text-[14px] sm:text-[15px] font-bold text-emerald-950 leading-snug">
                            {questionTranslation}
                          </p>
                        </div>
                      )}

                      {questionTranslateError && (
                        <p className="text-[11px] font-bold text-rose-700 mt-1">
                          {translationsUsed >= MAX_TRANSLATIONS_PER_LESSON
                            ? 'Alcanzaste el límite de 5 traducciones en esta lección.'
                            : 'No se pudo traducir ahora. Intenta nuevamente.'}
                        </p>
                      )}
                    </div>

                    {activeQuestion.type === 'listening_match' && (
                      <div className="mb-3.5 flex justify-center">
                        <button
                          onClick={() => speakText(activeQuestion.tts_text || activeQuestion.correct_answer || "")}
                          className="w-14 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-sm hover:scale-105 transition-all"
                          aria-label="Reproducir audio"
                        >
                          <Volume2 size={24} />
                        </button>
                      </div>
                    )}

                    {activeQuestion.type === 'order_sentence' && (
                      <div className="space-y-3">
                        <div className="min-h-[60px] p-3 border-2 border-dashed rounded-xl flex flex-wrap gap-1.5 items-center transition-colors bg-slate-50/70 border-slate-300">
                          {sentenceBuilder.length === 0 && <span className="text-black text-[12.5px] italic">Toca las palabras abajo para construir la oración...</span>}
                          {sentenceBuilder.map((word, idx) => (
                            <button key={`built-${idx}`} onClick={() => handleWordClick(word, idx, false)} className="px-2.5 py-1 font-bold text-[12.5px] sm:text-[14.5px] rounded-lg border border-blue-300 bg-blue-50 text-blue-900 transition-colors animate-in zoom-in">
                              {word}
                            </button>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1.5 justify-center">
                          {wordPool.map((word, idx) => (
                            <button key={`pool-${idx}`} onClick={() => handleWordClick(word, idx, true)} className="px-2.5 py-1 border font-semibold text-[12.5px] sm:text-[14.5px] rounded-lg hover:-translate-y-0.5 transition-all bg-white border-slate-200 text-black hover:border-blue-400">
                              {word}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1.5">
                          <button onClick={() => { setSentenceBuilder([]); setWordPool([...(activeQuestion.parts || [])]); }} className="text-black hover:text-slate-900 flex items-center gap-1 text-[12.5px] font-bold">
                            <RefreshCw size={13} /> Reiniciar
                          </button>
                          <button onClick={() => validateAnswer(activeQuestion)} disabled={sentenceBuilder.length === 0 || !!feedback} className="font-black py-2 px-4 rounded-xl text-[12.5px] uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black">
                            {isSimulator ? "Siguiente pregunta" : "Comprobar orden"}
                          </button>
                        </div>
                      </div>
                    )}

                    {activeQuestion.type === 'fill_input' && (
                      <div className="space-y-3">
                        <input type="text" value={textInput} onChange={(e) => setTextInput(e.target.value)} placeholder="Escribe tu respuesta aquí..." className="w-full px-3 py-2.5 text-[14.5px] sm:text-[16px] border rounded-xl outline-none transition-all bg-slate-50/60 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white" disabled={!!feedback} autoFocus onKeyDown={(e) => { if (e.key === 'Enter' && !feedback) validateAnswer(activeQuestion); }} />
                        {isPro && showHints && (
                          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[12.5px] font-medium">
                            💡 {getIntelligentHint(activeQuestion, 1)}
                          </div>
                        )}
                        <div className="flex gap-2">
                          <button onClick={() => validateAnswer(activeQuestion)} disabled={!textInput.trim() || !!feedback} className="flex-1 font-black py-2.5 rounded-xl text-[12.5px] uppercase tracking-wider disabled:opacity-50 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black">
                            {isSimulator ? "Siguiente pregunta" : "Comprobar"}
                          </button>
                          {isPro && (
                            <button onClick={() => { setShowHints(!showHints); setHintsUsed(prev => prev + 1); }} className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-black border border-slate-200">
                              💡
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {(activeQuestion.type === 'quiz_choice' || activeQuestion.type === 'listening_match' || (!activeQuestion.type && activeQuestion.options)) && activeQuestion.options && (
                      <div className="space-y-1.5">
                        {activeQuestion.options.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => { setSelectedOption(opt); }}
                            disabled={!!feedback}
                            className={`w-full px-3 py-2 rounded-xl border text-left font-semibold text-[12.5px] sm:text-[14.5px] transition-all
                              ${selectedOption === opt
                                ? 'bg-blue-50 border-blue-600 text-blue-950 shadow-xs'
                                : 'bg-white border-slate-200 text-black hover:border-blue-400 hover:bg-slate-50/60'
                              }
                            `}
                          >
                            <div className="flex justify-between items-center gap-2">
                              <span>{opt}</span>
                              {selectedOption === opt && <div className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0"></div>}
                            </div>
                          </button>
                        ))}
                        <div className="flex gap-1.5 pt-1.5">
                          <button onClick={() => validateAnswer(activeQuestion)} disabled={!selectedOption || !!feedback} className="flex-1 font-black py-2 rounded-xl text-[12.5px] uppercase tracking-wider disabled:opacity-50 transition-all bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black">
                            {isSimulator ? "Siguiente pregunta" : "Validar respuesta"}
                          </button>
                          {isPro && (
                            <button onClick={() => skipQuestion()} className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 transition-colors" title="Saltar pregunta">
                              <SkipForward size={15} className="text-black" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {feedback && (
                      <div className={`mt-3.5 p-3 sm:p-3.5 rounded-xl border border-l-4 animate-in slide-in-from-bottom-2 duration-300 ${feedback.isCorrect ? 'bg-emerald-50/80 border-emerald-200 border-l-emerald-600 text-emerald-950' : 'bg-rose-50/80 border-rose-200 border-l-rose-600 text-rose-950'}`}>
                        <div className="flex items-center gap-1.5 mb-2">
                          {feedback.isCorrect ? <CheckCircle2 size={15} className="text-emerald-600 shrink-0" /> : <XIcon size={15} className="text-rose-600 shrink-0" />}
                          <h3 className={`text-[12px] font-black uppercase tracking-wider ${feedback.isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                            {feedback.isCorrect ? "Respuesta correcta" : "Respuesta incorrecta"}
                          </h3>
                        </div>

                        {!feedback.isCorrect && feedback.correctAnswer && (
                          <div className="mb-2 px-3 py-2 bg-white/95 border border-rose-200 text-[12.5px] rounded-md">
                            <span className="text-black font-black uppercase tracking-wider text-[10.5px] block mb-0.5">Respuesta correcta:</span>
                            <span className="text-rose-800 font-black">{feedback.correctAnswer}</span>
                          </div>
                        )}

                        {feedback.explanation && (
                          <div className="mb-2.5 px-3 py-2 bg-white/95 border border-slate-200 text-[12.5px] leading-snug text-black font-medium rounded-md">
                            <span className="font-black text-[10.5px] uppercase tracking-wider text-blue-700 block mb-0.5">Explicación:</span>
                            {feedback.explanation}
                          </div>
                        )}

                        <button onClick={nextQuestionOrStage} className={`w-full py-2 rounded-lg font-black text-[12px] uppercase tracking-wider transition-all ${feedback.isCorrect ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-rose-600 hover:bg-rose-700 text-white'}`}>
                          Continuar <ArrowRight size={13} className="inline ml-1" />
                        </button>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
            {usedWordsPanel}
          </div>
        )}

        {currentStage.type === 'practice_writing' && (
          <WritingEvaluator 
            stage={currentStage} 
            onComplete={nextStage} 
            isPro={isPro} 
          />
        )}

        {currentStage.type === 'practice_speaking' && (
          <SpeakingEvaluator 
            stage={currentStage} 
            onComplete={nextStage} 
            isPro={isPro} 
          />
        )}

        {currentStage.type === 'practice_chat' && (
          <div className="max-w-3xl w-full text-center mt-20">
            <h2 className={`text-2xl font-bold ${isPro ? 'text-slate-900' : 'text-slate-900'}`}>Modo Conversación</h2>
            <p className="text-black mb-6">Esta sección requiere el módulo de voz activado.</p>
            <button onClick={nextStage} className="bg-[#D4AF37]/20 text-slate-900 px-6 py-2 rounded-none">
              Saltar por ahora
            </button>
          </div>
        )}

      </main>

      {/* MODAL LIBRETA DE PALABRAS Y APUNTES */}
      <WordNotebookModal
        isOpen={showNotebookModal}
        onClose={() => {
          setShowNotebookModal(false);
          setFocusedWordKey(null);
        }}
        activeLanguage={activeLanguage}
        lessonId={lesson?.id || String(params?.lessonId || '')}
        lessonTitle={lesson?.title}
        lessonLevel={lesson?.level}
        lessonStages={lesson?.stages}
        initialFocusWordKey={focusedWordKey}
        translationsUsed={translationsUsed}
        maxTranslations={MAX_TRANSLATIONS_PER_LESSON}
        onConsumeTranslation={consumeTranslationCredit}
        onWordsUpdated={(next) => setUsedWords(next)}
        onSpeak={(txt) => speakText(txt, 1, activeLanguage, activeLanguage)}
      />
    </div>
    </MiniVortexTransition>
  );
}