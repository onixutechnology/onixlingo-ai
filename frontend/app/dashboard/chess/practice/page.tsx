'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import Cookies from 'js-cookie';
import { Chess, type Move, type Square } from 'chess.js';
import CustomChessboard from '@/components/chess/CustomChessboard';
import { useUIStore } from '@/store/uiStore';
import { BASE_MODULES } from '../chess-data';
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  Loader2,
  RotateCcw,
  Target,
  XCircle,
  BookOpen,
  Star as Sparkles
} from 'lucide-react';

import { API_ORIGIN } from '@/lib/apiClient';
import { clearDashboardCache } from '@/lib/dashboardCache';
import { savePausedLesson, removePausedLesson } from '@/lib/resumeLessons';

const API_URL = API_ORIGIN;
const FALLBACK_FEN = '3k4/8/8/3p4/8/8/8/3R2K1 w - - 0 1';
const BASE_INDEX_MAP = new Map<string, number>(BASE_MODULES.map((b, i) => [b.id, i]));
const LESSON_DATA_CACHE = new Map<string, LessonData>();

type LessonData = {
  id?: string | number;
  title?: string;
  instruction?: string;
  explanation?: string;
  fen?: string;
  solution?: string;
};

type ArenaStatus = 'playing' | 'correct' | 'wrong' | 'gameover';

function sanitizeFEN(fen?: string | null): string {
  if (!fen || typeof fen !== 'string' || !fen.trim()) return 'start';
  try {
    const test = new Chess();
    test.load(fen.trim());
    return fen.trim();
  } catch {
    return FALLBACK_FEN;
  }
}

function PracticeArena() {
  const params = useSearchParams();
  const router = useRouter();
  const lessonId = params.get('lessonId');
  const { userTier, energy, chessPuzzlesToday, regenerateEnergy } = useUIStore();
  const chessSubmittedRef = useRef(false);

  useEffect(() => {
    regenerateEnergy();
  }, [lessonId, regenerateEnergy]);

  const [lessonData, setLessonData] = useState<LessonData | null>(null);
  const [fen, setFen] = useState('start');
  const [status, setStatus] = useState<ArenaStatus>('playing');
  const [feedback, setFeedback] = useState('Sigue el objetivo de arriba y mueve la pieza en el tablero.');
  const [mistakes, setMistakes] = useState(0);
  const [showGuide, setShowGuide] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [lastMoveSquares, setLastMoveSquares] = useState<{ from?: string; to?: string }>({});

  const gameRef = useRef(new Chess());
  const mountedRef = useRef(true);
  const hasLoadedOnceRef = useRef(false);

  const isFreePlay = lessonData?.solution === 'FREE_PLAY';

  const nextLesson = useMemo(() => {
    if (!lessonId || lessonId === 'daily-puzzle') return null;
    const idx = BASE_INDEX_MAP.get(lessonId);
    if (idx === undefined || idx + 1 >= BASE_MODULES.length) return null;
    const candidate = BASE_MODULES[idx + 1];
    if (userTier === 'free' && !candidate.id.startsWith('lvl1-mod1-')) {
      return null;
    }
    return candidate;
  }, [lessonId, userTier]);

  const isFreeUnitCap = useMemo(() => {
    if (!lessonId || userTier !== 'free') return false;
    const idx = BASE_INDEX_MAP.get(lessonId);
    if (idx === undefined || idx + 1 >= BASE_MODULES.length) return false;
    return !BASE_MODULES[idx + 1].id.startsWith('lvl1-mod1-');
  }, [lessonId, userTier]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const syncFen = useCallback(() => {
    setFen(gameRef.current.fen());
  }, []);

  const saveProgress = useCallback(async () => {
    const token = Cookies.get('access_token');
    if (!token || !lessonId || chessSubmittedRef.current) return;
    chessSubmittedRef.current = true;

    // Consume 15% de energía si es plan gratuito e incrementa el contador
    const { consumeEnergy, addChessPuzzle, userTier } = useUIStore.getState();
    if (userTier === 'free') {
      consumeEnergy(15);
      addChessPuzzle();
    }

    try {
      if (typeof window !== 'undefined') {
        removePausedLesson(`${window.location.pathname}${window.location.search}`);
      }
      const rawCache = sessionStorage.getItem('onix_chess_cache');
      const parsed = rawCache ? JSON.parse(rawCache) : {};
      const prevCompleted: string[] = Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [];
      if (!prevCompleted.includes(lessonId)) {
        const nextCompleted = [...prevCompleted, lessonId];
        sessionStorage.setItem(
          'onix_chess_cache',
          JSON.stringify({
            ...parsed,
            completedLessons: nextCompleted,
            stats: parsed.stats
              ? { ...parsed.stats, puzzlesSolved: nextCompleted.length }
              : undefined,
          })
        );
      }
    } catch {}

    try {
      await fetch(`${API_URL}/api/v1/chess/progress`, {
        method: 'POST',
        headers: {
          Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lesson_id: lessonId,
          status: 'completed',
        }),
      });
      clearDashboardCache();
    } catch (error) {
      console.error('Error guardando progreso:', error);
    }
  }, [lessonId]);

  const loadPosition = useCallback((data: LessonData) => {
    try {
      if (data?.title && typeof window !== 'undefined') {
        savePausedLesson({
          section: 'Ajedrez',
          title: data.title,
          href: `${window.location.pathname}${window.location.search}`,
        });
      }
    } catch {}
    let safeFen = sanitizeFEN(data?.fen);
    
    try {
      if (data?.solution && data.solution !== 'FREE_PLAY' && safeFen !== 'start') {
        const solution = data.solution.trim();
        if (/^[a-h][1-8][a-h][1-8]$/.test(solution)) {
          const fromSquare = solution.slice(0, 2);
          const temp = new Chess(safeFen);
          const piece = temp.get(fromSquare as Square);
          if (piece && piece.color !== temp.turn()) {
            const parts = safeFen.split(' ');
            parts[1] = piece.color;
            safeFen = parts.join(' ');
          }
        }
      }

      const nextGame = new Chess();
      if (safeFen !== 'start') {
        nextGame.load(safeFen);
      }
      chessSubmittedRef.current = false;
      gameRef.current = nextGame;
      setFen(nextGame.fen());
      setStatus('playing');
      setMistakes(0);
      setShowGuide(false);
      setLastMoveSquares({});
      setIsBotThinking(false);
      setFeedback('Sigue el objetivo de arriba y mueve la pieza en el tablero.');
    } catch (error) {
      console.error('Error cargando FEN:', error);
      const fallback = new Chess();
      fallback.load(FALLBACK_FEN);
      gameRef.current = fallback;
      setFen(fallback.fen());
      setFeedback('Se cargó una posición segura de respaldo.');
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchLesson = async () => {
      if (!lessonId) {
        setIsLoading(false);
        return;
      }

      const token = Cookies.get('access_token');
      if (!token) {
        router.push('/login');
        return;
      }

      let targetLessonId = lessonId;
      if (lessonId === 'daily-puzzle') {
        const dias = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
        const hoy = dias[new Date().getDay()];
        targetLessonId = `daily-puzzle-${hoy}`;
      }

      const safeToken = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
      const baseIdx = BASE_INDEX_MAP.get(lessonId);
      const baseLesson = baseIdx !== undefined ? BASE_MODULES[baseIdx] : undefined;

      // Precarga en segundo plano la siguiente lección para que "Siguiente Lección" sea instantáneo
      const prefetchNext = () => {
        if (!nextLesson || LESSON_DATA_CACHE.has(nextLesson.id)) return;
        router.prefetch(`/dashboard/chess/practice?lessonId=${nextLesson.id}`);
        fetch(`${API_URL}/api/v1/chess/lessons/${nextLesson.id}`, {
          headers: { Authorization: safeToken },
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((nextData: LessonData | null) => {
            if (!nextData) return;
            const nIdx = BASE_INDEX_MAP.get(nextLesson.id);
            const nBase = nIdx !== undefined ? BASE_MODULES[nIdx] : undefined;
            if (nBase) {
              nextData.title = nBase.title;
              if (!nextData.instruction || nextData.instruction === 'Encuentra el mejor movimiento.') {
                nextData.instruction = nBase.desc;
              }
            }
            LESSON_DATA_CACHE.set(nextLesson.id, nextData);
          })
          .catch(() => {});
      };

      const cachedLesson = LESSON_DATA_CACHE.get(targetLessonId);
      if (cachedLesson) {
        hasLoadedOnceRef.current = true;
        setLessonData(cachedLesson);
        loadPosition(cachedLesson);
        setIsLoading(false);
        prefetchNext();
        return;
      }

      if (!hasLoadedOnceRef.current) {
        setIsLoading(true);
      }

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        let data: LessonData | null = null;
        try {
          const res = await fetch(`${API_URL}/api/v1/chess/lessons/${targetLessonId}`, {
            headers: { Authorization: safeToken },
            signal: controller.signal,
          });
          if (res.ok) {
            data = await res.json();
          }
        } finally {
          clearTimeout(timeoutId);
        }

        if (!data) {
          if (baseLesson) {
            data = {
              id: lessonId,
              title: baseLesson.title,
              instruction: baseLesson.desc,
              explanation: '¡Excelente práctica! Has completado el ejercicio de ajedrez.',
              fen: 'start',
              solution: 'FREE_PLAY',
            };
          } else {
            throw new Error('No se pudo cargar la lección de ajedrez');
          }
        } else if (baseLesson) {
          data.title = baseLesson.title;
          if (!data.instruction || data.instruction === 'Encuentra el mejor movimiento.') {
            data.instruction = baseLesson.desc;
          }
        } else if (lessonId === 'daily-puzzle') {
          data.title = "Reto Diario: Cálculo Táctico";
          data.instruction = "Resuelve el rompecabezas táctico del día para mantener tu racha.";
        }

        if (cancelled || !mountedRef.current) return;
        hasLoadedOnceRef.current = true;
        LESSON_DATA_CACHE.set(targetLessonId, data);
        setLessonData(data);
        loadPosition(data);
        prefetchNext();
      } catch (error) {
        console.error('Error cargando lección:', error);
        if (!cancelled && mountedRef.current) setLessonData(null);
      } finally {
        if (!cancelled && mountedRef.current) setIsLoading(false);
      }
    };
    fetchLesson();
    return () => {
      cancelled = true;
    };
  }, [lessonId, loadPosition, router, nextLesson]);

  useEffect(() => {
    if (!isFreePlay && mistakes >= 3) {
      setShowGuide(true);
      setFeedback('¡Guía visual activada! Observa los cuadros marcados en verde.');
    }
  }, [mistakes, isFreePlay]);

  const playBotMove = useCallback(async () => {
    if (!isFreePlay || gameRef.current.isGameOver()) return;

    setIsBotThinking(true);
    setFeedback('El Sistema está pensando...');

    await new Promise((resolve) => setTimeout(resolve, 400));
    const legalMoves = gameRef.current.moves({ verbose: true }) as Move[];

    if (legalMoves.length === 0) {
      setIsBotThinking(false);
      setStatus('gameover');
      setFeedback('¡Fin de la partida!');
      await saveProgress();
      return;
    }

    const randomMove = legalMoves[Math.floor(Math.random() * legalMoves.length)];
    gameRef.current.move({
      from: randomMove.from,
      to: randomMove.to,
      promotion: randomMove.promotion ?? 'q',
    });

    setLastMoveSquares({ from: randomMove.from, to: randomMove.to });
    syncFen();
    setIsBotThinking(false);

    if (gameRef.current.isGameOver()) {
      setStatus('gameover');
      setFeedback('¡Fin de la partida!');
      await saveProgress();
      return;
    }

    setStatus('playing');
    setFeedback('Tu turno.');
  }, [isFreePlay, saveProgress, syncFen]);

  const onDrop = useCallback(
    ({ sourceSquare, targetSquare }: { sourceSquare: Square; targetSquare: Square }) => {
      if (!lessonData || isBotThinking || status === 'correct' || status === 'gameover' || !targetSquare) return;

      const moveUci = `${sourceSquare}${targetSquare}`;
      const rawSol = lessonData.solution?.trim() || '';
      const solution = rawSol.toLowerCase() === 'o-o' ? 'e1g1' : rawSol;

      let moveResult: Move | null = null;
      try {
        moveResult = gameRef.current.move({
          from: sourceSquare,
          to: targetSquare,
          promotion: 'q',
        });
      } catch {
        return;
      }

      if (!moveResult) return;

      setLastMoveSquares({ from: sourceSquare, to: targetSquare });
      syncFen();

      if (isFreePlay) {
        if (gameRef.current.isGameOver()) {
          setStatus('gameover');
          setFeedback('¡Fin de la partida!');
          void saveProgress();
          return;
        }
        void playBotMove();
        return;
      }

      const moveSan = moveResult.san?.trim() || '';

      if (solution && (solution === moveUci || solution === moveSan)) {
        setStatus('correct');
        setShowGuide(false);
        setFeedback(lessonData.explanation || '¡Brillante! Solución encontrada.');
        import('canvas-confetti')
          .then(({ default: fireConfetti }) => {
            fireConfetti({
              particleCount: 180,
              spread: 90,
              colors: ['#4ade80', '#818cf8', '#facc15'],
            });
          })
          .catch(() => {});
        void saveProgress();
        return;
      }

      gameRef.current.undo();
      syncFen();
      setLastMoveSquares({});
      setMistakes((prev) => prev + 1);
      setStatus('wrong');
      setFeedback('Movimiento incorrecto. Analiza bien el tablero.');
    },
    [isBotThinking, isFreePlay, lessonData, playBotMove, saveProgress, status, syncFen]
  );

  const handleReset = useCallback(() => {
    if (!lessonData) return;
    loadPosition(lessonData);
    setFeedback('Tablero reiniciado. Analiza tu jugada.');
  }, [lessonData, loadPosition]);

  const forceHint = useCallback(() => {
    setShowGuide(true);
    setFeedback('Pista visual activada. Observa los cuadros verdes.');
  }, []);

  // Preparar pista visual de la solución (si showGuide está activo)
  const solutionHint = useMemo(() => {
    if (showGuide && lessonData?.solution && lessonData.solution !== 'FREE_PLAY') {
      const solution = lessonData.solution.trim();
      if (/^[a-h][1-8][a-h][1-8]$/.test(solution)) {
        return {
          from: solution.slice(0, 2),
          to: solution.slice(2, 4),
        };
      }
    }
    return null;
  }, [showGuide, lessonData]);

  if (userTier === 'free' && (chessPuzzlesToday >= 2 || energy < 15)) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-black p-4 sm:p-6 font-sans">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-xl text-center space-y-5">
          <div className="w-14 h-14 bg-amber-50 border border-amber-300 rounded-2xl text-amber-700 flex items-center justify-center mx-auto">
            <Target size={28} />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-black">
              {chessPuzzlesToday >= 2 ? "Límite Diario de Puzzles" : "Energía Insuficiente"}
            </h2>
            <p className="text-xs sm:text-sm text-black font-medium leading-relaxed mt-2">
              {chessPuzzlesToday >= 2
                ? "En el Plan Free estás limitado a resolver 2 puzzles de ajedrez al día."
                : `Cada puzzle de ajedrez consume 15% de energía. Tu energía actual es de ${energy}%.`}
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => router.push('/planes')}
              className="w-full py-3 bg-amber-400 hover:bg-amber-500 text-black font-black text-xs uppercase tracking-wider rounded-xl border border-amber-500 transition-all"
            >
              Subir a Pro / Executive
            </button>
            <button
              type="button"
              onClick={() => router.push('/dashboard/chess')}
              className="w-full py-2.5 border border-slate-300 bg-slate-100 hover:bg-slate-200 text-black font-black text-xs uppercase tracking-wider rounded-xl transition-all"
            >
              Volver al Menú
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-3 text-black">
        <Loader2 className="animate-spin text-amber-600" size={40} />
        <p className="text-xs font-black uppercase tracking-widest text-black">Preparando tablero...</p>
      </div>
    );
  }

  if (!lessonData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-black px-6 text-center">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-md w-full shadow-lg">
          <Target size={48} className="text-amber-700 mx-auto mb-4" />
          <h2 className="text-xl font-black text-black mb-2">Lección no disponible</h2>
          <p className="text-sm text-black font-medium mb-6">No pudimos cargar la práctica de ajedrez.</p>
          <Link href="/dashboard/chess" className="inline-block px-6 py-3 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 rounded-xl font-black text-xs uppercase tracking-wider">
            Volver al Menú
          </Link>
        </div>
      </div>
    );
  }

  const moveHistory = gameRef.current.history();
  const currentTurn = gameRef.current.turn() === 'w' ? 'Blancas' : 'Negras';

  return (
    <div className="min-h-screen bg-slate-50 text-black font-sans flex flex-col">
      {/* HEADER SUPERIOR BLANCO */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 h-14 flex items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <Link
              href="/dashboard/chess"
              className="inline-flex items-center gap-1 text-black hover:bg-slate-200 font-black text-[11px] sm:text-xs uppercase tracking-wider bg-slate-100 px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 shrink-0"
            >
              <ArrowLeft size={14} /> Atrás
            </Link>
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 text-black hover:bg-amber-500 font-black text-xs uppercase tracking-wider bg-amber-400 px-3 py-1.5 rounded-xl border border-amber-500 shrink-0"
            >
              Inicio
            </Link>
            <span className="hidden md:inline-block text-xs font-black uppercase tracking-wider text-black truncate ml-2">
              {lessonData.title || 'Práctica de Ajedrez'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {userTier === 'free' ? (
              <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-xl">
                <div className="relative w-12 h-4 bg-white rounded-sm border border-slate-300 p-0.5 flex items-center overflow-hidden">
                  <div
                    className={`h-full rounded-[1px] transition-all duration-500 ${
                      energy > 50 ? 'bg-emerald-500' : energy > 20 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${energy}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-black font-mono leading-none">
                    {energy}%
                  </span>
                </div>
                <span className="text-[10px] font-black uppercase text-black hidden sm:inline">Energía</span>
              </div>
            ) : (
              <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 bg-teal-50 text-teal-900 border border-teal-200 rounded-xl">
                Energía Ilimitada
              </span>
            )}
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL COMPACTO Y RESPONSIVE */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-2.5 pt-2 pb-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-1.5 sm:gap-4 items-start content-start">
        {/* PANEL COMPACTO DE INSTRUCCIONES Y CONTROLES */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-xs space-y-2.5">
            {/* Badges + Título compacto */}
            <div className="space-y-1.5 pb-2.5 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`px-2 py-0.5 rounded-md border text-[10px] font-black uppercase tracking-wider ${
                  isFreePlay
                    ? 'bg-teal-50 text-teal-900 border-teal-200'
                    : 'bg-amber-50 text-black border-amber-300'
                }`}>
                  {isFreePlay ? 'Práctica Libre' : 'Entrenamiento Táctico'}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[10px] font-black uppercase text-black">
                  Turno: {currentTurn}
                </span>
                {!isFreePlay && mistakes > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-200 text-[10px] font-black flex items-center gap-1">
                    <AlertTriangle size={11} /> {mistakes} Errores
                  </span>
                )}
                {isBotThinking && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-black border border-amber-300 text-[10px] font-black flex items-center gap-1">
                    <Loader2 size={11} className="animate-spin" /> Pensando...
                  </span>
                )}
              </div>

              <h1 className="text-base sm:text-lg font-black text-black leading-snug tracking-tight border-l-4 border-amber-400 pl-2.5">
                {lessonData.title || 'Práctica de Ajedrez'}
              </h1>
            </div>

            {/* Bloque unificado: Objetivo + Análisis Activo */}
            <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200">
              <div className="bg-amber-50/70 px-3 py-2.5">
                <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-0.5 flex items-center gap-1.5">
                  {isFreePlay ? <Bot size={12} /> : <Sparkles size={12} />}
                  Objetivo
                </p>
                <p className="text-xs sm:text-sm font-semibold text-black leading-snug">
                  {lessonData.instruction || 'Analiza la posición y realiza el mejor movimiento en el tablero.'}
                </p>
              </div>

              <div className={`px-3 py-2.5 flex items-start gap-2.5 transition-colors ${
                status === 'correct'
                  ? 'bg-teal-50 text-teal-950'
                  : status === 'wrong'
                    ? 'bg-rose-50 text-rose-950'
                    : 'bg-white text-black'
              }`}>
                {status === 'correct' ? (
                  <CheckCircle2 className="shrink-0 w-4 h-4 mt-0.5 text-teal-700" />
                ) : status === 'wrong' ? (
                  <XCircle className="shrink-0 w-4 h-4 mt-0.5 text-rose-700" />
                ) : (
                  <Lightbulb className="shrink-0 w-4 h-4 mt-0.5 text-amber-700" />
                )}
                <div className="min-w-0">
                  <p className="font-black text-[10px] uppercase tracking-widest text-black">
                    {status === 'correct' ? '¡Brillante!' : status === 'wrong' ? 'Movimiento Incorrecto' : status === 'gameover' ? 'Partida Terminada' : 'Análisis Activo'}
                  </p>
                  <p className="text-xs font-medium text-black leading-snug mt-0.5">{feedback}</p>
                </div>
              </div>
            </div>

            {/* Registro de Jugadas compacto */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1 shrink-0">
                <BookOpen size={11} className="text-amber-700" /> Jugadas:
              </span>
              {moveHistory.length === 0 ? (
                <span className="text-xs font-medium text-black">Sin movimientos aún</span>
              ) : (
                <div className="flex flex-wrap gap-1">
                  {moveHistory.map((mv, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[11px] font-mono font-bold text-black">
                      {idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}.` : ''}{mv}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Botones de Acción */}
            <div className="pt-1">
              {status === 'correct' || status === 'gameover' ? (
                nextLesson ? (
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => router.push(`/dashboard/chess/practice?lessonId=${nextLesson.id}`)}
                      className="w-full py-2.5 px-3 bg-amber-400 hover:bg-amber-500 text-black rounded-xl font-black text-xs uppercase tracking-wider border border-amber-500 flex items-center justify-center gap-1.5 transition-all"
                    >
                      Siguiente Lección <ChevronRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => router.push('/dashboard/chess')}
                      className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-black rounded-xl font-black text-xs uppercase tracking-wider border border-slate-300 flex items-center justify-center gap-1.5 transition-all"
                    >
                      Volver al Menú
                    </button>
                  </div>
                ) : isFreeUnitCap ? (
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => router.push('/planes')}
                      className="w-full py-2.5 px-3 bg-amber-400 hover:bg-amber-500 text-black rounded-xl font-black text-xs uppercase tracking-wider border border-amber-500 flex items-center justify-center gap-1.5 transition-all"
                    >
                      Desbloquear Bloques II–X (Pro / Exec) <ChevronRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => router.push('/dashboard/chess')}
                      className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-black rounded-xl font-black text-xs uppercase tracking-wider border border-slate-300 flex items-center justify-center gap-1.5 transition-all"
                    >
                      Volver al Menú
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => router.push('/dashboard/chess')}
                    className="w-full py-2.5 bg-amber-400 hover:bg-amber-500 text-black rounded-xl font-black text-xs uppercase tracking-wider border border-amber-500 flex items-center justify-center gap-1.5 transition-all"
                  >
                    Continuar Ruta <ChevronRight size={15} />
                  </button>
                )
              ) : (
                <div className={`grid gap-2 ${isFreePlay ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="py-2 bg-slate-100 hover:bg-slate-200 text-black rounded-xl font-black text-xs uppercase tracking-wider border border-slate-300 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <RotateCcw size={13} /> Reiniciar
                  </button>

                  {!isFreePlay && (
                    <button
                      type="button"
                      onClick={forceHint}
                      disabled={showGuide}
                      className="py-2 bg-amber-50 hover:bg-amber-100 text-black rounded-xl font-black text-xs uppercase tracking-wider border border-amber-300 flex items-center justify-center gap-1.5 disabled:opacity-50 transition-all"
                    >
                      <Lightbulb size={13} className="text-amber-700" /> Ver Guía
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* TABLERO EN TARJETA BLANCA */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex items-center justify-center">
          <div className="w-full max-w-[580px] bg-white border border-slate-200 rounded-2xl p-1.5 sm:p-4 shadow-md">
            <div className="w-full aspect-square rounded-xl overflow-hidden border-4 border-[#5c3618] shadow-inner bg-[#5c3618]">
              <CustomChessboard
              fen={fen}
              onDrop={onDrop}
              disabled={isBotThinking || status === 'correct' || status === 'gameover'}
              lastMove={lastMoveSquares}
              hint={solutionHint}
            />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-amber-600">
        <Loader2 className="animate-spin" size={40} />
      </div>
    }>
      <PracticeArena />
    </Suspense>
  );
}
