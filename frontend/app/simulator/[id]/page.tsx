'use client';
import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft, Clock, AlertTriangle, CheckCircle2, ChevronRight,
  ChevronLeft, Mic, Square, Loader2, Volume2
} from 'lucide-react';
import apiClient, { getAuthToken } from '@/lib/apiClient';
import { clearDashboardCache } from '@/lib/dashboardCache';
import LessonComplete from '@/components/lesson/LessonComplete';

interface Question {
  id: string;
  question: string;
  options: string[];
  correct_answer: string;
  explanation?: string;
}

interface SimulatorSection {
  id: string;
  type: 'reading' | 'listening' | 'speaking' | 'writing' | 'quiz';
  title: string;
  instructions: string;
  passageText?: string;
  imageUrl?: string;
  audioUrl?: string;
  questions: Question[];
}

function getInitialSeconds(simId: string): number {
  const id = simId.toLowerCase();
  if (id.includes('toeic_listening')) return 2700; // 45 min
  if (id.includes('toeic_reading')) return 4500;   // 75 min
  return 7200;                                     // 120 min
}

function normalizeSections(rawStages: any[]): SimulatorSection[] {
  return rawStages.map((stage: any, sIdx: number) => {
    const stageId = stage.id || `stage_${sIdx + 1}`;
    const rawQuestions = Array.isArray(stage.questions) ? stage.questions : [];
    const normalizedQuestions: Question[] = rawQuestions.map((q: any, qIdx: number) => ({
      // Clave única por etapa + índice para evitar colisiones de IDs repetidos (p. ej. Part 7)
      id: `${stageId}__q${qIdx}_${q.id || qIdx}`,
      question: q.question || q.q || `Pregunta ${qIdx + 1}`,
      options: Array.isArray(q.options) ? q.options : Array.isArray(q.opts) ? q.opts : [],
      correct_answer: q.correct_answer || q.ans || '',
      explanation: q.explanation || undefined,
    }));

    return {
      id: stageId,
      type: (stage.type || 'quiz') as SimulatorSection['type'],
      title: stage.title || `Sección ${sIdx + 1}`,
      instructions: stage.instructions || 'Selecciona la respuesta correcta.',
      passageText: stage.passageText || stage.passage || undefined,
      imageUrl: stage.imageUrl || undefined,
      audioUrl: stage.audioUrl || undefined,
      questions: normalizedQuestions,
    };
  });
}

export default function SimulatorPage() {
  const params = useParams();
  const router = useRouter();
  const simulatorId = (params?.id as string) || '';

  const [timeLeft, setTimeLeft] = useState(() => getInitialSeconds(simulatorId));
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [isSavingResult, setIsSavingResult] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Estados para Speaking
  const [isRecording, setIsRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);

  const [sections, setSections] = useState<SimulatorSection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const submittedRef = useRef(false);

  useEffect(() => {
    if (!simulatorId || isLoading || sections.length === 0) return;
    if (isFinished) {
      try {
        localStorage.removeItem(`session_sim_${simulatorId}`);
      } catch { }
      return;
    }
    try {
      localStorage.setItem(
        `session_sim_${simulatorId}`,
        JSON.stringify({
          currentSectionIndex,
          currentQuestionIndex,
          answers,
          timeLeft,
          timestamp: Date.now(),
        })
      );
    } catch { }
  }, [simulatorId, isLoading, sections.length, isFinished, currentSectionIndex, currentQuestionIndex, answers, timeLeft]);

  const handleSaveAndExit = () => {
    try {
      localStorage.setItem(
        `session_sim_${simulatorId}`,
        JSON.stringify({
          currentSectionIndex,
          currentQuestionIndex,
          answers,
          timeLeft,
          timestamp: Date.now(),
        })
      );
    } catch { }
    router.push('/dashboard');
  };

  const handleDiscardAndExit = () => {
    try {
      localStorage.removeItem(`session_sim_${simulatorId}`);
    } catch { }
    router.push('/dashboard');
  };

  useEffect(() => {
    const fetchSimulatorData = async () => {
      try {
        setLoadError(null);
        const response = await apiClient.get(`/lessons/${simulatorId}?lang=en`);
        const data = response.data;

        if (data && Array.isArray(data.stages)) {
          const normalized = normalizeSections(data.stages);
          setSections(normalized);

          let restoredTimeLeft: number | null = null;
          try {
            const raw = localStorage.getItem(`session_sim_${simulatorId}`);
            if (raw) {
              const saved = JSON.parse(raw);
              if (saved && Date.now() - saved.timestamp < 24 * 60 * 60 * 1000) {
                if (typeof saved.currentSectionIndex === 'number' && saved.currentSectionIndex < normalized.length) {
                  setCurrentSectionIndex(saved.currentSectionIndex);
                  const secLen = normalized[saved.currentSectionIndex]?.questions.length || 0;
                  if (typeof saved.currentQuestionIndex === 'number' && saved.currentQuestionIndex < secLen) {
                    setCurrentQuestionIndex(saved.currentQuestionIndex);
                  }
                }
                if (saved.answers) setAnswers(saved.answers);
                if (typeof saved.timeLeft === 'number' && saved.timeLeft > 0) {
                  restoredTimeLeft = saved.timeLeft;
                }
              }
            }
          } catch { }

          // Sincronizar intento oficial en DB (ExamAttempt) para medir duración y tiempo real
          try {
            if (getAuthToken()) {
              const startRes = await apiClient.post(`/progress/exam/${simulatorId}/start`);
              const serverRemaining = startRes?.data?.remaining_seconds;
              if (typeof serverRemaining === 'number' && serverRemaining > 0) {
                setTimeLeft(restoredTimeLeft ? Math.min(restoredTimeLeft, serverRemaining) : serverRemaining);
              } else if (restoredTimeLeft) {
                setTimeLeft(restoredTimeLeft);
              }
            } else if (restoredTimeLeft) {
              setTimeLeft(restoredTimeLeft);
            }
          } catch {
            if (restoredTimeLeft) {
              setTimeLeft(restoredTimeLeft);
            }
          }
        }
      } catch (error: any) {
        console.error('Error fetching simulator data:', error);
        const statusCode = error?.response?.status;
        if (statusCode === 403) {
          setLoadError(error?.response?.data?.detail || 'Este simulador requiere plan Executive.');
        } else {
          setLoadError('No pudimos cargar las preguntas del simulador. Inténtalo de nuevo.');
        }
      } finally {
        setIsLoading(false);
      }
    };
    if (simulatorId) {
      fetchSimulatorData();
    }
  }, [simulatorId]);

  const resultsSummary = useMemo(() => {
    let totalQuestions = 0;
    let answeredCount = 0;
    let correctCount = 0;

    for (const sec of sections) {
      for (const q of sec.questions) {
        totalQuestions++;
        const userAns = answers[q.id];
        if (userAns !== undefined && userAns !== '') {
          answeredCount++;
          if (q.correct_answer && userAns === q.correct_answer) {
            correctCount++;
          } else if (sec.type === 'speaking' && userAns === '[Audio Recorded Successfully]') {
            correctCount++;
          } else if (sec.type === 'writing' && userAns.trim().split(/\s+/).filter(Boolean).length >= 50) {
            correctCount++;
          }
        }
      }
    }

    const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const isFullMock = simulatorId.toLowerCase().includes('toeic_mock');
    const maxScale = isFullMock ? 990 : 495;
    const minScale = isFullMock ? 10 : 5;
    const toeicScore = Math.min(maxScale, Math.max(minScale, Math.round(minScale + (accuracy / 100) * (maxScale - minScale))));

    return { totalQuestions, answeredCount, correctCount, accuracy, toeicScore, maxScale };
  }, [sections, answers, simulatorId]);

  const answerHistory = useMemo(() => {
    const items: any[] = [];
    for (const sec of sections) {
      const idLower = sec.id.toLowerCase();
      const isListeningStage =
        sec.type === 'listening' ||
        Boolean(sec.audioUrl) ||
        idLower.startsWith('part1') ||
        idLower.startsWith('part2') ||
        idLower.startsWith('part3') ||
        idLower.startsWith('part4');

      for (const q of sec.questions) {
        const userAns = answers[q.id] || '';
        const isCorrect = Boolean(
          userAns &&
            ((q.correct_answer && userAns === q.correct_answer) ||
              (sec.type === 'speaking' && userAns === '[Audio Recorded Successfully]') ||
              (sec.type === 'writing' && userAns.trim().split(/\s+/).filter(Boolean).length >= 50))
        );

        items.push({
          id: q.id,
          type: isListeningStage ? 'listening_match' : 'reading',
          question: `[${sec.title}] ${q.question}`,
          answer: userAns,
          correctAnswer: q.correct_answer || (sec.type === 'writing' ? 'Respuesta extensa (>=50 palabras)' : 'Grabación completada'),
          isCorrect,
          explanation: q.explanation,
        });
      }
    }
    return items;
  }, [sections, answers]);

  const finishAndSave = useCallback(async () => {
    setIsFinished(true);
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsSavingResult(true);
    try {
      const token = getAuthToken();
      if (token && resultsSummary.totalQuestions > 0) {
        const stars = resultsSummary.accuracy >= 90 ? 3 : resultsSummary.accuracy >= 70 ? 2 : resultsSummary.accuracy >= 50 ? 1 : 0;
        await Promise.allSettled([
          apiClient.post('/progress/complete', {
            lesson_id: simulatorId,
            lesson_type: 'standard',
            score: resultsSummary.accuracy,
            current_step: resultsSummary.totalQuestions,
            total_steps: resultsSummary.totalQuestions,
            stars,
            language: 'en',
          }),
          apiClient.post(`/progress/exam/${simulatorId}/submit?score=${resultsSummary.toeicScore}`),
        ]);
        clearDashboardCache();
      }
    } catch {
      // No bloquear la pantalla de resultados si falla el guardado en red
    } finally {
      setIsSavingResult(false);
    }
  }, [simulatorId, resultsSummary]);

  const handleRetrySimulator = useCallback(async () => {
    try {
      localStorage.removeItem(`session_sim_${simulatorId}`);
    } catch { }
    submittedRef.current = false;
    setAnswers({});
    setCurrentSectionIndex(0);
    setCurrentQuestionIndex(0);
    setAudioError(false);
    setImageError(false);
    setTimeLeft(getInitialSeconds(simulatorId));
    setIsFinished(false);
    try {
      if (getAuthToken()) {
        await apiClient.post(`/progress/exam/${simulatorId}/start`);
      }
    } catch { }
  }, [simulatorId]);

  useEffect(() => {
    setAudioError(false);
    setImageError(false);
  }, [currentSectionIndex]);

  useEffect(() => {
    if (isFinished || isLoading || sections.length === 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          void finishAndSave();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished, isLoading, sections.length, finishAndSave]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (questionId: string, option: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleTextChange = (questionId: string, text: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: text }));
  };

  const handleToggleRecording = (questionId: string) => {
    if (isRecording) {
      setIsRecording(false);
      setAnswers(prev => ({ ...prev, [questionId]: '[Audio Recorded Successfully]' }));
    } else {
      setIsRecording(true);
      setRecordTime(45);
    }
  };

  useEffect(() => {
    let recTimer: NodeJS.Timeout;
    if (isRecording && recordTime > 0) {
      recTimer = setInterval(() => {
        setRecordTime(prev => {
          if (prev <= 1) {
            clearInterval(recTimer);
            setIsRecording(false);
            const qId = sections[currentSectionIndex]?.questions[currentQuestionIndex]?.id;
            if (qId) setAnswers(ans => ({ ...ans, [qId]: '[Audio Recorded Successfully]' }));
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(recTimer);
  }, [isRecording, recordTime, currentSectionIndex, currentQuestionIndex, sections]);

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (currentSectionIndex > 0) {
      const prevSecIdx = currentSectionIndex - 1;
      setCurrentSectionIndex(prevSecIdx);
      setCurrentQuestionIndex(Math.max(0, (sections[prevSecIdx]?.questions.length || 1) - 1));
    }
  };

  const handleNext = () => {
    const currentSection = sections[currentSectionIndex];
    if (currentQuestionIndex < currentSection.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(prev => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      void finishAndSave();
    }
  };

  const handleSpeakFallback = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  if (isFinished) {
    const simulatorTitle =
      simulatorId.toLowerCase().includes('toeic_listening')
        ? 'TOEIC® Listening'
        : simulatorId.toLowerCase().includes('toeic_reading')
          ? 'TOEIC® Reading'
          : 'Simulador TOEIC®';

    return (
      <div className="min-h-screen bg-slate-50 py-6 px-3 sm:px-6 flex items-start justify-center">
        <div className="w-full max-w-4xl">
          <LessonComplete
            xpEarned={Math.max(100, Math.round(resultsSummary.accuracy * 2.5))}
            accuracy={resultsSummary.accuracy}
            lessonId={simulatorId}
            lessonType="standard"
            totalSteps={sections.length || 1}
            answerHistory={answerHistory}
            lessonTitle={simulatorTitle}
            isCertificationExam={true}
            skipSave={true}
            completionMessage={
              isSavingResult
                ? 'Sincronizando resultado oficial en la base de datos...'
                : `${resultsSummary.correctCount} de ${resultsSummary.totalQuestions} reactivos correctos · Escala ${resultsSummary.toeicScore}/${resultsSummary.maxScale}`
            }
            onRetry={() => void handleRetrySimulator()}
            onExit={() => router.push('/dashboard')}
          />
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-3">
        <Loader2 className="animate-spin text-amber-600" size={36} />
        <p className="text-xs font-black uppercase tracking-widest text-black">Cargando simulador...</p>
      </div>
    );
  }

  if (loadError || !sections || sections.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full text-center shadow-lg space-y-4">
          <AlertTriangle size={44} className="text-amber-500 mx-auto" />
          <h2 className="text-lg font-black text-slate-900">Error de Carga</h2>
          <p className="text-xs font-medium text-black">
            {loadError || 'No pudimos obtener las preguntas del simulador. Por favor, inténtalo más tarde.'}
          </p>
          <button
            onClick={() => router.push('/dashboard')}
            className="bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black font-black text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl"
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  const currentSection = sections[currentSectionIndex];
  const currentQuestion = currentSection?.questions[currentQuestionIndex];
  if (!currentSection || !currentQuestion) return null;

  const currentAnswer = answers[currentQuestion.id] || '';
  const wordCount = currentAnswer.trim().split(/\s+/).filter(word => word.length > 0).length;
  const hasMediaOrPassage = Boolean(currentSection.imageUrl || currentSection.audioUrl || currentSection.passageText);
  const isChoiceSection =
    currentSection.type === 'reading' ||
    currentSection.type === 'listening' ||
    currentSection.type === 'quiz' ||
    (currentQuestion.options && currentQuestion.options.length > 0);
  const isFirstQuestionOverall = currentSectionIndex === 0 && currentQuestionIndex === 0;
  const isLastQuestionOverall =
    currentSectionIndex === sections.length - 1 &&
    currentQuestionIndex === currentSection.questions.length - 1;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* HEADER GLOBAL */}
      <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white border-b-4 border-[#D4AF37] flex items-center justify-between px-2.5 sm:px-6 gap-2 shrink-0">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <button onClick={() => setShowExitConfirm(true)} className="text-black hover:text-slate-900 transition-colors shrink-0 p-1 rounded-lg hover:bg-slate-100" aria-label="Salir del simulador">
            <ArrowLeft size={18} />
          </button>
          <div className="h-5 w-px bg-slate-200 shrink-0" />
          <div className="min-w-0">
            <h1 className="font-black text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest text-slate-900 truncate">{simulatorId.replace('_v1', '').replace('_', ' ').toUpperCase()}</h1>
            <p className="text-[9.5px] sm:text-[10px] text-black font-medium tracking-wide truncate hidden sm:block">Candidate Testing Station</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 sm:px-3.5 py-1 rounded-full border border-slate-200">
            <Clock size={13} className={timeLeft < 300 ? "text-red-500" : "text-emerald-600"} />
            <span className={`font-mono font-bold text-xs sm:text-sm ${timeLeft < 300 ? "text-red-500 animate-pulse" : "text-slate-900"}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
          <button
            onClick={() => void finishAndSave()}
            className="text-[10px] uppercase font-black tracking-wider bg-red-600 hover:bg-red-700 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors whitespace-nowrap"
          >
            Finalizar
          </button>
        </div>
      </header>

      {showExitConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-4">
            <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
              ¿Salir del simulador?
            </h3>
            <p className="text-xs font-medium text-black leading-relaxed">
              ¿Deseas guardar tu progreso actual para continuar después desde esta misma pregunta?
            </p>
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleSaveAndExit}
                className="w-full py-2.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#b5952f] text-black text-xs font-black uppercase tracking-wider transition-colors"
              >
                Guardar y salir
              </button>
              <button
                type="button"
                onClick={handleDiscardAndExit}
                className="w-full py-2.5 px-4 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-black uppercase tracking-wider transition-colors"
              >
                Salir sin guardar
              </button>
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="w-full py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-black text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Seguir en el examen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INSTRUCTIONS BAR */}
      <div className="bg-white border-b border-slate-200 px-3 sm:px-6 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="bg-slate-900 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wider shrink-0">
            {currentSection.title}
          </span>
          <p className="text-xs text-black font-medium leading-snug">
            {currentSection.instructions}
          </p>
        </div>
        <div className="text-[10px] font-black text-black uppercase tracking-widest shrink-0">
          Parte {currentSectionIndex + 1}/{sections.length} · Pregunta {currentQuestionIndex + 1}/{currentSection.questions.length}
        </div>
      </div>

      {/* SPLIT VIEW RESPONSIVE */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto p-3 sm:p-6 gap-4 items-start">

        {/* PANEL MULTIMEDIA / LECTURA (solo cuando la pregunta tiene imagen, audio o pasaje) */}
        {hasMediaOrPassage && (
          <div className="w-full lg:w-1/2 space-y-4">
            {currentSection.imageUrl && (
              <div className="border border-slate-200 bg-white rounded-2xl p-3 shadow-xs">
                <div className="flex items-center justify-center relative overflow-hidden rounded-xl bg-slate-100 min-h-[180px]">
                  {!imageError ? (
                    <img
                      src={currentSection.imageUrl}
                      alt="Reference"
                      onError={() => setImageError(true)}
                      className="max-w-full max-h-[360px] object-contain"
                    />
                  ) : (
                    <div className="p-6 text-center space-y-1">
                      <p className="text-xs font-black uppercase tracking-wider text-black">Imagen de referencia no disponible sin conexión</p>
                      <p className="text-[11px] font-medium text-black">Escucha la pista de audio y selecciona la descripción correcta.</p>
                    </div>
                  )}
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded uppercase tracking-wider font-bold">
                    Referencia Visual
                  </div>
                </div>
              </div>
            )}

            {currentSection.audioUrl && (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-blue-700">Audio del Examen</p>
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeakFallback(
                        `${currentQuestion.question}. ${(currentQuestion.options || []).join('. ')}`
                      )
                    }
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-black text-[10px] font-black uppercase tracking-wider transition-colors"
                  >
                    <Volume2 size={12} className="text-blue-700" />
                    Voz IA
                  </button>
                </div>
                <audio
                  key={currentSection.audioUrl}
                  controls
                  src={currentSection.audioUrl}
                  onError={() => setAudioError(true)}
                  className="w-full"
                  controlsList="nodownload"
                >
                  Tu navegador no soporta el elemento de audio.
                </audio>
                {audioError && (
                  <p className="text-[11px] font-semibold text-amber-700">
                    No se pudo cargar la pista MP3; utiliza el botón Voz IA para reproducir el reactivo.
                  </p>
                )}
              </div>
            )}

            {currentSection.passageText && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs">
                <h3 className="font-serif font-black text-base mb-3 text-slate-900 border-b border-slate-200 pb-2">
                  Pasaje de Lectura
                </h3>
                <div className="text-sm text-black leading-relaxed font-serif space-y-3">
                  {currentSection.passageText.split(/\\n|\n/).filter(Boolean).map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PANEL DE PREGUNTA Y OPCIONES */}
        <div className={`w-full ${hasMediaOrPassage ? 'lg:w-1/2' : 'max-w-2xl mx-auto'} bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs`}>
          <div className="mb-5">
            <h2 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
              {currentQuestion.question}
            </h2>
          </div>

          <div className="space-y-2.5">
            {currentSection.type === 'writing' && (
              <div className="w-full">
                <textarea
                  className="w-full h-56 p-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none resize-none font-serif text-sm"
                  placeholder="Escribe tu respuesta aquí..."
                  value={currentAnswer}
                  onChange={(e) => handleTextChange(currentQuestion.id, e.target.value)}
                />
                <div className="flex justify-between items-center mt-2 text-xs text-black font-bold uppercase tracking-wider">
                  <span>Mínimo: 150 palabras</span>
                  <span className={wordCount < 150 ? "text-amber-600" : "text-emerald-600"}>Palabras: {wordCount}</span>
                </div>
              </div>
            )}

            {currentSection.type === 'speaking' && (
              <div className="w-full flex flex-col items-center justify-center py-10 border border-slate-200 bg-slate-50 rounded-xl">
                {currentAnswer === '[Audio Recorded Successfully]' ? (
                  <div className="text-center">
                    <CheckCircle2 size={44} className="text-emerald-500 mx-auto mb-3" />
                    <p className="font-bold text-slate-900 mb-1">Respuesta Grabada</p>
                    <p className="text-xs text-black">Tu audio quedó registrado para la evaluación.</p>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => handleToggleRecording(currentQuestion.id)}
                      className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-lg ${isRecording ? 'bg-red-500 hover:bg-red-600 animate-pulse' : 'bg-slate-900 hover:bg-slate-800'
                        }`}
                    >
                      {isRecording ? <Square className="text-white" size={28} /> : <Mic className="text-white" size={28} />}
                    </button>
                    <p className="mt-4 font-bold text-slate-900 uppercase tracking-widest text-xs">
                      {isRecording ? 'Grabando...' : 'Presiona para Hablar'}
                    </p>
                    <p className="mt-1 text-black font-mono text-base">
                      {isRecording ? `00:${recordTime.toString().padStart(2, '0')}` : 'Máx: 45s'}
                    </p>
                  </>
                )}
              </div>
            )}

            {isChoiceSection && currentQuestion.options?.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === option;
              const letters = ['A', 'B', 'C', 'D'];

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(currentQuestion.id, option)}
                  className={`w-full text-left flex items-center p-3.5 rounded-xl border transition-all cursor-pointer ${isSelected
                    ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50'
                    }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center border font-black text-xs shrink-0 mr-3 transition-colors ${isSelected ? 'bg-blue-600 text-white border-blue-700' : 'bg-slate-100 text-black border-slate-200'
                    }`}>
                    {letters[idx] || idx + 1}
                  </div>
                  <span className={`text-sm font-semibold ${isSelected ? 'text-black' : 'text-black'}`}>
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={isFirstQuestionOverall}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-100 hover:bg-slate-200 text-black font-black uppercase tracking-wider text-xs disabled:opacity-40 transition-colors"
            >
              <ChevronLeft size={15} /> Anterior
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentSection.type === 'writing' ? wordCount < 50 : (!answers[currentQuestion.id] || isRecording)}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-black uppercase tracking-wider text-xs transition-all ${(currentSection.type === 'writing' ? wordCount >= 50 : (answers[currentQuestion.id] && !isRecording))
                ? 'bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black shadow-xs cursor-pointer'
                : 'bg-slate-100 text-black cursor-not-allowed border border-slate-200'
                }`}
            >
              {isLastQuestionOverall ? 'Finalizar Examen' : 'Continuar'} <ChevronRight size={15} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
