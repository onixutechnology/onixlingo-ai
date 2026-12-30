'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { useRouter } from 'next/navigation';
import { 
  Crown, Target, Shield, Flame, 
  Layers, Swords, Star, Play, Loader2, Brain,
  ChevronRight, Zap, Trophy, ArrowLeft
} from 'lucide-react';

import dynamic from 'next/dynamic';
import { BASE_MODULES, LOGICAL_MODULES } from './chess-data';
import apiClient from '@/lib/apiClient';
import { fetchDashboardDataCached } from '@/lib/dashboardCache';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/uiStore';
import PracticeReminderWidget from '@/components/dashboard/PracticeReminderWidget';
import { AdBanner } from '@/components/ads/AdBanner';
import MiniVortexTransition from '@/components/MiniVortexTransition';

import { ChessHeaderStats } from './components/ChessHeaderStats';
import { ChessLeaderboardWidget, ChessTrophiesWidget } from './components/ChessStatsWidgets';
import { ChessLevelAccordion } from './components/ChessLevelAccordion';

const UpgradeModal = dynamic(() => import('@/components/pro/UpgradeModal').then(m => m.UpgradeModal), { ssr: false });

const CHESS_ICONS = [Shield, Zap, Crown, Target, Layers, Swords, Flame];
const COLORS = [
  'from-blue-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-pink-600',
  'from-purple-500 to-violet-600',
  'from-cyan-500 to-blue-600',
  'from-slate-700 to-slate-900'
];

const BASE_MODULES_MAP = new Map(BASE_MODULES.map(b => [b.id, b]));

const MODULES_UI_CONFIG = LOGICAL_MODULES.map((mod, idx) => {
  const lessons = mod.lessonIds.map(l_id => {
    const base = BASE_MODULES_MAP.get(l_id);
    return {
      id: base?.id || l_id,
      title: base?.title || l_id,
      desc: base?.desc || '',
      completed: false
    };
  });
  
  return {
    id: mod.id,
    title: mod.title,
    desc: mod.desc,
    level: mod.level,
    icon: CHESS_ICONS[idx % CHESS_ICONS.length],
    color: COLORS[idx % COLORS.length],
    locked: idx > 0,
    lessons
  };
});

export default function ChessLobbyPage() {
  const router = useRouter();
  const { user, updateUser } = useAuthStore();
  const { userTier, setUserTier, energy, checkAndResetDailyLimits } = useUIStore();
  
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);

  const modules = useMemo(() => {
    const completedSet = new Set(completedLessonIds);
    return MODULES_UI_CONFIG.map((mod, index) => ({
      ...mod,
      locked: userTier === 'free' && index > 0,
      lessons: mod.lessons.map((lesson) => ({
        ...lesson,
        completed: completedSet.has(lesson.id),
      })),
    }));
  }, [completedLessonIds, userTier]);
  const [stats, setStats] = useState({ tacticalElo: 800, arenaElo: 1200, puzzlesSolved: 0 });
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [expandedLevel, setExpandedLevel] = useState<number | null>(1);

  useEffect(() => {
    checkAndResetDailyLimits();
  }, [checkAndResetDailyLimits]);

  useEffect(() => {
    try {
      const cachedRaw = sessionStorage.getItem('onix_chess_cache');
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached?.completedLessons) {
          setCompletedLessonIds(cached.completedLessons);
        }
        if (cached?.stats) setStats(cached.stats);
        if (Array.isArray(cached?.arenaLeaderboard)) setLeaderboard(cached.arenaLeaderboard);
        setIsLoading(false);
      }
    } catch {}

    const fetchCoreData = async () => {
      let completedLessons: string[] = [];
      let latestTacticalElo = 800;
      let latestArenaElo = 1200;

      try {
        const [cacheSettled, chessSettled, arenaSettled] = await Promise.allSettled([
          fetchDashboardDataCached(),
          apiClient.get('/chess/progress'),
          apiClient.get('/chess/arena-summary'),
        ]);

        const cache = cacheSettled.status === 'fulfilled' ? cacheSettled.value : null;
        const userData = cache?.userRes;
        const chessData = chessSettled.status === 'fulfilled' ? chessSettled.value?.data : null;
        const arenaData = arenaSettled.status === 'fulfilled' ? arenaSettled.value?.data : null;

        if (!userData && chessSettled.status === 'rejected') {
          const err = chessSettled.reason;
          const isAbort = err?.code === 'ERR_CANCELED' || err?.message === 'canceled' || err?.name === 'AbortError';
          const is401 = err?.response?.status === 401;
          if (!isAbort && !is401) throw err;
          return;
        }

        const realArenaBoard = Array.isArray(arenaData?.leaderboard) ? arenaData.leaderboard : null;
        if (realArenaBoard) {
          setLeaderboard(realArenaBoard);
        }

        latestTacticalElo = userData?.chess_tactical_elo ?? 800;
        latestArenaElo = userData?.chess_elo ?? 1200;
        if (userData) {
          const rawTier = String(userData?.membership?.tier || userData?.tier || 'free').toLowerCase();
          const normalizedTier =
            rawTier === 'titanium' || rawTier === 'executive'
              ? 'executive'
              : rawTier === 'pro' || userData?.is_pro
                ? 'pro'
                : 'free';
          setUserTier(normalizedTier);
          updateUser({
            tier: rawTier,
            is_pro: normalizedTier !== 'free',
            chess_elo: userData.chess_elo,
            chess_tactical_elo: userData.chess_tactical_elo,
          });
        }
        completedLessons = chessData?.completed_lessons || [];
        const streakDays = chessData?.streak_days ?? 0;
        const chessXp = chessData?.xp ?? completedLessons.length * 15;
        const winRate = chessData?.win_rate ?? arenaData?.stats?.win_rate ?? null;
        const accuracy = chessData?.accuracy ?? null;

        setCompletedLessonIds(completedLessons);
        const nextStats = {
          tacticalElo: latestTacticalElo,
          shadowElo: latestArenaElo,
          arenaElo: latestArenaElo,
          puzzlesSolved: completedLessons.length,
          streakDays,
          xp: chessXp,
          winRate,
          accuracy,
        };
        setStats(nextStats as any);
        try {
          const prev = JSON.parse(sessionStorage.getItem('onix_chess_cache') || '{}');
          sessionStorage.setItem('onix_chess_cache', JSON.stringify({
            ...prev,
            completedLessons,
            stats: nextStats,
            ...(realArenaBoard ? { arenaLeaderboard: realArenaBoard } : {}),
          }));
        } catch {}
      } catch (e) {
        console.error("⚠️ Error de conexión:", e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCoreData();
    const prefetchTimer = window.setTimeout(() => {
      router.prefetch('/dashboard');
      router.prefetch('/dashboard/chess/vs-ai');
      router.prefetch('/dashboard/chess/arena');
      router.prefetch('/dashboard/chess/practice');
    }, 450);
    return () => window.clearTimeout(prefetchTimer);
  }, [updateUser, setUserTier, userTier, router]);

  const getChessLeaderboard = () => {
    const myArenaElo = Number(user?.chess_elo ?? stats.arenaElo ?? 1200) || 1200;

    if (leaderboard.length > 0 && leaderboard.some((item) => typeof item.chess_elo === 'number')) {
      return leaderboard.map((item, idx) => {
        const elo = Number(item.chess_elo ?? 1200) || 1200;
        return {
          rank: item.rank ?? idx + 1,
          name: item.username || 'Jugador',
          count: `${elo} ELO`,
          elo,
          tierLabel: item.tier_label || 'Asociado',
          matchesPlayed: Number(item.matches_played || 0),
          winRate: item.win_rate ?? null,
          isMe: Boolean(item.is_me),
        };
      });
    }

    return [
      {
        rank: 1,
        name: user?.username || 'Tú',
        count: `${myArenaElo} ELO`,
        elo: myArenaElo,
        tierLabel: myArenaElo >= 1400 ? 'Club' : 'Asociado',
        matchesPlayed: 0,
        winRate: null,
        isMe: true,
      },
    ];
  };

  if (isLoading) {
    return null;
  }

  return (
    <MiniVortexTransition>
    <div className="min-h-screen bg-transparent text-slate-900 font-sans pb-24 relative overflow-hidden">

      {/* ─── HEADER SUPERIOR UNIFICADO ─── */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-2.5 sm:px-6 pt-[14px] pb-3 sm:py-0 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-2 shadow-xs">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined' && window.history.length > 1) {
                router.back();
              } else {
                router.push('/dashboard');
              }
            }}
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            aria-label="Volver a la página anterior"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Atrás</span>
          </button>
          <Link
            href="/dashboard"
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            aria-label="Regresar a la página principal"
          >
            <span>Inicio</span>
          </Link>
          <BrandLogo className="w-7 h-7 sm:w-10 sm:h-10 shrink-0" />
          <span className="font-black text-[13px] sm:text-base tracking-tight uppercase text-black whitespace-nowrap">
            OnixLingo <span className="text-amber-700">Ajedrez</span>
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/dashboard/leaderboard?tab=ranking&from=chess"
            className="px-2 sm:px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] sm:text-xs font-black text-black transition-colors uppercase tracking-wider flex items-center gap-1 shrink-0 whitespace-nowrap"
          >
            <Trophy size={13} className="text-[#D4AF37]" /> Ranking
          </Link>
        </div>
      </nav>
      
      {/* WRAPPER PRINCIPAL CON ANUNCIOS */}
      <div className="max-w-full mx-auto flex flex-col xl:flex-row gap-6 pt-4 px-3.5 sm:px-4 relative z-10">
        
        {/* ESPACIO PUBLICITARIO IZQUIERDO */}
        <div className="hidden xl:block w-[160px] shrink-0">
          <div className="sticky top-20 flex justify-center w-full">
            <AdBanner slot="1234567890" style={{ display: 'inline-block', width: '160px', height: '600px' }} />
          </div>
        </div>

        {/* CONTENEDOR CENTRAL */}
        <div className="flex-1 min-w-0 max-w-[1860px] mx-auto w-full flex flex-col gap-3.5">

          {/* HEADER HERO (~17% más compacto) */}
          <div className="bg-white/95 border border-[#D4AF37]/45 rounded-xl p-2.5 sm:p-3 shadow-sm">
            <div className="w-full">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#D4AF37]/15 text-[#78590b] border border-[#D4AF37]/35 text-[8.5px] font-black uppercase tracking-wider">
                  <Crown size={10} /> Titanium Chess Academy
                </div>
                {userTier === 'free' ? (
                  <div className="flex items-center">
                    <div className="relative w-14 h-4 bg-slate-900 rounded-[4px] border border-slate-700 p-0.5 flex items-center overflow-hidden">
                      <div 
                        className={`h-full rounded-[2px] transition-all duration-500 ${
                          energy > 50 
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-400' 
                            : energy > 20 
                              ? 'bg-gradient-to-r from-amber-500 to-yellow-400' 
                              : 'bg-gradient-to-r from-rose-600 to-rose-400 animate-pulse'
                        }`}
                        style={{ width: `${energy}%` }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-[8.5px] font-black text-white font-mono leading-none">
                        {energy}%
                      </span>
                    </div>
                  </div>
                ) : (
                  <span className="text-[8.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#D4AF37]/15 text-[#78590b] border border-[#D4AF37]/35">
                    Energía Ilimitada
                  </span>
                )}
              </div>
              
              <ChessHeaderStats user={user} stats={stats} />
            </div>
          </div>

          {/* CONTENIDO PRINCIPAL */}
          <div className="w-full space-y-3.5">
            
            {/* TARJETA: PUZZLE DIARIO (~20% más compacta) */}
            <div className="flex items-center justify-between px-1 -mb-1.5">
              <span className="text-[10.5px] font-black uppercase tracking-widest text-slate-800">
                1. Evaluación y Reto Diario
              </span>
              <span className="text-[9.5px] font-bold text-slate-600 uppercase tracking-wider">
                Evaluación
              </span>
            </div>
            <Link href="/dashboard/chess/practice?lessonId=daily-puzzle" className="block">
              <div className="bg-gradient-to-r from-amber-50/80 via-white to-white border border-[#D4AF37]/50 border-l-4 border-l-[#D4AF37] rounded-xl px-2.5 py-1.5 shadow-sm group cursor-pointer hover:border-[#D4AF37] transition-all flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#D4AF37] to-[#b5952f] flex items-center justify-center text-slate-950 shadow-sm shrink-0">
                    <Star size={12} fill="currentColor" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-[7.5px] bg-red-100 text-red-800 px-1 py-0.2 rounded border border-red-200 font-black uppercase">Difícil</span>
                      <span className="text-[7.5px] bg-emerald-100 text-emerald-800 px-1 py-0.2 rounded border border-emerald-200 font-black uppercase">+25 XP</span>
                    </div>
                    <h3 className="text-[10.5px] font-black text-black leading-tight">Reto Diario: Cálculo Táctico</h3>
                    <p className="text-[8.5px] font-medium text-black leading-snug mt-0.5">Resuelve el problema de hoy para mantener tu racha.</p>
                  </div>
                </div>
                
                <div className="bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 px-2 py-1 rounded-lg font-black text-[9px] uppercase tracking-wider flex items-center gap-1 shrink-0 transition-colors">
                  <Play size={10} fill="currentColor" /> Resolver
                </div>
              </div>
            </Link>

            {/* SECCIÓN: MODOS DE JUEGO (~20% más compacta) */}
            <div className="flex items-center justify-between px-1 -mb-1.5">
              <span className="text-[10.5px] font-black uppercase tracking-widest text-slate-800">
                2. Herramientas y Modos de Juego
              </span>
              <span className="text-[9.5px] font-bold text-slate-600 uppercase tracking-wider">
                Simulador y PvP
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <Link href="/dashboard/chess/vs-ai" className="block">
                <div className="bg-gradient-to-r from-blue-50/75 via-white to-white border border-blue-300 border-l-4 border-l-blue-600 p-2.5 rounded-xl shadow-sm hover:border-blue-500 transition-all group cursor-pointer h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 bg-blue-600 text-white rounded-lg flex items-center justify-center shrink-0">
                        <Brain size={14} />
                      </div>
                      <span className="text-[8.5px] font-black uppercase tracking-wider text-blue-700">Cognitive Engine</span>
                    </div>
                    <h3 className="text-[11.5px] font-black text-black mb-0.5 leading-tight">Jugar contra el Simulador</h3>
                    <p className="text-[9.5px] font-medium text-black mb-2 leading-snug">Pon a prueba tu pensamiento estratégico contra el Simulador en 6 niveles: Novato hasta Gran Maestro.</p>
                  </div>
                  <div className="flex items-center gap-1 text-blue-700 text-[10px] font-black uppercase tracking-wider mt-auto">
                    Entrar al Lab <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>

              <Link href="/dashboard/chess/arena" className="block">
                <div className="bg-gradient-to-r from-blue-50/75 via-white to-white border border-blue-300 border-l-4 border-l-blue-600 p-2.5 rounded-xl shadow-sm hover:border-blue-500 transition-all group cursor-pointer h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 bg-blue-600 text-white rounded-lg flex items-center justify-center shrink-0">
                        <Swords size={14} />
                      </div>
                      <span className="text-[8.5px] font-black uppercase tracking-wider text-blue-700">Matchmaking Realtime</span>
                    </div>
                    <h3 className="text-[11.5px] font-black text-black mb-0.5 leading-tight">Arena PvP (Multijugador)</h3>
                    <p className="text-[9.5px] font-medium text-black mb-2 leading-snug">Enfréntate en vivo a otros estudiantes con control de tiempo Bullet, Blitz y Rapid por ELO.</p>
                  </div>
                  <div className="flex items-center gap-1 text-blue-700 text-[10px] font-black uppercase tracking-wider mt-auto">
                    Entrar a la Arena <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>

            {/* PANEL DE COMPETENCIA Y HÁBITOS (~20% más compacto) */}
            <div className="flex items-center justify-between px-1 -mb-1.5">
              <span className="text-[12px] font-black uppercase tracking-widest text-slate-800">
                3. Seguimiento y Logros
              </span>
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                Actividad
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5">
              <PracticeReminderWidget themeColor="blue" compact />
              <ChessLeaderboardWidget leaderboard={getChessLeaderboard()} />
              <ChessTrophiesWidget stats={stats} user={user} />
            </div>

            {/* RUTA DE APRENDIZAJE DETALLADA Y AGRUPADA EN NIVELES COGNITIVOS */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1 -mb-1.5">
                <span className="text-[12.5px] font-black uppercase tracking-widest text-slate-800">
                  4. Ejercicios por Nivel
                </span>
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  Lecciones
                </span>
              </div>
              <div className="flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl bg-white/95 border border-[#D4AF37]/50 shadow-sm">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#b5952f] flex items-center justify-center text-slate-950 shadow-sm shrink-0">
                    <Crown size={16} />
                  </div>
                  <div className="min-w-0">
                    <h2
                      className="font-black uppercase tracking-wide leading-tight bg-gradient-to-r from-amber-700 via-yellow-600 to-[#B45309] bg-clip-text text-transparent"
                      style={{ fontSize: '15px' }}
                    >
                      Ruta de Aprendizaje
                    </h2>
                    <p className="text-[11px] font-semibold text-black leading-snug">
                      Módulos tácticos para dominar el tablero.
                    </p>
                  </div>
                </div>
              </div>

              <ChessLevelAccordion 
                modules={modules}
                expandedLevel={expandedLevel}
                setExpandedLevel={setExpandedLevel}
                userTier={userTier}
                setShowUpgrade={setShowUpgrade}
              />
            </div>

          </div>
        </div> {/* FIN CONTENEDOR CENTRAL */}

        {/* ESPACIO PUBLICITARIO DERECHO */}
        <div className="hidden xl:block w-[160px] shrink-0">
          <div className="sticky top-20 flex justify-center w-full">
             <AdBanner slot="0987654321" style={{ display: 'inline-block', width: '160px', height: '600px' }} />
          </div>
        </div>

      </div>

      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}
    </div>
    </MiniVortexTransition>
  );
}