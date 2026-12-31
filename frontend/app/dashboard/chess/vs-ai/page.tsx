'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import CustomChessboard from '@/components/chess/CustomChessboard';
import { Chess, type Move } from 'chess.js';
import {
  Trophy, RotateCcw, ArrowLeft, Brain, History,
  Zap, Target, Undo2, Flag, Sparkles, Loader2, Play
} from 'lucide-react';
import apiClient from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';

interface EngineLevel {
  id: 'principiante' | 'asociado' | 'analista' | 'manager' | 'ceo' | 'titanium';
  label: string;
  elo: number;
  xpReward: number;
  desc: string;
}

const ENGINE_LEVELS: EngineLevel[] = [
  { id: 'principiante', label: 'Novato', elo: 600, xpReward: 10, desc: 'Ideal para practicar aperturas y capturas básicas.' },
  { id: 'asociado', label: 'Aprendiz', elo: 900, xpReward: 20, desc: 'Detecta capturas directas y jaques inmediatos.' },
  { id: 'analista', label: 'Intermedio', elo: 1150, xpReward: 40, desc: 'Evalúa posición y control del centro.' },
  { id: 'manager', label: 'Avanzado', elo: 1400, xpReward: 75, desc: 'Cálculo táctico sólido con búsqueda alfa-beta.' },
  { id: 'ceo', label: 'Maestro', elo: 1750, xpReward: 120, desc: 'Juego exigente de alta precisión táctica.' },
  { id: 'titanium', label: 'Gran Maestro', elo: 2200, xpReward: 250, desc: 'Máxima profundidad y castigo a errores posicionales.' },
];

const QUICK_OPENINGS = [
  { name: 'Estándar', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1' },
  { name: 'Defensa Siciliana', fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2' },
  { name: 'Gambito de Dama', fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3' },
  { name: 'Apertura Italiana', fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4' },
];

function computeMaterialAdvantage(chess: Chess): number {
  const values: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  let score = 0;
  for (const row of chess.board()) {
    for (const sq of row) {
      if (!sq) continue;
      const val = values[sq.type] || 0;
      score += sq.color === 'w' ? val : -val;
    }
  }
  return score;
}

function pickLocalFallbackMove(chess: Chess, levelId: string): Move | null {
  const legal = chess.moves({ verbose: true }) as Move[];
  if (legal.length === 0) return null;

  if (levelId === 'principiante') {
    return legal[Math.floor(Math.random() * legal.length)];
  }

  const pieceVal: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  if (levelId === 'asociado') {
    const good = legal.filter((m) => m.captured || m.san.includes('+'));
    if (good.length > 0) return good[Math.floor(Math.random() * good.length)];
    return legal[Math.floor(Math.random() * legal.length)];
  }

  // Evaluación posicional/material local para Intermedio, Avanzado, Maestro y Gran Maestro
  let bestMove = legal[0];
  let bestScore = Infinity; // El motor juega Negras y busca minimizar el balance blanco
  for (const mv of legal) {
    chess.move(mv);
    if (chess.isCheckmate()) {
      chess.undo();
      return mv;
    }
    let score = 0;
    for (const row of chess.board()) {
      for (const sq of row) {
        if (!sq) continue;
        const v = pieceVal[sq.type] || 0;
        score += sq.color === 'w' ? v : -v;
      }
    }
    if (mv.san.includes('+')) score -= 25;
    chess.undo();
    if (score < bestScore) {
      bestScore = score;
      bestMove = mv;
    }
  }
  return bestMove;
}

export default function ChessVsAIPage() {
  const router = useRouter();
  const { user } = useAuthStore();

  const [game, setGame] = useState(() => new Chess());
  const [openingName, setOpeningName] = useState('Estándar');
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('Tu turno (Blancas)');
  const [isGameOver, setIsGameOver] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<EngineLevel['id']>('manager');
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [pendingFen, setPendingFen] = useState<string | null>(null);
  const [pendingDiff, setPendingDiff] = useState<string | null>(null);

  const activeLevel = useMemo(
    () => ENGINE_LEVELS.find((l) => l.id === difficulty) || ENGINE_LEVELS[3],
    [difficulty]
  );

  const materialBalance = useMemo(() => computeMaterialAdvantage(game), [game]);

  const cognitiveMetrics = useMemo(() => {
    const playerMoves = moveHistory.filter((_, idx) => idx % 2 === 0);
    const totalMoves = playerMoves.length;

    if (totalMoves === 0) {
      return {
        accuracy: 0,
        control: 0,
        style: 'Esperando Apertura',
        desc: 'Realiza tu primer movimiento para activar el análisis cognitivo de tu partida.',
      };
    }

    const captures = playerMoves.filter((m) => m.includes('x')).length;
    const checks = playerMoves.filter((m) => m.includes('+') || m.includes('#')).length;
    const castles = playerMoves.filter((m) => m.includes('O-O')).length;
    const minorPieces = playerMoves.filter((m) => /^[NB]/.test(m)).length;

    let accuracy = 82 + (castles > 0 ? 6 : 0) + checks * 3;
    if (difficulty === 'ceo' || difficulty === 'titanium') accuracy -= totalMoves * 0.5;
    accuracy = Math.max(40, Math.min(98, Math.round(accuracy)));

    let control = 50 + (castles > 0 ? 15 : 0) + Math.round((minorPieces / totalMoves) * 20) + captures * 2;
    control = Math.max(25, Math.min(95, Math.round(control)));

    let style = 'Equilibrado';
    let desc = 'Buen balance entre desarrollo de piezas e iniciativa táctica.';
    if (totalMoves < 3) {
      style = 'Apertura';
      desc = 'Construyendo estructura inicial y desarrollo de piezas menores.';
    } else if (checks > 0 || captures > 0.35 * totalMoves) {
      style = 'Táctico / Agresivo';
      desc = 'Buscas rupturas directas, intercambios activos y presión al rey rival.';
    } else if (castles > 0) {
      style = 'Posicional / Sólido';
      desc = 'Priorizas la seguridad del rey y la coordinación armónica de piezas.';
    }

    return { accuracy, control, style, desc };
  }, [moveHistory, difficulty]);

  useEffect(() => {
    try {
      const savedFen = localStorage.getItem('onix_chess_fen');
      const savedDiff = localStorage.getItem('onix_chess_difficulty');
      if (savedFen) {
        const test = new Chess(savedFen);
        if (!test.isGameOver()) {
          setPendingFen(savedFen);
          setPendingDiff(savedDiff);
          setShowResumePrompt(true);
        } else {
          localStorage.removeItem('onix_chess_fen');
        }
      }
    } catch {
      localStorage.removeItem('onix_chess_fen');
    }
  }, []);

  const finishGame = useCallback((resultLabel: string, finalBoard?: Chess) => {
    setIsGameOver(true);
    setWinner(resultLabel);
    setStatus('Partida Terminada');
    localStorage.removeItem('onix_chess_fen');

    const prevGames = parseInt(localStorage.getItem('onix_chess_total_games') || '0', 10) + 1;
    localStorage.setItem('onix_chess_total_games', String(prevGames));
    apiClient.post('/progress/track-event', { event: 'CHESS_AI_PLAYED' }).catch(() => {});

    if (resultLabel === 'Blancas') {
      const prevWins = parseInt(localStorage.getItem('onix_chess_total_wins') || '0', 10) + 1;
      const prevConsec = parseInt(localStorage.getItem('onix_chess_consec_wins') || '0', 10) + 1;
      localStorage.setItem('onix_chess_total_wins', String(prevWins));
      localStorage.setItem('onix_chess_consec_wins', String(prevConsec));
      localStorage.setItem('onix_chess_won_first', 'true');
      apiClient.post('/progress/track-event', { event: `CHESS_AI_WIN:${difficulty.toUpperCase()}`, increment: true }).catch(() => {});

      const boardObj = finalBoard || game;
      const plies = boardObj.history().length;
      if (plies <= 30) {
        localStorage.setItem('onix_chess_fast_win_15', 'true');
        apiClient.post('/progress/track-event', { event: 'CHESS_FAST_WIN_15' }).catch(() => {});
      }
      if (plies <= 20) {
        localStorage.setItem('onix_chess_fast_win_10', 'true');
        apiClient.post('/progress/track-event', { event: 'CHESS_FAST_WIN_10' }).catch(() => {});
      }
      const hasWhiteQueen = boardObj.board().some((row) => row.some((sq) => sq && sq.color === 'w' && sq.type === 'q'));
      if (hasWhiteQueen) {
        localStorage.setItem('onix_chess_queen_safe_win', 'true');
        apiClient.post('/progress/track-event', { event: 'CHESS_QUEEN_SAFE_WIN' }).catch(() => {});
      }
      if (difficulty === 'manager') localStorage.setItem('onix_chess_won_manager', 'true');
      if (difficulty === 'ceo' || difficulty === 'titanium') localStorage.setItem('onix_chess_won_ceo', 'true');
    } else {
      localStorage.setItem('onix_chess_consec_wins', '0');
    }
  }, [difficulty, game]);

  const startNewGame = useCallback((customFen?: string, customName?: string) => {
    const next = customFen ? new Chess(customFen) : new Chess();
    setGame(next);
    setMoveHistory(next.history());
    setOpeningName(customName || 'Estándar');
    setIsGameOver(false);
    setWinner(null);
    setIsLoading(false);
    setStatus(next.turn() === 'w' ? 'Tu turno (Blancas)' : 'Turno del Simulador...');
    localStorage.removeItem('onix_chess_fen');
  }, []);

  const handleUndoMove = () => {
    if (isLoading || isGameOver || moveHistory.length === 0) return;
    const copy = new Chess(game.fen());
    copy.undo();
    if (copy.turn() === 'b' && copy.history().length > 0) {
      copy.undo();
    }
    setGame(copy);
    setMoveHistory(copy.history());
    setStatus('Tu turno (Blancas)');
    localStorage.setItem('onix_chess_fen', copy.fen());
  };

  const handleResign = () => {
    if (isGameOver) return;
    finishGame('Negras (Abandono)');
  };

  const onDrop = async (sourceSquare: string, targetSquare: string) => {
    if (isGameOver || isLoading || game.turn() !== 'w') return false;

    const gameCopy = new Chess(game.fen());
    let moveResult: Move | null = null;
    try {
      moveResult = gameCopy.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q',
      });
    } catch {
      return false;
    }

    if (!moveResult) return false;

    setGame(gameCopy);
    setMoveHistory(gameCopy.history());
    localStorage.setItem('onix_chess_fen', gameCopy.fen());
    localStorage.setItem('onix_chess_difficulty', difficulty);

    if (moveResult.san.includes('+') || moveResult.san.includes('#')) {
      if (!localStorage.getItem('onix_chess_check_given')) {
        localStorage.setItem('onix_chess_check_given', 'true');
        apiClient.post('/progress/track-event', { event: 'CHESS_CHECK_GIVEN' }).catch(() => {});
      }
    }

    if (gameCopy.isGameOver()) {
      const res = gameCopy.isCheckmate() ? 'Blancas' : 'Tablas';
      finishGame(res, gameCopy);
      return true;
    }

    setIsLoading(true);
    setStatus(`Simulador (${activeLevel.label}) pensando...`);
    const userMoveFen = gameCopy.fen();

    try {
      const response = await apiClient.post(
        '/chess/engine-move',
        { fen: userMoveFen, difficulty },
        { timeout: 8000 }
      );

      if (response.data?.move_uci) {
        const aiGameCopy = new Chess(userMoveFen);
        aiGameCopy.move(response.data.move_uci);
        setGame(aiGameCopy);
        setMoveHistory(aiGameCopy.history());
        localStorage.setItem('onix_chess_fen', aiGameCopy.fen());

        if (response.data.game_over) {
          const winVal = response.data.result === '1-0' ? 'Blancas' : response.data.result === '0-1' ? 'Negras' : 'Tablas';
          finishGame(winVal);
        } else {
          setStatus('Tu turno (Blancas)');
        }
      }
    } catch {
      // Respaldo autónomo local si el servidor tarda o falla
      const localGame = new Chess(userMoveFen);
      const fallbackMv = pickLocalFallbackMove(localGame, difficulty);
      if (fallbackMv) {
        localGame.move(fallbackMv);
        setGame(localGame);
        setMoveHistory(localGame.history());
        localStorage.setItem('onix_chess_fen', localGame.fen());
        if (localGame.isGameOver()) {
          finishGame(localGame.isCheckmate() ? 'Negras' : 'Tablas');
        } else {
          setStatus('Tu turno (Blancas)');
        }
      } else {
        finishGame('Blancas');
      }
    } finally {
      setIsLoading(false);
    }

    return true;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-black font-sans flex flex-col">
      {/* HEADER BLANCO */}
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
              Simulador Cognitivo · {activeLevel.label} ({activeLevel.elo} ELO)
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 bg-amber-50 text-black border border-amber-300 rounded-xl">
              Tu ELO: {user?.chess_tactical_elo ?? 800}
            </span>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* COLUMNA IZQUIERDA: NIVELES Y PANEL COGNITIVO */}
        <div className="lg:col-span-5 space-y-3 order-2 lg:order-1">
          {/* Selector de 6 Niveles */}
          <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-black uppercase tracking-widest text-black flex items-center gap-1.5">
                <Target size={14} className="text-amber-700" /> Nivel del Simulador (6 Niveles)
              </p>
              <span className="text-[11px] font-black font-mono text-amber-800 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded-md">
                +{activeLevel.xpReward} XP al ganar
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {ENGINE_LEVELS.map((lvl) => {
                const selected = difficulty === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    disabled={isLoading}
                    onClick={() => setDifficulty(lvl.id)}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      selected
                        ? 'bg-amber-400 border-amber-500 text-black shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-black hover:bg-slate-100'
                    }`}
                  >
                    <p className="text-xs font-black uppercase truncate">{lvl.label}</p>
                    <p className="text-[10px] font-mono font-bold text-black/80">{lvl.elo} ELO</p>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-black bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
              {activeLevel.desc}
            </p>
          </div>

          {/* Estado de Partida + Análisis Cognitivo */}
          <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                {isLoading ? (
                  <Loader2 size={15} className="animate-spin text-amber-700" />
                ) : (
                  <Zap size={15} className="text-amber-700" />
                )}
                <span className="text-xs font-black uppercase tracking-wider text-black">{status}</span>
              </div>
              <span className="text-[11px] font-mono font-black px-2 py-0.5 bg-slate-100 border border-slate-200 rounded-md text-black">
                Material: {materialBalance > 0 ? `+${materialBalance}` : materialBalance}
              </span>
            </div>

            {isGameOver && (
              <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Trophy size={18} className="text-amber-700 shrink-0" />
                  <div>
                    <p className="text-xs font-black uppercase text-black">Resultado: {winner}</p>
                    <p className="text-[11px] font-medium text-black">Apertura: {openingName}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => startNewGame()}
                  className="px-3 py-1.5 bg-amber-400 hover:bg-amber-500 border border-amber-500 rounded-lg text-xs font-black uppercase text-black"
                >
                  Revancha
                </button>
              </div>
            )}

            {/* Métricas cognitivas */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                <p className="text-[10px] font-black uppercase tracking-wider text-black">Precisión Táctica</p>
                <p className="text-base font-black font-mono text-black mt-0.5">{cognitiveMetrics.accuracy}%</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                <p className="text-[10px] font-black uppercase tracking-wider text-black">Control Posicional</p>
                <p className="text-base font-black font-mono text-black mt-0.5">{cognitiveMetrics.control}%</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-wider text-amber-800 flex items-center gap-1">
                <Brain size={12} /> Estilo: {cognitiveMetrics.style}
              </p>
              <p className="text-xs font-medium text-black leading-snug">{cognitiveMetrics.desc}</p>
            </div>

            {/* Aperturas rápidas */}
            <div className="space-y-1.5">
              <p className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1">
                <Sparkles size={11} className="text-amber-700" /> Practicar Apertura
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_OPENINGS.map((op) => (
                  <button
                    key={op.name}
                    type="button"
                    disabled={isLoading}
                    onClick={() => startNewGame(op.fen, op.name)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors ${
                      openingName === op.name
                        ? 'bg-amber-100 border-amber-400 text-black'
                        : 'bg-white border-slate-200 text-black hover:bg-slate-100'
                    }`}
                  >
                    {op.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Historial */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 max-h-28 overflow-y-auto">
              <p className="text-[10px] font-black uppercase tracking-widest text-black mb-1 flex items-center gap-1">
                <History size={11} className="text-amber-700" /> Jugadas ({moveHistory.length})
              </p>
              {moveHistory.length === 0 ? (
                <p className="text-xs text-black font-medium">Mueve una pieza blanca para iniciar.</p>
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

            {/* Controles */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-1">
              <button
                type="button"
                onClick={() => startNewGame()}
                className="py-2 px-1.5 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black rounded-xl text-[10px] sm:text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1"
              >
                <RotateCcw size={13} /> Nueva
              </button>
              <button
                type="button"
                onClick={handleUndoMove}
                disabled={isLoading || isGameOver || moveHistory.length === 0}
                className="py-2 px-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-black rounded-xl text-[10px] sm:text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1 disabled:opacity-40"
              >
                <Undo2 size={13} /> Deshacer
              </button>
              <button
                type="button"
                onClick={handleResign}
                disabled={isGameOver}
                className="py-2 px-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 rounded-xl text-[10px] sm:text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1 disabled:opacity-40"
              >
                <Flag size={13} /> Rendirse
              </button>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: TABLERO BLANCO */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex items-center justify-center">
          <div className="w-full max-w-[600px] bg-white border border-slate-200 rounded-2xl p-2.5 sm:p-4 shadow-md">
            <div className="w-full aspect-square rounded-xl overflow-hidden border-4 border-[#5c3618] shadow-inner bg-[#5c3618]">
              <CustomChessboard
                fen={game.fen()}
                onDrop={({ sourceSquare, targetSquare }) => onDrop(sourceSquare, targetSquare)}
                disabled={isGameOver || isLoading}
              />
            </div>
          </div>
        </div>
      </main>

      {/* MODAL REANUDAR PARTIDA */}
      {showResumePrompt && pendingFen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 max-w-sm w-full shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-center mx-auto text-amber-700">
              <Play size={22} />
            </div>
            <div>
              <h3 className="text-base font-black uppercase text-black">Partida en Progreso</h3>
              <p className="text-xs font-medium text-black mt-1">
                Tienes una partida guardada en nivel <strong className="uppercase">{pendingDiff || 'manager'}</strong>. ¿Deseas reanudarla?
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowResumePrompt(false);
                  startNewGame();
                }}
                className="py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-xl text-xs font-black uppercase text-black"
              >
                Nueva
              </button>
              <button
                type="button"
                onClick={() => {
                  const resumed = new Chess(pendingFen);
                  setGame(resumed);
                  setMoveHistory(resumed.history());
                  if (pendingDiff && ENGINE_LEVELS.some((l) => l.id === pendingDiff)) {
                    setDifficulty(pendingDiff as EngineLevel['id']);
                  }
                  setShowResumePrompt(false);
                }}
                className="py-2.5 bg-amber-400 hover:bg-amber-500 border border-amber-500 rounded-xl text-xs font-black uppercase text-black"
              >
                Reanudar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
