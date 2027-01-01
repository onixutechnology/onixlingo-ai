'use client';
import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';
import { PulseLoader } from '@/components/PulseLoader';
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Loader2, AlertTriangle, X, Volume2, VolumeX, RefreshCcw, Home, Star as Sparkles, ChevronRight, ArrowLeft, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Cookies from 'js-cookie';
import apiClient, { API_ORIGIN, getAuthToken } from '@/lib/apiClient';
import { useUIStore } from '@/store/uiStore';
import { clearDashboardCache } from '@/lib/dashboardCache';
import { recordPracticedWords } from '@/lib/wordRegistry';
import { savePausedLesson, removePausedLesson } from '@/lib/resumeLessons';
import { CERTIFICATION_EXAM_SECONDS, isLevelCertificationLessonId } from '@/lib/certification';

// --- IMPORTACIÓN DE COMPONENTES ---
import PairingDrill from '@/components/lesson/vocabulary/PairingDrill'; 
import LessonComplete from '@/components/lesson/LessonComplete';
import MiniVortexTransition from '@/components/MiniVortexTransition';

const API_URL = API_ORIGIN;

// --- TIPOS STRICTOS (Punto 19) ---
interface Pair {
  id: string;
  en?: string;
  fr?: string;
  zh?: string;
  word?: string;
  es: string;
}

interface VocabularyStage {
  id: string;
  type: string;
  title: string;
  description?: string;
  pairs?: Pair[];
  data_refs?: string[];
}

interface VocabularyLesson {
  id: string;
  title: string;
  total_xp: number;
  stages: VocabularyStage[];
  content_data?: any[];
}

export default function VocabularyLessonPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { activeLanguage, userTier, energy, vocabLessonsToday, regenerateEnergy } = useUIStore();
  const effectiveLang = searchParams.get('lang') || activeLanguage || 'en';
  const vocabSubmittedRef = useRef(false);

  // Manejo defensivo del ID (Punto 23)
  let rawLessonId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  // Limpiamos los ceros a la izquierda si el usuario refrescó la página con la URL vieja (ej. basics_mod_01 -> basics_mod_1)
  const lessonId = rawLessonId ? rawLessonId.replace(/_mod_0+(\d+)/, '_mod_$1') : '';
  const isCertExam = isLevelCertificationLessonId(lessonId);

  useEffect(() => {
    vocabSubmittedRef.current = false;
    regenerateEnergy();
  }, [lessonId, regenerateEnergy]);

  // --- ESTADOS ---
  const [lesson, setLesson] = useState<VocabularyLesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLessonComplete, setIsLessonComplete] = useState(false);
  
  // UX States
  const [showExitConfirm, setShowExitConfirm] = useState(false); // (Punto 11)
  const [isMuted, setIsMuted] = useState(false); // (Punto 13)
  const [isSaving, setIsSaving] = useState(false);

  // 💾 RETOMAR PROGRESO VOCABULARIO
  const [savedProgressIds, setSavedProgressIds] = useState<string[]>([]);
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [pendingResumeState, setPendingResumeState] = useState<any>(null);
  const [drillKey, setDrillKey] = useState(0);

  // --- DIFICULTAD Y TIEMPO ---
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'pro'>('easy');
  const [hasSelectedDifficulty, setHasSelectedDifficulty] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0); 
  const [timerActive, setTimerActive] = useState(false);
  const [showTimeUpModal, setShowTimeUpModal] = useState(false);

  // Countdown timer effect (pausado si el modal de retomar está abierto)
  useEffect(() => {
    let intervalId: any;
    if (timerActive && !showResumePrompt && !showExitConfirm && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setTimerActive(false);
            setShowTimeUpModal(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [timerActive, showResumePrompt, showExitConfirm, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (lessonId && lesson && typeof window !== 'undefined') {
      const saved = localStorage.getItem(`session_vocab_${lessonId}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.completedIds && parsed.completedIds.length > 0) {
            setPendingResumeState(parsed);
            setShowResumePrompt(true);
          }
        } catch (e) {}
      }
    }
  }, [lessonId, lesson]);

  // --- 1. CARGA DE DATOS ROBUSTA ---
  const fetchLesson = useCallback(async () => {
    if (!lessonId) return;
    
    // (Punto 20) AbortController para cancelar peticiones si desmonta
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

    try {
      setLoading(true);
      setError(null);

      const res = await apiClient.get(`/voclessons/${lessonId}`, {
        params: { lang: effectiveLang },
        signal: controller.signal,
        timeout: 10000,
      });

      clearTimeout(timeoutId);

      const data = res.data;
      if (!data.stages || data.stages.length === 0) throw new Error("Esta lección no tiene contenido válido.");

      setLesson(data);
      // (Punto 18) Actualizar título documento
      document.title = `${data.title} | OnixLingo Vocab`;

    } catch (err: any) {
      if (err.name !== 'AbortError' && err.code !== 'ERR_CANCELED') {
        console.error("Fetch error:", err);
        const statusCode = err?.response?.status;
        if (statusCode === 404) setError("Lección no encontrada.");
        else if (statusCode === 403) setError(err?.response?.data?.detail || "Actualiza tu plan para acceder a esta lección.");
        else setError(err.message || "Ocurrió un error inesperado.");
      }
    } finally {
      setLoading(false);
    }
  }, [lessonId, effectiveLang]);

  useEffect(() => {
    fetchLesson();
  }, [fetchLesson]);

  // --- 2. MANEJO DE TECLADO (Punto 12) ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowExitConfirm(true);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // --- 3. FINALIZAR LECCIÓN & GUARDADO (Punto 26) ---
  const handleLessonComplete = async () => {
    setTimerActive(false); // Parar temporizador
    if (!lesson || vocabSubmittedRef.current) return;
    vocabSubmittedRef.current = true;
    setIsSaving(true);

    // Consume energía y actualiza el contador diario si es plan gratuito
    const { consumeEnergy, addVocabLesson, userTier } = useUIStore.getState();
    if (userTier === 'free') {
      consumeEnergy(15);
      addVocabLesson();
    }

    try {
        const token = getAuthToken(); // (Punto 27)
        if (token) {
            await fetch(`${API_URL}/api/v1/progress/complete`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    lesson_id: lesson.id,
                    lesson_type: 'vocab', // Tipo específico para vocabulario
                    current_step: 1,      // Vocabulario suele ser 1 etapa grande
                    total_steps: 1,
                    score: 100,           // Vocabulario se completa o no (no hay nota parcial)
                    stars: 3,
                    difficulty_completed: difficulty, // 🔥 Enviamos dificultad elegida
                    language: effectiveLang,
                    user_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
                })
            });
            clearDashboardCache();
            try {
              sessionStorage.removeItem(`onix_vocab_cache_${effectiveLang}`);
            } catch {}
        }
        // (Punto 14) Haptic feedback si es móvil
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
        if (typeof window !== 'undefined') {
            localStorage.removeItem(`session_vocab_${lessonId}`);
            removePausedLesson(`${window.location.pathname}${window.location.search}`);
        }
        
    } catch (e) {
        console.error("Error guardando progreso en background", e);
    } finally {
        setIsSaving(false);
        setIsLessonComplete(true);
    }
  };

  useEffect(() => {
    if (!lesson || isLessonComplete || savedProgressIds.length === 0 || typeof window === 'undefined') return;
    try {
      localStorage.setItem(`session_vocab_${lessonId}`, JSON.stringify({
        completedIds: savedProgressIds,
        timestamp: Date.now()
      }));
      savePausedLesson({
        section: 'Vocab',
        title: lesson.title || String(lessonId || 'Vocabulario'),
        href: `${window.location.pathname}${window.location.search}`,
        sessionKey: `session_vocab_${lessonId}`,
        progressLabel: `${savedProgressIds.length} pares`,
      });
    } catch {}
  }, [lesson, isLessonComplete, lessonId, savedProgressIds]);

  const handleExit = useCallback(() => {
    if (!isLessonComplete && lesson && typeof window !== 'undefined') {
      localStorage.setItem(`session_vocab_${lessonId}`, JSON.stringify({
        completedIds: savedProgressIds,
        timestamp: Date.now()
      }));
      savePausedLesson({
        section: 'Vocab',
        title: lesson.title || String(lessonId || 'Vocabulario'),
        href: `${window.location.pathname}${window.location.search}`,
        sessionKey: `session_vocab_${lessonId}`,
        progressLabel: savedProgressIds.length > 0 ? `${savedProgressIds.length} pares` : undefined,
      });
    } else if (typeof window !== 'undefined') {
      localStorage.removeItem(`session_vocab_${lessonId}`);
      removePausedLesson(`${window.location.pathname}${window.location.search}`);
    }
    router.push('/dashboard/vocabulary');
  }, [router, isLessonComplete, lesson, lessonId, savedProgressIds]);

  // --- DATOS COMPUTADOS (Punto 24) ---
  const currentStage = useMemo(() => {
    if (!lesson) return null;
    return lesson.stages.find((s) => s.type === 'pairing_drill') || lesson.stages[0];
  }, [lesson]);

  const pairs = useMemo(() => {
    return currentStage?.pairs || [];
  }, [currentStage]);


  // =========================================================
  // RENDERS DE ESTADO (Skeleton & Error mejorados)
  // =========================================================

  if (userTier === 'free' && (vocabLessonsToday >= 2 || energy < 15)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 p-6 relative overflow-hidden font-sans">
      <AnimatedMeshBackground className="absolute inset-0 z-[0] opacity-30 mix-blend-screen" />
        {/* Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-[#D4AF37]/20"></div>
        
        <div className="bg-slate-50/80 border border-slate-800 p-6 md:p-10 max-w-md w-full shadow-2xl rounded-none text-center relative z-10 backdrop-blur-md">
          <div className="w-16 h-16 bg-[#D4AF37]/20/10 border border-indigo-500/30 text-blue-900 flex items-center justify-center mx-auto mb-6">
            <Sparkles size={32} className="animate-pulse" />
          </div>
          <h2 className="text-xl font-serif font-black italic uppercase tracking-wider text-blue-900 mb-2">
            {vocabLessonsToday >= 2 ? "Límite Diario Alcanzado" : "Energía Insuficiente"}
          </h2>
          <p className="text-[10px] text-black leading-relaxed mb-8 uppercase tracking-wider">
            {vocabLessonsToday >= 2 
              ? "En el Plan Free estás limitado a 2 lecciones de vocabulario al día." 
              : `Completar una lección de vocabulario consume 15% de energía. Tu energía actual es de ${energy}%.`}
          </p>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => router.push('/dashboard/pricing')}
              className="w-full py-4 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/20 text-slate-900 font-black text-xs uppercase tracking-[0.2em] transition-all rounded-none shadow-none shadow-indigo-600/30"
            >
              Subir a Pro / Executive
            </button>
            <button 
              onClick={() => router.push('/dashboard')}
              className="w-full py-3 border border-slate-700 bg-transparent text-black hover:text-slate-900 font-black text-xs uppercase tracking-[0.2em] transition-all rounded-none"
            >
              Volver al Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center relative">
      <PulseLoader />
    </div>
  );

  if (error || !lesson) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6 text-center">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-4 md:p-8 rounded-none shadow-xl max-w-md border border-slate-200"
      >
        <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="text-[#D4AF37]" size={32} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Ups, algo salió mal</h2>
        <p className="text-black mb-6">{error || "No pudimos cargar el contenido."}</p>
        <div className="flex gap-3">
            <button onClick={() => router.back()} className="flex-1 px-4 py-3 rounded-none border border-slate-200 font-bold text-black hover:bg-white transition-colors">
                Volver
            </button>
            <button onClick={fetchLesson} className="flex-1 px-4 py-3 rounded-none bg-[#D4AF37]/20 text-slate-900 font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                <RefreshCcw size={18} /> Reintentar
            </button>
        </div>
      </motion.div>
    </div>
  );

  const DIFFICULTY_XP: Record<'easy' | 'medium' | 'pro', number> = {
    easy: 50,
    medium: 100,
    pro: 150,
  };

  // Pantalla de Éxito
  if (isLessonComplete) return (
    <LessonComplete 
       xpEarned={isCertExam ? 500 : DIFFICULTY_XP[difficulty]} 
       accuracy={100} 
       onRetry={() => window.location.reload()}
       onExit={handleExit}
       lessonId={lessonId as string}
       lessonType="vocab"
       lessonTitle={lesson.title}
       totalSteps={1}
       skipSave={true}
       isCertificationExam={isCertExam}
    />
  );

  // Pantalla de Inicio de Examen de Certificación (20 minutos)
  if (isCertExam && !hasSelectedDifficulty && lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#D4AF37]/10/95 text-slate-900 p-3 sm:p-4 relative overflow-hidden font-sans">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-2 border-amber-400 p-5 max-w-md w-full shadow-2xl rounded-xl relative z-10"
        >
          <div className="flex justify-between items-start mb-3">
            <button
              onClick={() => router.push('/dashboard/vocabulary')}
              className="p-1.5 border border-slate-200 text-black hover:border-black rounded-lg bg-white"
            >
              <ArrowLeft size={13} />
            </button>
            <div className="text-center px-2">
              <span className="text-[9px] font-black uppercase tracking-[0.22em] text-[#B45309]">Examen Oficial</span>
              <h2 className="text-sm font-black uppercase tracking-wider text-black mt-0.5 leading-snug">
                {lesson.title}
              </h2>
            </div>
            <div className="w-7" />
          </div>

          <div className="p-3.5 bg-amber-50/80 border border-amber-300 rounded-xl space-y-1.5 mb-4 text-black">
            <p className="text-xs font-black uppercase">Evaluación de Certificación · 20 Minutos</p>
            <p className="text-[11px] font-medium leading-snug">
              Asocia las <strong>50 parejas</strong> de los niveles A1 a C2 antes de que termine el reloj de 20:00 min. Otorga <strong>+500 XP</strong> y desbloquea tu certificado oficial verificable.
            </p>
          </div>

          <button
            onClick={() => {
              setDifficulty('pro');
              setHasSelectedDifficulty(true);
              setTimeLeft(CERTIFICATION_EXAM_SECONDS);
              setTimerActive(true);
            }}
            className="w-full py-2.5 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all"
          >
            Iniciar Examen de Certificación (20:00)
          </button>
        </motion.div>
      </div>
    );
  }

  // Pantalla de Selección de Dificultad
  if (!hasSelectedDifficulty && lesson) {
    const difficultyOptions = [
      { 
        id: 'easy', 
        title: 'Nivel Fácil (Easy)', 
        time: 'Sin tiempo límite', 
        desc: `Aprende y asocia palabras sin presión. Otorga +${DIFFICULTY_XP.easy} XP al completar.`,
        badge: `+${DIFFICULTY_XP.easy} XP`,
        badgeColor: 'bg-amber-100/90 text-[#7A5908] border-[#B4820C]/45'
      },
      { 
        id: 'medium', 
        title: 'Nivel Medio (Medium)', 
        time: 'Límite de 3 Minutos', 
        desc: `Pon a prueba tu rapidez mental bajo el reloj (3:00 min). Otorga +${DIFFICULTY_XP.medium} XP al completar.`,
        badge: `+${DIFFICULTY_XP.medium} XP · Reloj`,
        badgeColor: 'bg-amber-100/90 text-[#7A5908] border-[#B4820C]/45'
      },
      { 
        id: 'pro', 
        title: 'Nivel Pro (Difícil)', 
        time: 'Límite de 1 Minuto 30 Segundos', 
        desc: `Para maestros del vocabulario con límite estricto (1:30 min). Otorga +${DIFFICULTY_XP.pro} XP al completar.`,
        badge: `+${DIFFICULTY_XP.pro} XP · Intensivo`,
        badgeColor: 'bg-amber-200/80 text-[#6B4B06] border-amber-500/60'
      }
    ];

    return (
      <div className="min-h-screen flex items-center justify-center bg-[#D4AF37]/10/95 text-slate-900 p-3 sm:p-4 relative overflow-hidden font-sans">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-200/40 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-[#D4AF37]/20"></div>
        
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border border-amber-200/80 p-4 md:p-6 max-w-md w-full shadow-2xl rounded-none relative z-10 backdrop-blur-md"
        >
          <div className="flex justify-between items-start mb-2.5">
            <button 
              onClick={() => router.push('/dashboard/vocabulary')}
              className="p-1 border border-slate-200 text-black hover:text-[#7A5908] hover:border-[#B4820C]/50 transition-all rounded-none bg-white"
            >
              <ArrowLeft size={12} />
            </button>
            <div className="text-center px-2">
              <span className="text-[8px] font-black uppercase tracking-[0.25em] text-[#7A5908]">Selector de Nivel</span>
              <h2 className="text-[13px] font-serif font-black italic uppercase tracking-wider text-slate-900 mt-0.5 leading-snug">
                {lesson.title}
              </h2>
            </div>
            <div className="w-6"></div>
          </div>

          <div className="space-y-2 mb-4">
            {difficultyOptions.map((opt) => {
              const isSelected = difficulty === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setDifficulty(opt.id as any)}
                  className={`
                    w-full p-2.5 border text-left flex flex-col justify-between transition-all rounded-none relative
                    ${isSelected 
                      ? 'border-[#B4820C]/60 bg-amber-50/75 ring-1 ring-amber-600/70' 
                      : 'border-slate-200 bg-white hover:border-amber-400'}
                  `}
                >
                  <div className="flex justify-between items-start w-full mb-0.5 gap-2">
                    <h3 className={`font-black text-[9.5px] uppercase tracking-wider ${isSelected ? 'text-[#7A5908]' : 'text-slate-900'}`}>
                      {opt.title}
                    </h3>
                    <span className={`text-[8.5px] font-black uppercase tracking-wider px-1.5 py-[1px] border rounded-none shrink-0 ${opt.badgeColor}`}>
                      {opt.badge}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-black text-black mb-0.5">{opt.time}</span>
                  <p className="text-[9.5px] text-black font-bold uppercase tracking-wider leading-snug">
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <button 
            onClick={() => {
              setHasSelectedDifficulty(true);
              if (difficulty === 'medium') {
                setTimeLeft(180);
                setTimerActive(true);
              } else if (difficulty === 'pro') {
                setTimeLeft(90);
                setTimerActive(true);
              }
            }}
            className="w-full py-2.5 bg-[#D4AF37]/30 hover:bg-amber-400 border border-[#B4820C]/35 text-slate-950 font-black text-[9px] uppercase tracking-[0.2em] transition-all rounded-none shadow-none active:scale-[0.98]"
          >
            Sincronizar y Comenzar
          </button>
        </motion.div>
      </div>
    );
  }

  // =========================================================
  // RENDER PRINCIPAL
  // =========================================================
  return (
    <MiniVortexTransition>
    {/* (Punto 1) Fondo degradado sutil */}
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* (Punto 3) Entrada suave */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col"
      >
        {/* HEADER (Punto 2: Glassmorphism) */}
        <header className="px-2.5 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 shadow-none transition-all">
          
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button 
                onClick={() => setShowExitConfirm(true)} 
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all active:scale-95"
                aria-label="Salir de la lección"
            >
              <ArrowLeft size={14} strokeWidth={2.5} />
              <span className="hidden sm:inline">Atrás</span>
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="hidden sm:inline-flex px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all active:scale-95"
            >
              Inicio
            </button>
          </div>

          <div className="font-bold text-black min-w-0 flex-1 px-1 text-center flex items-center justify-center">
              <span className="text-[13.5px] sm:text-[16px] font-black leading-tight line-clamp-2">{lesson.title}</span>
          </div>

          <div className="shrink-0 flex items-center justify-end">
            {/* (Punto 13) Mute Button */}
            <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1.5 sm:p-2 rounded-xl bg-slate-100/80 hover:bg-slate-200 border border-slate-200 text-black hover:text-[#7A5908] transition-all active:scale-95"
                aria-label={isMuted ? "Activar sonido" : "Silenciar"}
            >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        </header>

        {/* ÁREA DE JUEGO */}
        <main className="flex-1 flex flex-col items-center justify-start px-1.5 py-2 sm:p-5">
          
          {/* Renderizamos tu componente potente */}
          <PairingDrill 
              key={drillKey}
              stage={{
                ...(currentStage || {}),
                title:
                  difficulty === 'pro'
                    ? 'Nivel Pro (Difícil)'
                    : difficulty === 'medium'
                      ? 'Nivel Medio (Medium)'
                      : 'Nivel Fácil (Easy)',
              }}
              pairs={pairs}
              targetLang={effectiveLang}
              isPro={true} // Siempre activamos el modo diseño PRO
              onComplete={handleLessonComplete}
              initialCompletedIds={savedProgressIds}
              onProgressChange={(ids) => {
                  const newlyCompleted = ids.filter((id) => !savedProgressIds.includes(id));
                  if (newlyCompleted.length > 0) {
                    const matchedItems = newlyCompleted
                      .map((pid) => pairs.find((p) => p.id === pid))
                      .filter(Boolean)
                      .map((p: any) => ({
                        word: p[effectiveLang] || p.fr || p.zh || p.en || p.word || '',
                        lang: effectiveLang,
                        lessonId,
                        lessonTitle: lesson?.title,
                      }));
                    if (matchedItems.length > 0) {
                      recordPracticedWords(matchedItems);
                    }
                  }
                  setSavedProgressIds(ids);
              }}
              onCorrect={() => {
                  // (Punto 25) Sonido condicional
                  if (!isMuted) {
                      const audio = new Audio('/sounds/correct.mp3');
                      audio.volume = 0.5;
                      audio.play().catch(() => {});
                  }
              }} 
              onError={() => {
                  if (!isMuted && navigator.vibrate) navigator.vibrate(200);
              }}
          />

          {(difficulty === 'medium' || difficulty === 'pro') && (
            <div className="mt-2.5 flex justify-center w-full max-w-4xl">
              <div
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border font-mono text-sm font-black shadow-2xs ${
                  timeLeft <= 20
                    ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                    : 'bg-white text-[#7A5908] border-amber-300/80'
                }`}
              >
                <Clock size={14} />
                <span>Tiempo restante: {formatTime(timeLeft)}</span>
              </div>
            </div>
          )}

        </main>
      </motion.div>

      <AnimatePresence>
        {showExitConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-none shadow-2xl p-6 max-w-sm w-full border border-slate-200"
            >
              <h3 className="text-xl font-black text-slate-900 mb-2">¿Abandonar lección?</h3>
              <p className="text-black mb-6 text-sm">Perderás el progreso de esta sesión si sales ahora.</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowExitConfirm(false)}
                  className="flex-1 py-3 font-bold text-black bg-white rounded-none hover:bg-white transition-colors"
                >
                  Quedarse
                </button>
                <button 
                  onClick={handleExit}
                  className="flex-1 py-3 font-bold text-slate-900 bg-[#D4AF37]/100 rounded-none hover:bg-[#D4AF37]/20 transition-colors shadow-none shadow-red-500/20"
                >
                  Salir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {showResumePrompt && pendingResumeState && (
        <div className="fixed inset-0 bg-white/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-50 border-2 border-orange-950 p-6 md:p-8 max-w-md w-full shadow-2xl text-center rounded-none relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-orange-500" />
            <div className="flex justify-center mb-4 text-orange-600">
              <Sparkles size={40} className="animate-pulse" />
            </div>
            <h3 className="text-[16px] font-serif font-black italic uppercase tracking-wider text-orange-700 mb-2">¿Deseas retomar tu vocabulario?</h3>
            <p className="text-[12px] text-black leading-relaxed mb-6 font-medium">
              Hemos detectado un progreso guardado con <span className="text-slate-900 font-mono font-black">{pendingResumeState.completedIds.length} {pendingResumeState.completedIds.length === 1 ? 'palabra' : 'palabras'}</span> memorizadas. ¿Prefieres reanudar desde donde te quedaste o comenzar de cero?
            </p>
            <div className="flex flex-col gap-2.5">
              <button 
                onClick={() => {
                  setSavedProgressIds(pendingResumeState.completedIds);
                  setDrillKey(prev => prev + 1);
                  setShowResumePrompt(false);
                }} 
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-black text-[12px] uppercase tracking-widest transition-all rounded-none flex items-center justify-center gap-1.5"
              >
                SÍ, REANUDAR DICCIONARIO <ChevronRight size={15} />
              </button>
              <button 
                onClick={() => {
                  localStorage.removeItem(`session_vocab_${lessonId}`);
                  if (typeof window !== 'undefined') {
                    removePausedLesson(`${window.location.pathname}${window.location.search}`);
                  }
                  setSavedProgressIds([]);
                  setDrillKey(prev => prev + 1);
                  setShowResumePrompt(false);
                }} 
                className="w-full py-2.5 border border-slate-700 bg-transparent text-black hover:text-slate-900 font-black text-[14px] uppercase tracking-widest transition-all rounded-none"
              >
                NO, COMENZAR DE CERO
              </button>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {showTimeUpModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/90 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white border-2 border-rose-700 p-6 md:p-8 max-w-md w-full shadow-2xl text-center rounded-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-rose-600 via-red-500 to-rose-600" />
              <div className="relative w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-b from-rose-500 via-red-600 to-rose-700 text-white border border-red-400/75 flex items-center justify-center shadow-[0_5px_0_0_#9f1239,0_14px_28px_-4px_rgba(225,29,72,0.5),inset_0_1.5px_0_rgba(255,255,255,0.45)]">
                <Clock size={30} strokeWidth={2.5} className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]" />
              </div>
              <h3 className="text-base font-serif font-black italic uppercase tracking-wider text-rose-700 mb-2">¡Tiempo Agotado!</h3>
              <p className="text-[11px] text-black leading-relaxed mb-6 uppercase tracking-wider font-semibold">
                El tiempo límite para el nivel de dificultad <strong className="text-slate-950">{difficulty.toUpperCase()}</strong> ha expirado. El Neuro Link se ha desconectado.
              </p>
              <div className="flex flex-col gap-2.5">
                <button 
                  onClick={() => {
                    setShowTimeUpModal(false);
                    setDrillKey(prev => prev + 1);
                    setSavedProgressIds([]);
                    if (typeof window !== 'undefined') {
                      localStorage.removeItem(`session_vocab_${lessonId}`);
                    }
                    if (isCertExam) {
                      setTimeLeft(CERTIFICATION_EXAM_SECONDS);
                      setTimerActive(true);
                    } else if (difficulty === 'medium') {
                      setTimeLeft(180);
                      setTimerActive(true);
                    } else if (difficulty === 'pro') {
                      setTimeLeft(90);
                      setTimerActive(true);
                    }
                  }}
                  className="w-full py-3 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-slate-950 font-black text-[11px] uppercase tracking-widest transition-all rounded-xl shadow-xs"
                >
                  REINTENTAR DIFICULTAD
                </button>
                <button 
                  onClick={handleExit}
                  className="w-full py-2.5 border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900 font-black text-xs uppercase tracking-widest transition-all rounded-xl"
                >
                  SALIR AL DASHBOARD
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
    </MiniVortexTransition>
  );
}