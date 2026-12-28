'use client';
import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Trophy, Crown, ChevronLeft, Zap, Flame,
  ShieldCheck, Lock, Star as Sparkles, ChevronDown,
  CheckCircle2, Search, SlidersHorizontal
} from 'lucide-react';
import apiClient from '@/lib/apiClient';
import { useUIStore } from '@/store/uiStore';
import { BrandLogo } from '@/components/BrandLogo';
import { motion, AnimatePresence } from 'framer-motion';
import Cookies from 'js-cookie';
import { TROPHIES_1000, evaluateUnlocks, TrophyItem } from '@/data/trophies_1000';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'Todos', emoji: '🏆' },
  { id: 'simulators', label: 'Simuladores', emoji: '📋' },
  { id: 'discipline', label: 'Disciplina', emoji: '🔥' },
  { id: 'english', label: 'Inglés', emoji: '🇬🇧' },
  { id: 'french', label: 'Francés', emoji: '🇫🇷' },
  { id: 'chinese', label: 'Chino', emoji: '🇨🇳' },
  { id: 'vocabulary', label: 'Vocabulario', emoji: '📚' },
  { id: 'chess', label: 'Ajedrez', emoji: '♟️' },
  { id: 'executive', label: 'Executive Pro', emoji: '💼' },
  { id: 'eloquence', label: 'Elocuencia', emoji: '⚡' },
  { id: 'legendary', label: 'Legendarios', emoji: '👑' },
];

const TIER_STYLES: Record<string, { bg: string; badge: string; glow: string }> = {
  Bronze: { bg: 'bg-orange-50 border-orange-200', badge: 'bg-orange-600 text-slate-900', glow: 'shadow-orange-200/50' },
  Silver: { bg: 'bg-white border-slate-200', badge: 'bg-white0 text-slate-900', glow: 'shadow-slate-200/50' },
  Gold: { bg: 'bg-[#D4AF37]/10 border-[#D4AF37]/30', badge: 'bg-[#D4AF37]/20 text-slate-900', glow: 'shadow-amber-200/50' },
  Platinum: { bg: 'bg-teal-50 border-teal-200', badge: 'bg-[#D4AF37]/20 text-slate-900', glow: 'shadow-teal-200/50' },
  Obsidian: { bg: 'bg-slate-50 border-slate-800', badge: 'bg-slate-700 text-slate-100', glow: 'shadow-slate-900/60' },
};

const PAGE_SIZE = 48;

const COUNTRIES = [
  { code: 'all', label: 'Global', flag: '🌍' },
  { code: 'MX', label: 'México', flag: '🇲🇽' },
  { code: 'ES', label: 'España', flag: '🇪🇸' },
  { code: 'US', label: 'USA', flag: '🇺🇸' },
];

export default function LeaderboardPage() {
  const router = useRouter();
  const { mode, setMode } = useUIStore();
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [globalStats, setGlobalStats] = useState({ total_active_users: 0, avg_eloquence: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const [userStats, setUserStats] = useState<any>({ total_xp: 0, streak_days: 0, completed_modules: 0 });
  const [completedLessons, setCompletedLessons] = useState<any[]>([]);

  const [activeTab, setActiveTab] = useState<'trophies' | 'ranking'>('trophies');
  const [fromSection, setFromSection] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get('tab');
      if (tab === 'ranking' || tab === 'trophies') {
        setActiveTab(tab);
      }
      const from = params.get('from');
      if (from) setFromSection(from);
    }
  }, []);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [activeCountry, setActiveCountry] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const cacheKey = `onix_leaderboard_cache_${activeCountry}`;
      let hasCache = false;
      try {
        const cachedRaw = sessionStorage.getItem(cacheKey);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached.leaderboard) setLeaderboard(cached.leaderboard);
          if (cached.globalStats) setGlobalStats(cached.globalStats);
          if (cached.userStats) setUserStats(cached.userStats);
          if (cached.completedLessons) setCompletedLessons(cached.completedLessons);
          hasCache = true;
          setIsLoading(false);
        }
      } catch {}

      if (!hasCache) setIsLoading(true);
      try {
        const url = activeCountry === 'all'
          ? '/progress/eloquence-leaderboard'
          : `/progress/eloquence-leaderboard?country=${activeCountry}`;

        const results = await Promise.allSettled([
          apiClient.get(url),
          apiClient.get('/progress/stats'),
          apiClient.get('/progress/map')
        ]);

        const [leaderboardRes, statsRes, mapRes] = results;

        if (leaderboardRes.status === 'rejected') {
          const err = leaderboardRes.reason;
          const isAbort = err?.code === 'ERR_CANCELED' || err?.message === 'canceled' || err?.message?.includes('aborted') || err?.name === 'AbortError';
          const is401 = err?.response?.status === 401;
          if (!isAbort && !is401) {
            throw err;
          }
          return; // Salir silenciosamente
        }

        const leaderboardData = (leaderboardRes as PromiseFulfilledResult<any>).value.data;
        setLeaderboard(leaderboardData.leaderboard || []);
        setGlobalStats(leaderboardData.stats || { total_active_users: 0, avg_eloquence: 0 });

        const statsData = statsRes.status === 'fulfilled'
          ? (statsRes as PromiseFulfilledResult<any>).value.data
          : { total_xp: 0, streak_days: 0, completed_modules: 0 };
        setUserStats(statsData);

        const mapData = mapRes.status === 'fulfilled'
          ? (mapRes as PromiseFulfilledResult<any>).value.data
          : { standard: [] };
        setCompletedLessons(mapData.standard || []);

        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({
            leaderboard: leaderboardData.leaderboard || [],
            globalStats: leaderboardData.stats || { total_active_users: 0, avg_eloquence: 0 },
            userStats: statsData,
            completedLessons: mapData.standard || [],
          }));
        } catch {}
      } catch (e) {
        console.error('Error fetching leaderboard:', e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [activeCountry]);

  // Reset pagination when filters change
  useEffect(() => { setVisibleCount(PAGE_SIZE); }, [activeCategory, statusFilter, searchQuery]);

  const unlockedTrophyIds = useMemo(
    () => evaluateUnlocks(userStats, completedLessons, leaderboard),
    [userStats, completedLessons, leaderboard]
  );

  const filteredTrophies = useMemo(() => {
    return TROPHIES_1000.filter(t => {
      const matchCat = activeCategory === 'all' || t.category === activeCategory;
      const isUnlocked = unlockedTrophyIds.has(t.id);
      const matchStatus = statusFilter === 'all'
        || (statusFilter === 'unlocked' && isUnlocked)
        || (statusFilter === 'locked' && !isUnlocked);
      const matchSearch = !searchQuery || t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchStatus && matchSearch;
    });
  }, [activeCategory, statusFilter, searchQuery, unlockedTrophyIds]);

  const visibleTrophies = filteredTrophies.slice(0, visibleCount);
  const topThree = leaderboard.slice(0, 3);
  const remaining = leaderboard.slice(3);

  const unlockedCount = unlockedTrophyIds.size;
  const progressPct = Math.round((unlockedCount / TROPHIES_1000.length) * 100);

  return (
    <div className="relative overflow-hidden min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-teal-100 pb-20">
      <AnimatedMeshBackground className="absolute inset-0 z-[0] opacity-30 mix-blend-screen" />

      {/* ── HEADER COMPACTO ── */}
      <nav className="h-12 border-b border-slate-200/80 px-2.5 md:px-6 flex items-center justify-between bg-white/95 backdrop-blur-md z-40 sticky top-0 shadow-xs gap-1.5 sm:gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <button
            onClick={() => {
              setMode('student');
              router.push('/dashboard');
            }}
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-all shrink-0 whitespace-nowrap"
          >
            <ChevronLeft size={14} />
            <span>Inicio</span>
          </button>
          {(fromSection === 'pro' || mode === 'professional') && (
            <button
              onClick={() => {
                setMode('professional');
                router.push('/dashboard/pro');
              }}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-all shrink-0 whitespace-nowrap"
            >
              <Crown size={12} />
              <span>Exec</span>
            </button>
          )}
          {fromSection === 'chess' && (
            <button
              onClick={() => router.push('/dashboard/chess')}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-all shrink-0 whitespace-nowrap"
            >
              <Crown size={12} />
              <span>Ajedrez</span>
            </button>
          )}
          <div className="hidden sm:flex items-center gap-2 min-w-0 pl-1">
            <BrandLogo className="w-8 h-8" />
            <h1 className="font-black text-xs tracking-wider uppercase text-black whitespace-nowrap">
              Cognitive <span className="text-amber-700">Achievements</span>
            </h1>
          </div>
        </div>

        {/* TAB SWITCHER */}
        <div className="flex bg-slate-100 p-0.5 rounded-xl border border-slate-200 gap-0.5 shrink-0">
          <button
            onClick={() => setActiveTab('trophies')}
            className={`px-2 md:px-3 py-1 rounded-lg text-[10px] md:text-[11px] font-black uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === 'trophies' ? 'bg-white text-black shadow-xs' : 'text-slate-600 hover:text-black'}`}
          >
            🏆 Vitrina<span className="hidden sm:inline"> (1,000)</span>
          </button>
          <button
            onClick={() => setActiveTab('ranking')}
            className={`px-2 md:px-3 py-1 rounded-lg text-[10px] md:text-[11px] font-black uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === 'ranking' ? 'bg-amber-400 text-black shadow-xs' : 'text-slate-600 hover:text-black'}`}
          >
            📊 Ranking
          </button>
        </div>
      </nav>

      <main className="relative z-10 max-w-[1860px] mx-auto w-full px-4 py-4">
        <AnimatePresence>

          {/* ══════════════════ VITRINA DE TROFEOS ══════════════════ */}
          {activeTab === 'trophies' ? (
            <motion.div key="trophies-view" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">

              {/* 1. RESUMEN Y PROGRESO */}
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-black uppercase tracking-widest text-black">1. Resumen Ejecutivo</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-black">Progreso</span>
              </div>

              {/* HERO METRIC BAR COMPACTO */}
              <div className="bg-white/95 rounded-2xl border border-amber-300/70 p-2.5 md:p-3 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-3 shadow-xs">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                    <Crown size={17} />
                  </div>
                  <div>
                    <h2 className="text-xs md:text-sm font-black text-black tracking-tight uppercase leading-none mb-0.5">
                      Vitrina Ejecutiva
                    </h2>
                    <p className="text-[10px] text-black font-semibold leading-snug">
                      1,000 trofeos · Desbloquea completando lecciones, simulacros, rachas y ajedrez
                    </p>
                  </div>
                </div>

                <div className="w-full md:w-64 shrink-0">
                  <div className="flex justify-between mb-1 text-[9.5px] font-black uppercase tracking-wider text-black">
                    <span>Progreso General</span>
                    <span className="text-amber-700">{unlockedCount.toLocaleString()} / 1,000 ({progressPct}%)</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full border border-slate-200 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>

              {/* QUICK STATS COMPACTOS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { label: 'Desbloqueados', value: unlockedCount, suffix: 'trofeos', color: 'text-amber-700' },
                  { label: 'Bloqueados', value: 1000 - unlockedCount, suffix: 'trofeos', color: 'text-black' },
                  { label: 'XP Total', value: userStats.total_xp?.toLocaleString() || 0, suffix: 'XP', color: 'text-amber-700' },
                  { label: 'Racha Actual', value: userStats.streak_days || 0, suffix: 'días', color: 'text-orange-600' },
                ].map(s => (
                  <div key={s.label} className="bg-white/95 rounded-xl border border-slate-200 p-2 text-center shadow-xs">
                    <div className={`text-sm sm:text-base font-black leading-tight ${s.color}`}>{s.value}</div>
                    <div className="text-[9px] font-black uppercase tracking-wider text-black mt-0.5">{s.label} · {s.suffix}</div>
                  </div>
                ))}
              </div>

              {/* 2. BÚSQUEDA Y FILTROS */}
              <div className="flex items-center justify-between px-1 pt-0.5">
                <span className="text-[11px] font-black uppercase tracking-widest text-black">2. Búsqueda y Filtros</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-black">{filteredTrophies.length} resultados</span>
              </div>

              {/* FILTROS */}
              <div className="bg-white/95 rounded-xl border border-slate-200 p-2.5 shadow-xs">
                {/* Search + toggle */}
                <div className="flex items-center gap-2">
                  <div className="flex-1 relative">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-black" />
                    <input
                      type="text"
                      placeholder="Buscar trofeo..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-7 pr-3 py-1 text-[11px] rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-amber-400 font-medium"
                    />
                  </div>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[10px] font-black uppercase tracking-wider transition-all"
                  >
                    <SlidersHorizontal size={11} />
                    Filtros
                  </button>
                </div>

                {showFilters && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="space-y-2.5 mt-3 pt-3 border-t border-slate-100">
                    {/* Category pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORY_FILTERS.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setActiveCategory(cat.id)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border transition-all ${activeCategory === cat.id
                            ? 'bg-amber-400 border-amber-500 text-black'
                            : 'bg-white border-slate-200 text-black hover:bg-slate-50'
                            }`}
                        >
                          {cat.emoji} {cat.label}
                        </button>
                      ))}
                    </div>
                    {/* Status toggle */}
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="inline-flex bg-slate-100 p-0.5 rounded-xl border border-slate-200 gap-0.5">
                        {(['all', 'unlocked', 'locked'] as const).map(s => (
                          <button
                            key={s}
                            onClick={() => setStatusFilter(s)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${statusFilter === s ? 'bg-white text-black shadow-xs' : 'text-slate-600 hover:text-black'
                              }`}
                          >
                            {s === 'all' ? 'Todos' : s === 'unlocked' ? '✓ Obtenidos' : '🔒 Bloqueados'}
                          </button>
                        ))}
                      </div>
                      <p className="text-[11px] font-black text-black uppercase tracking-wider">
                        Mostrando {Math.min(visibleCount, filteredTrophies.length)} de {filteredTrophies.length} trofeos
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* 3. CATÁLOGO DE TROFEOS */}
              <div className="flex items-center justify-between px-1 pt-1">
                <span className="text-[11px] font-black uppercase tracking-widest text-black">3. Catálogo de Trofeos</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-black">Colección</span>
              </div>

              {/* TROPHY GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2">
                {visibleTrophies.map((trophy: TrophyItem, idx: number) => {
                  const isUnlocked = unlockedTrophyIds.has(trophy.id);
                  const styles = TIER_STYLES[trophy.tier] || TIER_STYLES.Bronze;

                  return (
                    <motion.div
                      layout
                      key={trophy.id}
                      initial={{ scale: 0.96, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: Math.min(idx * 0.008, 0.2) }}
                      className={`rounded-xl border p-2.5 flex flex-col justify-between h-[118px] transition-all duration-200 relative overflow-hidden group ${isUnlocked
                        ? `bg-white ${styles.bg.split(' ')[1]} shadow-xs hover:-translate-y-0.5`
                        : 'bg-white/90 border-slate-200 opacity-75'
                        }`}
                    >
                      {/* Tier badge + points */}
                      <div className="flex justify-between items-start mb-1.5">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${styles.badge}`}>
                          {trophy.tier}
                        </span>
                        <div className="flex items-center gap-0.5 text-[11px] font-black text-black">
                          <Zap size={9} className="text-amber-600" />
                          <span>+{trophy.points}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h4 className={`text-[10px] font-black uppercase tracking-tight mb-0.5 flex items-center gap-1 leading-tight ${isUnlocked ? 'text-black group-hover:text-amber-700' : 'text-black'}`}>
                          {isUnlocked
                            ? <Sparkles size={10} className="text-amber-600 shrink-0" />
                            : <Lock size={10} className="text-black shrink-0" />
                          }
                          <span className="truncate">{trophy.name}</span>
                        </h4>
                        <p className="text-[9.5px] font-semibold uppercase leading-snug tracking-wide line-clamp-2 text-black">
                          {trophy.description}
                        </p>
                      </div>

                      {/* Footer */}
                      <div className="mt-1.5 pt-1.5 border-t border-slate-200 flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
                        <span className="text-black">
                          #{trophy.id.replace('t_', '')}
                        </span>
                        {isUnlocked ? (
                          <span className="text-amber-700 flex items-center gap-1">
                            <CheckCircle2 size={10} strokeWidth={3} /> Desbloqueado
                          </span>
                        ) : (
                          <span className="text-black">Bloqueado</span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* LOAD MORE */}
              {visibleCount < filteredTrophies.length && (
                <div className="flex justify-center pt-4">
                  <button
                    onClick={() => setVisibleCount(v => v + PAGE_SIZE)}
                    className="flex items-center gap-2 px-8 py-3 bg-slate-50 text-slate-900 text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
                  >
                    <ChevronDown size={14} />
                    Cargar más ({filteredTrophies.length - visibleCount} restantes)
                  </button>
                </div>
              )}

              {/* EMPTY STATE */}
              {filteredTrophies.length === 0 && (
                <div className="py-20 text-center bg-white border border-dashed border-slate-200">
                  <p className="text-[10px] font-black text-black uppercase tracking-[0.3em]">
                    No se encontraron trofeos con esos filtros.
                  </p>
                </div>
              )}

            </motion.div>

          ) : (
            /* ══════════════════ RANKING ══════════════════ */
            <motion.div key="ranking-view" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">

              {/* 1. ENCABEZADO Y FILTRO DE PAÍS */}
              <div className="bg-white/95 rounded-2xl border border-amber-300/70 p-3.5 md:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-xs">
                <div>
                  <h2 className="text-base md:text-lg font-black text-black tracking-tight uppercase leading-none mb-1">
                    Eloquence <span className="text-amber-700">Leaderboard</span>
                  </h2>
                  <p className="text-[11px] text-black font-semibold uppercase tracking-wider">
                    Ranking de elocuencia y disciplina {activeCountry === 'all' ? 'global' : `en ${activeCountry}`}.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                  {COUNTRIES.map(c => (
                    <button key={c.code} onClick={() => setActiveCountry(c.code)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all ${activeCountry === c.code ? 'bg-amber-400 text-black shadow-xs' : 'text-black hover:bg-white'
                        }`}
                    >
                      {c.flag} {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-black uppercase tracking-widest text-black">1. Podio Global</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-black">Top 3</span>
              </div>

              {/* TOP 3 PODIO */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {isLoading ? (
                  [1, 2, 3].map(n => <div key={n} className="h-36 rounded-2xl bg-white border border-slate-200 animate-pulse" />)
                ) : topThree.length === 0 ? (
                  <div className="col-span-3 py-10 rounded-2xl text-center bg-white border border-dashed border-slate-200">
                    <p className="text-xs font-black text-black uppercase tracking-widest">Sin datos para este país todavía.</p>
                  </div>
                ) : (
                  topThree.map((player, i) => (
                    <motion.div key={player.username + i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                      className={`relative bg-white/95 rounded-2xl border-2 p-4 flex flex-col items-center text-center overflow-hidden shadow-xs ${i === 0 ? 'border-amber-400' : i === 1 ? 'border-slate-300' : 'border-amber-600/40'
                        }`}
                    >
                      <div className={`absolute top-0 right-0 px-3 py-0.5 rounded-bl-xl text-[10px] font-black uppercase tracking-wider text-black ${i === 0 ? 'bg-amber-400' : i === 1 ? 'bg-slate-200' : 'bg-amber-200'
                        }`}>
                        Rank #{player.rank}
                      </div>
                      <div className="mb-2.5 relative">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-base font-black border ${player.is_pro ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-100 border-slate-200 text-black'
                          }`}>
                          {player.username?.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-white rounded-md p-0.5 border border-slate-200 text-[10px]">
                          {COUNTRIES.find(c => c.code === player.country_code)?.flag || '🌍'}
                        </div>
                      </div>
                      <h3 className="text-sm font-black text-black uppercase tracking-tight mb-1.5 truncate w-full">
                        {player.is_pro ? 'Executive' : 'Student'} {player.username ? player.username.substring(0, 2).toUpperCase() : '??'}
                      </h3>
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <div className="flex items-center gap-1 text-orange-600 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-lg text-[10px] font-black uppercase">
                          <Flame size={10} fill="currentColor" /> {player.streak_days} Racha
                        </div>
                        <div className="flex items-center gap-1 text-amber-800 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded-lg text-[10px] font-black uppercase">
                          <Zap size={10} fill="currentColor" /> {player.eloquence_points} Pts
                        </div>
                      </div>
                      <div className="w-full pt-2.5 border-t border-slate-100 flex justify-between items-center text-[11px]">
                        <span className="font-bold text-black">Lecciones: <strong>{player.completed_lessons}</strong></span>
                        <span className={`font-black uppercase ${player.is_pro ? 'text-amber-700' : 'text-black'}`}>
                          {player.is_pro ? 'Titanium' : 'Standard'}
                        </span>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* TABLA RESTO */}
              {remaining.length > 0 && (
                <>
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-black uppercase tracking-widest text-black">2. Tabla de Posiciones</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-black">Clasificación</span>
                  </div>
                  <div className="bg-white/95 rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                    <div className="grid grid-cols-[50px,1fr,85px,85px,100px] px-4 py-2.5 bg-slate-50 text-black text-[11px] font-black uppercase tracking-wider border-b border-slate-200">
                      <span>Pos</span><span>Perfil</span>
                      <span className="text-center">Lecciones</span>
                      <span className="text-center">Racha</span>
                      <span className="text-right">Elocuencia</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {remaining.map((player, idx) => (
                        <div key={player.username + idx} className="grid grid-cols-[50px,1fr,85px,85px,100px] px-4 py-2.5 items-center hover:bg-slate-50/70 transition-colors">
                          <span className="text-xs font-black text-black">#{player.rank}</span>
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-black relative border ${player.is_pro ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-100 border-slate-200 text-black'}`}>
                              {player.username?.substring(0, 2).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-black text-xs text-black uppercase tracking-tight truncate">
                                  {player.is_pro ? 'Executive' : 'Student'} {player.username ? player.username.substring(0, 2).toUpperCase() : '??'}
                                </span>
                                {player.is_pro && <ShieldCheck size={12} className="text-amber-700 shrink-0" />}
                              </div>
                            </div>
                          </div>
                          <div className="text-center text-xs font-black text-black">{player.completed_lessons}</div>
                          <div className="flex justify-center">
                            <div className="flex items-center gap-1 text-orange-600 bg-orange-50 px-2 py-0.5 rounded-lg text-[11px] font-black">
                              <Flame size={10} fill="currentColor" /> {player.streak_days}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center justify-end gap-1 text-black font-black text-xs">
                              <Zap size={11} className="text-amber-700" />
                              {player.eloquence_points?.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* PROMO TITANIUM COMPACTO */}
        <div className="bg-amber-50/70 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 border border-amber-300 mt-5 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700 border border-amber-300 shrink-0">
              <Crown size={20} />
            </div>
            <div>
              <h4 className="text-black text-xs font-black uppercase tracking-wider mb-0.5">Mejorar Plan</h4>
              <p className="text-black text-[11px] font-semibold leading-snug">
                Desbloquea beneficios premium, acceso a IA ejecutiva y simuladores de negocios avanzados.
              </p>
            </div>
          </div>
          <button onClick={() => router.push('/dashboard/pricing')}
            className="w-full md:w-auto px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-[11px] font-black uppercase tracking-wider transition-all active:scale-95 shrink-0"
          >
            Mejorar Plan
          </button>
        </div>
      </main>
    </div>
  );
}
