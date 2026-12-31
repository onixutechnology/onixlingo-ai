'use client';
import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  Trophy, Crown, ChevronLeft, Zap, Flame,
  ShieldCheck, Lock, Star as Sparkles, ChevronDown,
  CheckCircle2, Search, SlidersHorizontal
} from 'lucide-react';
import apiClient from '@/lib/apiClient';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/useAuthStore';

const UpgradeModal = dynamic(() => import('@/components/pro/UpgradeModal').then(m => m.UpgradeModal), { ssr: false });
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

const TIER_DIFFICULTY: Record<string, number> = {
  Bronze: 1,
  Silver: 2,
  Gold: 3,
  Platinum: 4,
  Obsidian: 5,
};

const TIER_STYLES: Record<string, {
  bg: string;
  badge: string;
  glow: string;
  cupRim: string;
  cupBorder: string;
  handleBorder: string;
  stemBg: string;
  baseBg: string;
  iconColor: string;
}> = {
  Bronze: {
    bg: 'bg-orange-50/90 border-orange-300',
    badge: 'bg-orange-200 text-black border border-orange-300',
    glow: 'shadow-orange-200/50',
    cupRim: 'bg-orange-400',
    cupBorder: 'border-orange-300',
    handleBorder: 'border-orange-300 bg-orange-50/70',
    stemBg: 'bg-orange-200 border-orange-300',
    baseBg: 'bg-orange-100/90 border-orange-300',
    iconColor: 'text-orange-700',
  },
  Silver: {
    bg: 'bg-slate-50 border-slate-300',
    badge: 'bg-slate-200 text-black border border-slate-300',
    glow: 'shadow-slate-200/50',
    cupRim: 'bg-slate-400',
    cupBorder: 'border-slate-300',
    handleBorder: 'border-slate-300 bg-slate-50/80',
    stemBg: 'bg-slate-200 border-slate-300',
    baseBg: 'bg-slate-100 border-slate-300',
    iconColor: 'text-black',
  },
  Gold: {
    bg: 'bg-amber-50/90 border-[#D4AF37]',
    badge: 'bg-[#D4AF37]/30 text-black border border-[#D4AF37]/60',
    glow: 'shadow-amber-200/50',
    cupRim: 'bg-[#D4AF37]',
    cupBorder: 'border-[#D4AF37]/70',
    handleBorder: 'border-[#D4AF37]/60 bg-amber-50/80',
    stemBg: 'bg-amber-200/80 border-[#D4AF37]/70',
    baseBg: 'bg-amber-100/90 border-[#D4AF37]/70',
    iconColor: 'text-amber-700',
  },
  Platinum: {
    bg: 'bg-teal-50/90 border-teal-400',
    badge: 'bg-teal-200/80 text-black border border-teal-400',
    glow: 'shadow-teal-200/50',
    cupRim: 'bg-teal-500',
    cupBorder: 'border-teal-300',
    handleBorder: 'border-teal-300 bg-teal-50/80',
    stemBg: 'bg-teal-200 border-teal-300',
    baseBg: 'bg-teal-100/90 border-teal-300',
    iconColor: 'text-teal-700',
  },
  Obsidian: {
    bg: 'bg-indigo-50/90 border-indigo-400',
    badge: 'bg-indigo-200/90 text-black border border-indigo-400',
    glow: 'shadow-indigo-200/60',
    cupRim: 'bg-indigo-600',
    cupBorder: 'border-indigo-400',
    handleBorder: 'border-indigo-400 bg-indigo-50/80',
    stemBg: 'bg-indigo-200 border-indigo-400',
    baseBg: 'bg-indigo-100 border-indigo-400',
    iconColor: 'text-indigo-700',
  },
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
  const { mode, setMode, userTier, setUserTier } = useUIStore();
  const { user, updateUser } = useAuthStore();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const effectiveTier: 'free' | 'pro' | 'executive' = useMemo(() => {
    const raw = ((user as any)?.membership?.tier || user?.tier || userTier || 'free').toLowerCase();
    if (raw === 'titanium' || raw === 'executive') return 'executive';
    if (raw === 'pro' || user?.is_pro || userTier === 'pro') return 'pro';
    return 'free';
  }, [user, userTier]);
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
          apiClient.get('/progress/map'),
          apiClient.get('/users/me')
        ]);

        const [leaderboardRes, statsRes, mapRes, meRes] = results;
        if (meRes.status === 'fulfilled') {
          const me = (meRes as PromiseFulfilledResult<any>).value.data;
          const rawTier = (me?.membership?.tier || me?.tier || 'free').toLowerCase();
          const normalized = rawTier === 'titanium' || rawTier === 'executive'
            ? 'executive'
            : rawTier === 'pro' || me?.is_pro
              ? 'pro'
              : 'free';
          setUserTier(normalized);
          updateUser({ tier: rawTier, is_pro: normalized !== 'free' });
        }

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
          : { standard: [], pro: [], vocab: [] };
        const mergedCompleted = [
          ...(Array.isArray(mapData.standard) ? mapData.standard : []),
          ...(Array.isArray(mapData.pro) ? mapData.pro : []),
          ...(Array.isArray(mapData.vocab) ? mapData.vocab : []),
        ].filter((l: any) => l?.status === 'completed');
        setCompletedLessons(mergedCompleted);

        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({
            leaderboard: leaderboardData.leaderboard || [],
            globalStats: leaderboardData.stats || { total_active_users: 0, avg_eloquence: 0 },
            userStats: statsData,
            completedLessons: mergedCompleted,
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
    () => evaluateUnlocks(userStats, completedLessons, leaderboard, {
      isAuthenticated: Boolean(user?.username || userStats?.username),
      userTier: effectiveTier,
      username: user?.username || userStats?.username,
      eloquencePoints: userStats?.eloquence_points,
      countryCode: userStats?.country_code,
      chessElo: user?.chess_elo ?? userStats?.chess_elo,
      chessTacticalElo: user?.chess_tactical_elo ?? userStats?.chess_tactical_elo,
    }),
    [userStats, completedLessons, leaderboard, user, effectiveTier]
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
    }).sort((a, b) => {
      const unlockedA = unlockedTrophyIds.has(a.id) ? 1 : 0;
      const unlockedB = unlockedTrophyIds.has(b.id) ? 1 : 0;
      if (unlockedA !== unlockedB) return unlockedB - unlockedA;
      const diffA = TIER_DIFFICULTY[a.tier] ?? 99;
      const diffB = TIER_DIFFICULTY[b.tier] ?? 99;
      if (diffA !== diffB) return diffA - diffB;
      if (a.points !== b.points) return a.points - b.points;
      return a.id.localeCompare(b.id);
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
            className={`px-2 md:px-3 py-1 rounded-lg text-[10px] md:text-[11px] font-black uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === 'trophies' ? 'bg-white text-black shadow-xs' : 'text-black hover:text-black'}`}
          >
            🏆 Vitrina<span className="hidden sm:inline"> (1,000)</span>
          </button>
          <button
            onClick={() => setActiveTab('ranking')}
            className={`px-2 md:px-3 py-1 rounded-lg text-[10px] md:text-[11px] font-black uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === 'ranking' ? 'bg-amber-400 text-black shadow-xs' : 'text-black hover:text-black'}`}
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
                <span className="text-[10px] font-black uppercase tracking-widest text-black">1. Resumen Ejecutivo</span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-black">Progreso</span>
              </div>

              {/* HERO METRIC BAR COMPACTO (~10% más compacto) */}
              <div className="bg-white/95 rounded-xl border border-amber-300/70 p-2 md:p-2.5 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-2 shadow-xs">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                    <Crown size={15} />
                  </div>
                  <div>
                    <h2 className="text-[11px] md:text-xs font-black text-black tracking-tight uppercase leading-none mb-0.5">
                      Vitrina Ejecutiva
                    </h2>
                    <p className="text-[9px] text-black font-semibold leading-snug">
                      1,000 trofeos · Desbloquea completando lecciones, simulacros, rachas y ajedrez
                    </p>
                  </div>
                </div>

                <div className="w-full md:w-60 shrink-0">
                  <div className="flex justify-between mb-1 text-[8.5px] font-black uppercase tracking-wider text-black">
                    <span>Progreso General</span>
                    <span className="text-amber-700">{unlockedCount.toLocaleString()} / 1,000 ({progressPct}%)</span>
                  </div>
                  <div className="w-full h-1 bg-slate-100 rounded-full border border-slate-200 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>

              {/* QUICK STATS COMPACTOS (~10% más pequeños) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5">
                {[
                  { label: 'Desbloqueados', value: unlockedCount, suffix: 'trofeos', color: 'text-amber-700' },
                  { label: 'Bloqueados', value: 1000 - unlockedCount, suffix: 'trofeos', color: 'text-black' },
                  { label: 'XP Total', value: userStats.total_xp?.toLocaleString() || 0, suffix: 'XP', color: 'text-amber-700' },
                  { label: 'Racha Actual', value: userStats.streak_days || 0, suffix: 'días', color: 'text-orange-600' },
                ].map(s => (
                  <div key={s.label} className="bg-white/95 rounded-lg border border-slate-200 p-1.5 text-center shadow-xs">
                    <div className={`text-xs sm:text-sm font-black leading-tight ${s.color}`}>{s.value}</div>
                    <div className="text-[8px] font-black uppercase tracking-wider text-black mt-0.5">{s.label} · {s.suffix}</div>
                  </div>
                ))}
              </div>

              {/* 2. BÚSQUEDA Y FILTROS (~15% más compacto) */}
              <div className="flex items-center justify-between px-1 pt-0.5">
                <span className="text-[9.5px] font-black uppercase tracking-widest text-black">2. Búsqueda y Filtros</span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-black">{filteredTrophies.length} resultados</span>
              </div>

              {/* FILTROS */}
              <div className="bg-white/95 rounded-xl border border-slate-200 p-2 shadow-xs">
                {/* Search + toggle */}
                <div className="flex items-center gap-1.5">
                  <div className="flex-1 relative">
                    <Search size={11} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-black" />
                    <input
                      type="text"
                      placeholder="Buscar trofeo..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-6 pr-2.5 py-0.5 text-[10px] rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-amber-400 font-medium"
                    />
                  </div>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-1 px-2 py-0.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[9px] font-black uppercase tracking-wider transition-all"
                  >
                    <SlidersHorizontal size={10} />
                    Filtros
                  </button>
                </div>

                {showFilters && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="space-y-2 mt-2 pt-2 border-t border-slate-100">
                    {/* Category pills */}
                    <div className="flex flex-wrap gap-1">
                      {CATEGORY_FILTERS.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setActiveCategory(cat.id)}
                          className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider border transition-all ${activeCategory === cat.id
                            ? 'bg-amber-400 border-amber-500 text-black'
                            : 'bg-white border-slate-200 text-black hover:bg-slate-50'
                            }`}
                        >
                          {cat.emoji} {cat.label}
                        </button>
                      ))}
                    </div>
                    {/* Status toggle */}
                    <div className="flex items-center justify-between flex-wrap gap-1.5">
                      <div className="inline-flex bg-slate-100 p-0.5 rounded-xl border border-slate-200 gap-0.5">
                        {(['all', 'unlocked', 'locked'] as const).map(s => (
                          <button
                            key={s}
                            onClick={() => setStatusFilter(s)}
                            className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${statusFilter === s ? 'bg-white text-black shadow-xs' : 'text-black hover:text-black'
                              }`}
                          >
                            {s === 'all' ? 'Todos' : s === 'unlocked' ? '✓ Obtenidos' : '🔒 Bloqueados'}
                          </button>
                        ))}
                      </div>
                      <p className="text-[9.5px] font-black text-black uppercase tracking-wider">
                        Mostrando {Math.min(visibleCount, filteredTrophies.length)} de {filteredTrophies.length} trofeos
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* 3. CATÁLOGO DE TROFEOS (Doble columna, forma de trofeo) */}
              <div className="flex items-center justify-between px-1 pt-0.5">
                <span className="text-[9.5px] font-black uppercase tracking-widest text-black">3. Catálogo de Trofeos</span>
              </div>

              {/* TROPHY GRID - 2 COLUMNAS BASE (~20% total más compacto) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-x-1.5 gap-y-2">
                {visibleTrophies.map((trophy: TrophyItem, idx: number) => {
                  const isUnlocked = unlockedTrophyIds.has(trophy.id);
                  const styles = TIER_STYLES[trophy.tier] || TIER_STYLES.Bronze;

                  return (
                    <motion.div
                      layout
                      key={trophy.id}
                      initial={{ scale: 0.96, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: Math.min(idx * 0.006, 0.18) }}
                      className={`w-[92%] mx-auto flex flex-col items-center group transition-all duration-200 ${isUnlocked ? 'hover:-translate-y-0.5' : 'opacity-85'}`}
                    >
                      {/* Copa superior con asas laterales */}
                      <div className="relative w-full flex items-center justify-center px-1">
                        {/* Asa izquierda del trofeo */}
                        <div
                          aria-hidden="true"
                          className={`w-1.5 h-7 rounded-l-full border-[1.5px] border-r-0 shrink-0 -mr-[1px] mt-0.5 ${isUnlocked ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 bg-white/80'}`}
                        />

                        {/* Cuerpo de la copa */}
                        <div
                          className={`relative z-10 flex-1 min-w-0 rounded-t-md rounded-b-[16px] border-[1.5px] px-1.5 pt-1 pb-1.5 flex flex-col items-center text-center shadow-xs ${isUnlocked ? 'bg-emerald-50/40 border-emerald-500 shadow-emerald-200/60' : 'bg-white/95 border-slate-300'}`}
                        >
                          {/* Borde metálico superior */}
                          <div className={`w-7 h-[2.5px] rounded-full mb-1 ${isUnlocked ? 'bg-emerald-500' : 'bg-slate-300'}`} />

                          {/* Fila de rango y XP */}
                          <div className="w-full flex items-center justify-between gap-1 mb-0.5">
                            <span className={`px-1 py-[0.5px] rounded text-[6.5px] font-black uppercase tracking-wider ${styles.badge}`}>
                              {trophy.tier}
                            </span>
                            <div className="flex items-center gap-0.5 text-[8px] font-black text-black shrink-0">
                              <Zap size={7} className={isUnlocked ? 'text-emerald-600' : 'text-amber-600'} />
                              <span>+{trophy.points}</span>
                            </div>
                          </div>

                          {/* Emblema central de copa */}
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center mb-0.5 ${isUnlocked ? 'bg-emerald-100 border-emerald-400' : 'bg-slate-100 border-slate-200'}`}>
                            {isUnlocked ? (
                              <Trophy size={10} className="text-emerald-700" />
                            ) : (
                              <Lock size={9} className="text-black" />
                            )}
                          </div>

                          {/* Título y descripción */}
                          <h4 className="text-[8px] font-black uppercase tracking-tight leading-tight line-clamp-2 text-black mb-0.5 min-h-[18px] flex items-center justify-center">
                            {trophy.name}
                          </h4>
                          <p className="text-[7px] font-semibold uppercase leading-tight tracking-wide line-clamp-2 text-black min-h-[16px]">
                            {trophy.description}
                          </p>
                        </div>

                        {/* Asa derecha del trofeo */}
                        <div
                          aria-hidden="true"
                          className={`w-1.5 h-7 rounded-r-full border-[1.5px] border-l-0 shrink-0 -ml-[1px] mt-0.5 ${isUnlocked ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 bg-white/80'}`}
                        />
                      </div>

                      {/* Tallo / Cuello del trofeo */}
                      <div className="flex flex-col items-center -mt-[1px] relative z-0">
                        <div className={`w-3.5 h-1 border-x-[1.5px] ${isUnlocked ? 'bg-emerald-200 border-emerald-500' : 'bg-slate-200 border-slate-300'}`} />
                        <div className={`w-7 h-1 rounded-sm border ${isUnlocked ? 'bg-emerald-200 border-emerald-500' : 'bg-slate-200 border-slate-300'}`} />
                      </div>

                      {/* Pedestal / Placa inferior grabada */}
                      <div
                        className={`w-[78%] -mt-[1px] rounded-t rounded-b-md border-[1.5px] px-1.5 py-[1.5px] flex items-center justify-between gap-1 text-[6.5px] font-black uppercase tracking-wider shadow-xs ${isUnlocked ? 'bg-emerald-100 border-emerald-500' : 'bg-slate-100 border-slate-300'}`}
                      >
                        <span className="text-black">#{trophy.id.replace('t_', '')}</span>
                        {isUnlocked ? (
                          <span className="text-emerald-800 flex items-center gap-0.5 truncate">
                            <CheckCircle2 size={7} strokeWidth={3} /> Desbloqueado
                          </span>
                        ) : (
                          <span className="text-black truncate">Bloqueado</span>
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
            /* ══════════════════ RANKING (~10% más compacto, texto +5%) ══════════════════ */
            <motion.div key="ranking-view" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-2">

              {/* 1. ENCABEZADO Y FILTRO DE PAÍS (COMPACTO) */}
              <div className="bg-white/95 rounded-xl border border-amber-300/75 px-2.5 py-2 md:px-3 md:py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-1.5 shadow-xs">
                <div className="min-w-0">
                  <h2 className="text-[12px] md:text-[14px] font-black text-black tracking-tight uppercase leading-none mb-0.5">
                    Eloquence <span className="text-amber-700">Leaderboard</span>
                  </h2>
                  <p className="text-[8.5px] md:text-[9.5px] text-black font-bold uppercase tracking-wider leading-tight">
                    Ranking de elocuencia y disciplina {activeCountry === 'all' ? 'global' : `en ${activeCountry}`}.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {COUNTRIES.map(c => (
                    <button key={c.code} onClick={() => setActiveCountry(c.code)}
                      className={`px-1.5 py-[1px] rounded-md text-[8.5px] md:text-[9.5px] font-black uppercase tracking-wider transition-all ${activeCountry === c.code ? 'bg-amber-400 text-black shadow-2xs' : 'text-black hover:bg-white'
                        }`}
                    >
                      {c.flag} {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between px-1 pt-0.5">
                <span className="text-[8.5px] md:text-[9.5px] font-black uppercase tracking-widest text-black">1. Podio Global</span>
                <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider text-black">Top 3</span>
              </div>

              {/* TOP 3 PODIO REDISEÑADO (HORIZONTAL EN MÓVIL, COMPACTO EN ESCRITORIO) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5">
                {isLoading ? (
                  [1, 2, 3].map(n => <div key={n} className="h-12 md:h-24 rounded-xl bg-white border border-slate-200 animate-pulse" />)
                ) : topThree.length === 0 ? (
                  <div className="col-span-3 py-6 rounded-xl text-center bg-white border border-dashed border-slate-200">
                    <p className="text-[9.5px] font-black text-black uppercase tracking-widest">Sin datos para este país todavía.</p>
                  </div>
                ) : (
                  topThree.map((player, i) => {
                    const rankBadgeClass =
                      i === 0
                        ? 'bg-amber-400 text-black border-amber-500/60'
                        : i === 1
                          ? 'bg-slate-200 text-slate-900 border-slate-300'
                          : 'bg-amber-200/80 text-amber-950 border-amber-400/60';
                    const cardBorderClass =
                      i === 0
                        ? 'border-amber-400 border-l-4 border-l-amber-500 md:border-l'
                        : i === 1
                          ? 'border-slate-300 border-l-4 border-l-slate-400 md:border-l'
                          : 'border-amber-600/45 border-l-4 border-l-amber-600 md:border-l';

                    return (
                      <motion.div
                        key={player.username + i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`relative bg-white/95 rounded-xl border px-2.5 py-1.5 md:p-2.5 flex md:flex-col items-center md:text-center justify-between gap-2 overflow-hidden shadow-xs ${cardBorderClass}`}
                      >
                        <div className="flex md:flex-col items-center gap-2 md:gap-1 min-w-0 flex-1 md:w-full">
                          <span className={`px-1 py-[1px] rounded-md border text-[8px] font-black uppercase tracking-wider shrink-0 md:self-end ${rankBadgeClass}`}>
                            #{player.rank}
                          </span>

                          <div className="relative shrink-0">
                            <div className={`w-7 h-7 md:w-9 md:h-9 rounded-lg flex items-center justify-center text-[10.5px] md:text-[11.5px] font-black border ${player.is_pro ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-100 border-slate-200 text-slate-900'}`}>
                              {player.username?.substring(0, 2).toUpperCase()}
                            </div>
                            <span className="absolute -bottom-1 -right-1 bg-white rounded px-0.5 border border-slate-200 text-[7px] leading-tight">
                              {COUNTRIES.find(c => c.code === player.country_code)?.flag || '🌍'}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1 md:w-full text-left md:text-center">
                            <h3 className="text-[10.5px] md:text-[11.5px] font-black text-black uppercase tracking-tight truncate">
                              {player.is_pro ? 'Executive' : 'Student'} {player.username ? player.username.substring(0, 2).toUpperCase() : '??'}
                            </h3>
                            <div className="flex items-center md:justify-center gap-1 text-[8px] font-bold text-black mt-0.5">
                              <span>Lecciones: <strong className="text-black">{player.completed_lessons}</strong></span>
                              <span className="text-slate-300">•</span>
                              <span className={`font-black uppercase ${player.is_pro ? 'text-amber-700' : 'text-black'}`}>
                                {player.is_pro ? 'Titanium' : 'Standard'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 md:pt-1 md:border-t md:border-slate-100 md:w-full md:justify-center">
                          <div className="flex items-center gap-0.5 text-orange-700 bg-orange-50 border border-orange-200 px-1 py-[1px] rounded-md text-[8px] font-black uppercase whitespace-nowrap">
                            <Flame size={8} fill="currentColor" /> {player.streak_days}
                          </div>
                          <div className="flex items-center gap-0.5 text-amber-900 bg-amber-50 border border-amber-300 px-1 py-[1px] rounded-md text-[8px] font-black uppercase whitespace-nowrap">
                            <Zap size={8} fill="currentColor" /> {player.eloquence_points} pts
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>

              {/* TABLA RESTO */}
              {remaining.length > 0 && (
                <>
                  <div className="flex items-center justify-between px-1 pt-0.5">
                    <span className="text-[8.5px] md:text-[9.5px] font-black uppercase tracking-widest text-black">2. Tabla de Posiciones</span>
                    <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider text-black">Clasificación</span>
                  </div>
                  <div className="bg-white/95 rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                    <div className="grid grid-cols-[30px,1fr,46px,42px,58px] sm:grid-cols-[42px,1fr,68px,68px,82px] px-2 sm:px-3 py-1 bg-slate-50 text-black text-[8px] sm:text-[9px] font-black uppercase tracking-wider border-b border-slate-200">
                      <span>Pos</span>
                      <span>Perfil</span>
                      <span className="text-center">Lecc.</span>
                      <span className="text-center">Racha</span>
                      <span className="text-right">Pts</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {remaining.map((player, idx) => (
                        <div key={player.username + idx} className="grid grid-cols-[30px,1fr,46px,42px,58px] sm:grid-cols-[42px,1fr,68px,68px,82px] px-2 sm:px-3 py-1 sm:py-1.5 items-center hover:bg-slate-50/70 transition-colors">
                          <span className="text-[9.5px] sm:text-[10.5px] font-black text-black">#{player.rank}</span>
                          <div className="flex items-center gap-1.5 min-w-0">
                            <div className={`w-5 h-5 rounded-md flex items-center justify-center text-[8.5px] font-black shrink-0 border ${player.is_pro ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-100 border-slate-200 text-black'}`}>
                              {player.username?.substring(0, 2).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex items-center gap-1">
                              <span className="font-black text-[9.5px] sm:text-[10.5px] text-black uppercase tracking-tight truncate">
                                {player.is_pro ? 'Exec' : 'Student'} {player.username ? player.username.substring(0, 2).toUpperCase() : '??'}
                              </span>
                              {player.is_pro && <ShieldCheck size={9} className="text-amber-700 shrink-0" />}
                            </div>
                          </div>
                          <div className="text-center text-[9.5px] sm:text-[10.5px] font-black text-black">{player.completed_lessons}</div>
                          <div className="flex justify-center">
                            <div className="flex items-center gap-0.5 text-orange-700 bg-orange-50 px-1 py-[1px] rounded text-[8.5px] font-black">
                              <Flame size={7.5} fill="currentColor" /> {player.streak_days}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center justify-end gap-0.5 text-black font-black text-[9.5px] sm:text-[10.5px]">
                              <Zap size={8.5} className="text-amber-700 shrink-0" />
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

        {/* BANNER DE MEMBRESÍA CONCIENTE DEL PLAN ACTIVO (~10% más compacto, texto +5%) */}
        {effectiveTier === 'executive' ? (
          <div className="bg-emerald-50/70 rounded-xl p-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 border border-emerald-300/80 mt-2.5 shadow-xs">
            <div className="flex items-center gap-2 min-w-0">
              <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0">
                <ShieldCheck size={13} />
              </div>
              <div className="min-w-0">
                <h4 className="text-black text-[10px] font-black uppercase tracking-wider mb-0.5">
                  Membresía Executive Activa
                </h4>
                <p className="text-black text-[9px] font-semibold leading-snug">
                  Ya cuentas con acceso total a IA ejecutiva, simuladores y todas las lecciones sin límites.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="w-full sm:w-auto px-3.5 py-1.5 rounded-lg bg-white hover:bg-emerald-100/70 border border-emerald-300 text-emerald-900 text-[9px] font-black uppercase tracking-wider transition-all active:scale-95 shrink-0"
            >
              Ver Mi Plan
            </button>
          </div>
        ) : (
          <div className="bg-amber-50/75 rounded-xl p-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 border border-amber-300 mt-2.5 shadow-xs">
            <div className="flex items-center gap-2 min-w-0">
              <div className="p-1.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-300 shrink-0">
                <Crown size={13} />
              </div>
              <div className="min-w-0">
                <h4 className="text-black text-[10px] font-black uppercase tracking-wider mb-0.5">
                  {effectiveTier === 'pro' ? 'Plan PRO Activo · Sube a Executive' : 'Mejorar Plan'}
                </h4>
                <p className="text-black text-[9px] font-semibold leading-snug">
                  Desbloquea beneficios premium, IA ejecutiva y simuladores de negocios avanzados.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="w-full sm:w-auto px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-[9px] font-black uppercase tracking-wider transition-all active:scale-95 shrink-0"
            >
              {effectiveTier === 'pro' ? 'Subir a Executive' : 'Mejorar Plan'}
            </button>
          </div>
        )}
      </main>
      {showUpgradeModal && <UpgradeModal onClose={() => setShowUpgradeModal(false)} />}
    </div>
  );
}
