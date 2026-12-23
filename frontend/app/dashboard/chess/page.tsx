'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Crown, Target, Shield, Flame, 
  Layers, Swords, Star, Play, Loader2, Brain,
  ChevronRight, Zap
} from 'lucide-react';

import { BASE_MODULES, LOGICAL_MODULES, CHESS_LEVELS } from './chess-data';
import apiClient from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/uiStore';
import { UpgradeModal } from '@/components/pro/UpgradeModal';
import PracticeReminderWidget from '@/components/dashboard/PracticeReminderWidget';
import { AdBanner } from '@/components/ads/AdBanner';
import MiniVortexTransition from '@/components/MiniVortexTransition';

import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';
import { PulseLoader } from '@/components/PulseLoader';
import { ChessHeaderStats } from './components/ChessHeaderStats';
import { ChessLeaderboardWidget, ChessTrophiesWidget } from './components/ChessStatsWidgets';
import { ChessLevelAccordion } from './components/ChessLevelAccordion';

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

const MODULES_UI_CONFIG = LOGICAL_MODULES.map((mod, idx) => {
  const lessons = mod.lessonIds.map(l_id => {
    const base = BASE_MODULES.find(b => b.id === l_id);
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
  const { user, updateUser } = useAuthStore();
  const { userTier, energy, checkAndResetDailyLimits } = useUIStore();
  
  const [modules, setModules] = useState<any[]>([]);
  const [stats, setStats] = useState({ tacticalElo: 800, arenaElo: 1200, puzzlesSolved: 0 });
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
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
          const dynamicModules = MODULES_UI_CONFIG.map((mod, index) => {
            const lessons = mod.lessons.map((lesson) => ({
              id: lesson.id,
              title: lesson.title,
              completed: cached.completedLessons.includes(lesson.id),
            }));
            return { ...mod, locked: userTier === 'free' && index > 0, lessons };
          });
          setModules(dynamicModules);
        }
        if (cached?.stats) setStats(cached.stats);
        if (cached?.leaderboard) setLeaderboard(cached.leaderboard);
        setIsLoading(false);
      }
    } catch {}

    const fetchCoreData = async () => {
      let completedLessons: string[] = [];
      let latestTacticalElo = 800;
      let latestArenaElo = 1200;

      try {
        const results = await Promise.allSettled([
          apiClient.get('/users/me'),
          apiClient.get('/chess/progress')
        ]);

        const rejected = results.filter((r): r is PromiseRejectedResult => r.status === 'rejected');
        if (rejected.length > 0) {
          const firstRealError = rejected.find(r => {
            const err = r.reason;
            const isAbort = err?.code === 'ERR_CANCELED' || err?.message === 'canceled' || err?.name === 'AbortError';
            const is401 = err?.response?.status === 401;
            return !isAbort && !is401;
          });
          if (firstRealError) {
            throw firstRealError.reason;
          }
          return; 
        }

        const [userRes, chessRes] = results.map(r => (r as PromiseFulfilledResult<any>).value);
        
        latestTacticalElo = userRes.data.chess_tactical_elo ?? 800;
        latestArenaElo = userRes.data.chess_elo ?? 1200;
        updateUser({
          chess_elo: userRes.data.chess_elo,
          chess_tactical_elo: userRes.data.chess_tactical_elo,
        });
        completedLessons = chessRes.data.completed_lessons || [];
      } catch (e) {
        console.error("⚠️ Error de conexión:", e);
      } finally {
        const dynamicModules = MODULES_UI_CONFIG.map((mod, index) => {
          const lessons = mod.lessons.map((lesson) => {
            return {
              id: lesson.id,
              title: lesson.title,
              completed: completedLessons.includes(lesson.id)
            };
          });
          const isModuleLocked = userTier === 'free' && index > 0;
          return { ...mod, locked: isModuleLocked, lessons };
        });

        setModules(dynamicModules);
        const nextStats = { 
          tacticalElo: latestTacticalElo, 
          shadowElo: latestArenaElo,
          arenaElo: latestArenaElo,
          puzzlesSolved: completedLessons.length 
        };
        setStats(nextStats as any);
        try {
          const prev = JSON.parse(sessionStorage.getItem('onix_chess_cache') || '{}');
          sessionStorage.setItem('onix_chess_cache', JSON.stringify({
            ...prev,
            completedLessons,
            stats: nextStats,
          }));
        } catch {}
        setIsLoading(false);
      }
    };

    const fetchLeaderboard = async () => {
      try {
        const res = await apiClient.get('/progress/leaderboard');
        setLeaderboard(res.data.leaderboard || []);
      } catch (e) {
        console.warn("No se pudo cargar el leaderboard");
      }
    };

    fetchCoreData();
    fetchLeaderboard();
  }, [updateUser, userTier]);

  const getChessLeaderboard = () => {
    const list = [...leaderboard];
    const myArenaElo = user?.chess_elo ?? stats.arenaElo;
    
    if (!list.some(item => item.isMe)) {
      list.push({
        rank: '-',
        alias: user?.username || 'Tú',
        xp: myArenaElo - 800,
        isMe: true
      });
    }

    return list
      .filter(item => {
        const name = item.alias?.toLowerCase() || '';
        return name !== 'diana' && name !== 'dina';
      })
      .sort((a, b) => b.xp - a.xp)
      .map((item, idx) => ({
        rank: item.rank === '-' ? '-' : idx + 1,
        name: item.alias,
        count: `${800 + Math.round(item.xp || 0)} ELO`,
        isMe: item.isMe
      }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-transparent">
        <PulseLoader />
      </div>
    );
  }

  return (
    <MiniVortexTransition>
    <div className="min-h-screen bg-transparent text-slate-900 font-sans pb-24 relative overflow-hidden">
      <AnimatedMeshBackground className="fixed inset-0 z-[-1]" />
      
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

          {/* HEADER HERO */}
          <div className="bg-white/95 border border-[#D4AF37]/45 rounded-xl p-4 shadow-sm">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/35 text-[10px] font-black uppercase tracking-wider">
                  <Crown size={11} /> Titanium Chess Academy
                </div>
                {userTier === 'free' ? (
                  <div className="flex items-center">
                    <div className="relative w-16 h-5 bg-slate-900 rounded-[4px] border border-slate-700 p-0.5 flex items-center overflow-hidden">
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
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white font-mono leading-none">
                        {energy}%
                      </span>
                    </div>
                  </div>
                ) : (
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/35">
                    Energía Ilimitada
                  </span>
                )}
              </div>
              
              <ChessHeaderStats user={user} stats={stats} />
            </div>
          </div>

          {/* CONTENIDO PRINCIPAL */}
          <div className="max-w-5xl mx-auto space-y-3.5 w-full">
            
            {/* TARJETA: PUZZLE DIARIO */}
            <Link href="/dashboard/chess/practice?lessonId=daily-puzzle" className="block">
              <div className="bg-gradient-to-r from-amber-50/80 via-white to-white border border-[#D4AF37]/50 border-l-4 border-l-[#D4AF37] rounded-xl px-3 py-2 shadow-sm group cursor-pointer hover:border-[#D4AF37] transition-all flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#b5952f] flex items-center justify-center text-slate-950 shadow-sm shrink-0">
                    <Star size={14} fill="currentColor" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-[8px] bg-red-100 text-red-800 px-1.5 py-0.2 rounded border border-red-200 font-black uppercase">Difícil</span>
                      <span className="text-[8px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded border border-emerald-200 font-black uppercase">+25 XP</span>
                    </div>
                    <h3 className="text-xs font-black text-black leading-tight truncate">Reto Diario: Entrenamiento de Élite</h3>
                    <p className="text-[10px] font-medium text-black leading-snug truncate">Resuelve el problema de hoy para mantener tu racha.</p>
                  </div>
                </div>
                
                <div className="bg-slate-900 text-[#D4AF37] px-2.5 py-1.5 rounded-lg font-black text-[10px] uppercase tracking-wider flex items-center gap-1 shrink-0">
                  <Play size={11} fill="currentColor" /> Resolver
                </div>
              </div>
            </Link>

            {/* SECCIÓN: MODOS DE JUEGO */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Link href="/dashboard/chess/vs-ai" className="block">
                <div className="bg-gradient-to-r from-blue-50/75 via-white to-white border border-blue-300 border-l-4 border-l-blue-600 p-3.5 rounded-xl shadow-sm hover:border-blue-500 transition-all group cursor-pointer h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center shrink-0">
                        <Brain size={18} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-blue-700">Cognitive Engine</span>
                    </div>
                    <h3 className="text-sm font-black text-black mb-1">Jugar contra el Simulador</h3>
                    <p className="text-[11px] font-medium text-black mb-3 leading-snug">Pon a prueba tu pensamiento estratégico contra el Simulador en 3 niveles: Principiante, Manager y CEO.</p>
                  </div>
                  <div className="flex items-center gap-1 text-blue-700 text-xs font-black uppercase tracking-wider mt-auto">
                    Entrar al Lab <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>

              <Link href="/dashboard/chess/arena" className="block">
                <div className="bg-gradient-to-r from-blue-50/75 via-white to-white border border-blue-300 border-l-4 border-l-blue-600 p-3.5 rounded-xl shadow-sm hover:border-blue-500 transition-all group cursor-pointer h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center shrink-0">
                        <Swords size={18} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-blue-700">Matchmaking Realtime</span>
                    </div>
                    <h3 className="text-sm font-black text-black mb-1">Arena PvP (Multijugador)</h3>
                    <p className="text-[11px] font-medium text-black mb-3 leading-snug">Enfréntate en vivo a otros estudiantes con control de tiempo Bullet, Blitz y Rapid por ELO.</p>
                  </div>
                  <div className="flex items-center gap-1 text-blue-700 text-xs font-black uppercase tracking-wider mt-auto">
                    Entrar a la Arena <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>

            {/* PANEL DE COMPETENCIA Y HÁBITOS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <PracticeReminderWidget themeColor="blue" />
              <ChessLeaderboardWidget leaderboard={getChessLeaderboard()} />
              <ChessTrophiesWidget stats={stats} user={user} />
            </div>

            {/* RUTA DE APRENDIZAJE DETALLADA Y AGRUPADA EN NIVELES COGNITIVOS */}
            <div className="space-y-3">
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