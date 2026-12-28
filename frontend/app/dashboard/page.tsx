'use client';

/**
 * ==============================================================================
 * ONIXLINGO LMS DASHBOARD - CORPORATE TEAL (ULTRA COMPACT - PREMIUM ACCORDION & ZIGZAG)
 * ==============================================================================
 */

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/useAuthStore';
import Sidebar from '@/components/dashboard/sidebar';
import Cookies from 'js-cookie';
import apiClient, { performFullLogout } from '@/lib/apiClient';
import { fetchDashboardDataCached } from '@/lib/dashboardCache';
import dynamic from 'next/dynamic';
import MiniVortexTransition from '@/components/MiniVortexTransition';

const UpgradeModal = dynamic(() => import('@/components/pro/UpgradeModal').then(mod => mod.UpgradeModal), { ssr: false });
const StatsModal = dynamic(() => import('@/components/dashboard/StatsModal').then(mod => mod.StatsModal), { ssr: false });

import { ServerAwakeLoader } from '@/components/ui/Server/ServerAwakeLoader';
import { motion, Variants } from 'framer-motion';
import { AdBanner } from '@/components/ads/AdBanner';

import {
  Lock, Trophy, Award, Zap, Flame, Headphones, BookOpen, ArrowRight,
  Shield, LayoutGrid, Loader2, User, ChevronDown, ChevronUp, Star as Sparkles, Crown, LogOut
} from 'lucide-react';
import PracticeReminderWidget from '@/components/dashboard/PracticeReminderWidget';

// Extracted Components
import { PulseLoader } from '@/components/PulseLoader';
import { EnergyRegenerator } from '@/components/EnergyRegenerator';
import { HeaderStats, type StatsSectionTab } from './components/HeaderStats';
import { LessonZigZagCard, LessonStatus } from './components/LessonZigZagCard';
import { generateGeneralTrophies } from '@/lib/trophies';

const LANGUAGE_COLORS: Record<string, { primary: string, secondary: string, accent: string, selection: string, bg: string }> = {
  en: { primary: 'sky-400', secondary: 'sky-50', accent: 'sky-500', selection: 'bg-sky-100', bg: 'text-sky-900' },
  fr: { primary: 'cyan-500', secondary: 'cyan-50', accent: 'cyan-600', selection: 'bg-cyan-100', bg: 'text-cyan-900' },
  zh: { primary: 'indigo-200', secondary: 'indigo-50', accent: 'indigo-300', selection: 'bg-indigo-100', bg: 'text-indigo-900' },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.03 } }
};

export default function DashboardPage() {
  const router = useRouter();
  const { setMode, activeLanguage, setLanguage, userTier, setUserTier } = useUIStore();

  const [isMounted, setIsMounted] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [dashboardData, setDashboardData] = useState<any>({ standard: [], pro: [], vocab: [] });
  const [userStats, setUserStats] = useState<any>({ xp: 0, lessons: 0, streak: 0, premiumCount: 0, xp_history: [], level_details: null, last_activity_at: null });
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [isUserPremium, setIsUserPremium] = useState(false);
  const [globalProgress, setGlobalProgress] = useState(0);
  const [timeMode, setTimeMode] = useState<'basic' | 'intermediate' | 'advanced'>('basic');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [statsModalTab, setStatsModalTab] = useState<StatsSectionTab>('level');

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [isActivityRowExpanded, setIsActivityRowExpanded] = useState(false);
  const [navigatingExec, setNavigatingExec] = useState(false);
  const [currentCurriculum, setCurrentCurriculum] = useState<any[]>([]);

  const getProgressPercentage = () => globalProgress;

  const getCompletedCount = (baseId: string) => {
    if (!dashboardData?.standard) return 0;
    return Array.from({ length: 10 }).filter((_, i) => {
      const vNum = i + 1;
      return dashboardData.standard.some(
        (l: any) => l.lesson_id === `${baseId}_v${vNum}` && l.status === 'completed'
      );
    }).length;
  };

  useEffect(() => {
    let cancelled = false;
    setExpandedSections({});
    const loadCurriculum = async () => {
      if (activeLanguage === 'fr') {
        const mod = await import('@/data/curriculum_fr');
        if (!cancelled) setCurrentCurriculum(mod.CURRICULUM_FR);
      } else if (activeLanguage === 'zh') {
        const mod = await import('@/data/curriculum_zh');
        if (!cancelled) setCurrentCurriculum(mod.CURRICULUM_ZH);
      } else {
        const mod = await import('@/data/curriculum');
        if (!cancelled) setCurrentCurriculum(mod.CURRICULUM);
      }
    };
    loadCurriculum();
    return () => { cancelled = true; };
  }, [activeLanguage]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  useEffect(() => {
    setIsMounted(true);
    const token = Cookies.get('access_token');
    const storedUsername = Cookies.get('username') || 'Usuario';
    setCurrentUser(storedUsername);

    if (token) {
      const prefetchTimer = window.setTimeout(() => {
        router.prefetch('/dashboard/vocabulary');
        router.prefetch('/dashboard/chess');
        router.prefetch('/dashboard/leaderboard');
        router.prefetch('/dashboard/profile');
        router.prefetch('/dashboard/pro');
      }, 350);
      const loadData = async () => {
        try {
          const cache = await fetchDashboardDataCached();
          
          if (cache.mapRes) setDashboardData(cache.mapRes);
          if (cache.statsRes) {
            setUserStats({
              xp: cache.statsRes.total_xp || 0,
              lessons: cache.statsRes.completed_modules || 0,
              streak: cache.statsRes.streak_days || 0,
              premiumCount: cache.statsRes.premium_users_count ?? 0,
              xp_history: cache.statsRes.xp_history || [],
              level_details: cache.statsRes.level_details || null,
              last_activity_at: cache.statsRes.last_activity_at || null
            });
            setGlobalProgress(cache.statsRes.global_progress || 0);
          }
          if (cache.userRes) {
            let tierVal = (cache.userRes.membership?.tier || cache.userRes.tier || 'free').toLowerCase();
            if (tierVal === 'titanium') tierVal = 'executive';
            setUserTier(tierVal as 'free' | 'pro' | 'executive');
            setIsUserPremium(tierVal === 'pro' || tierVal === 'executive');

            if (cache.userRes.username) {
              setCurrentUser(cache.userRes.username);
              Cookies.set('username', cache.userRes.username);
            }
          }
          if (cache.leadRes) {
            setLeaderboard(cache.leadRes.leaderboard || []);
          }
        } catch (error) {
          console.error("Error fetching dashboard data:", error);
          if (!dashboardData) setDashboardData({ standard: [] });
        }
      };
      loadData();
      return () => window.clearTimeout(prefetchTimer);
    } else {
      router.push('/login');
    }
  }, [router]);

  const dynamicLeaderboard = useMemo(() => {
    let list = [...leaderboard].filter(item => item.alias?.toLowerCase() !== 'diana');

    if (!list.some(item => item.isMe)) {
      list.push({
        rank: '-',
        alias: currentUser || 'Tú',
        xp: userStats.xp,
        isMe: true
      });
    }

    return list
      .sort((a, b) => b.xp - a.xp)
      .map((item, idx) => ({
        rank: item.rank === '-' ? '-' : idx + 1,
        name: item.alias,
        count: `${(item.xp || 0).toLocaleString()} XP`,
        isMe: item.isMe
      }));
  }, [leaderboard, currentUser, userStats.xp]);

  const generalTrophies = useMemo(() => generateGeneralTrophies(userStats.xp, userStats.streak, userStats.lessons), [userStats.xp, userStats.streak, userStats.lessons]);

  const handleSimulatorClick = (e: React.MouseEvent, lessonId: string) => {
    e.preventDefault();
    if (userTier !== 'executive') {
      setShowUpgradeModal(true);
    } else {
      router.push(`/simulator/${lessonId}_v1`);
    }
  };

  const allLessonsFlat = useMemo(() => currentCurriculum.flatMap(section => section.lessons), [currentCurriculum]);

  const standardLessonsMap = useMemo(() => {
    const map = new Map();
    if (dashboardData?.standard) {
      for (const l of dashboardData.standard) {
        if (l.language === activeLanguage || (!l.language && activeLanguage === 'en')) {
          map.set(l.lesson_id, l);
        }
      }
    }
    return map;
  }, [dashboardData?.standard, activeLanguage]);

  const getLessonState = (lessonId: string): LessonStatus => {
    const firstLessonId = currentCurriculum?.[0]?.lessons?.[0]?.id;
    if (!dashboardData?.standard || dashboardData.standard.length === 0) {
      return lessonId === firstLessonId ? 'active' : 'locked';
    }
    const node = standardLessonsMap.get(lessonId);
    if (node) {
      return node.status === 'completed' ? 'completed' : 'active';
    }
    return lessonId === firstLessonId ? 'active' : 'locked';
  };

  const getStars = (lessonId: string) => standardLessonsMap.get(lessonId)?.stars || 0;

  const getLessonProgressPercent = (lessonId: string) => {
    const node = standardLessonsMap.get(lessonId);
    if (node && node.total_steps && node.total_steps > 0) {
      if (node.current_step > 0) {
        return Math.max(1, Math.round((node.current_step / node.total_steps) * 100));
      }
    }
    return 0;
  };

  const theme = useMemo(() => LANGUAGE_COLORS[activeLanguage] || LANGUAGE_COLORS.en, [activeLanguage]);

  if (!isMounted) {
    return null;
  }

  return (
    <MiniVortexTransition>
    <div className={`min-h-screen bg-transparent font-sans text-sky-950 pb-20 lg:pb-0 ${theme.selection} selection:${theme.bg}`}>

      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-2.5 sm:px-6 pt-[12px] pb-2.5 sm:py-0 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-3 shadow-sm">
        {/* Izquierda: Marca */}
        <div className="flex items-center gap-2 shrink-0">
          <BrandLogo className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
          <span className="font-black text-sky-950 text-sm tracking-[0.2em] uppercase hidden sm:block">OnixLingo Hub</span>
        </div>

        {/* Centro: Navegación principal distribuida */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100/90 border border-slate-200/80 p-1 rounded-xl">
          <Link
            href="/dashboard/vocabulary"
            className="px-3.5 py-1.5 rounded-lg text-xs font-black text-black hover:bg-white hover:shadow-xs transition-all uppercase tracking-wider"
          >
            Vocabulario
          </Link>
          <Link
            href="/dashboard/chess"
            className="px-3.5 py-1.5 rounded-lg text-xs font-black text-black hover:bg-white hover:shadow-xs transition-all uppercase tracking-wider"
          >
            Ajedrez
          </Link>
          <Link
            href="/dashboard/leaderboard?tab=ranking"
            className="px-3.5 py-1.5 rounded-lg text-xs font-black text-black hover:bg-white hover:shadow-xs transition-all uppercase tracking-wider flex items-center gap-1.5"
          >
            <Trophy size={13} className="text-amber-600" />
            Ranking
          </Link>
          <Link
            href="/dashboard/profile"
            className="px-3.5 py-1.5 rounded-lg text-xs font-black text-black hover:bg-white hover:shadow-xs transition-all uppercase tracking-wider"
          >
            Perfil
          </Link>
        </div>

        {/* Derecha: Métricas + Modo Executive */}
        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
          <HeaderStats
            xp={userStats.xp}
            streak={userStats.streak}
            onOpenStats={(section) => {
              setStatsModalTab(section);
              setShowStatsModal(true);
            }}
          />

          <Link
            href="/dashboard/leaderboard?tab=ranking"
            className="lg:hidden w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-slate-100/90 hover:bg-sky-100 border border-slate-200/80 flex items-center justify-center transition-all text-black shrink-0"
            aria-label="Ranking"
          >
            <Trophy size={15} className="text-amber-600" />
          </Link>

          <button
            disabled={navigatingExec}
            onClick={() => {
              setNavigatingExec(true);
              setMode('professional');
              router.push('/dashboard/pro');
            }}
            className="bg-amber-400 hover:bg-amber-500 disabled:opacity-75 text-black border border-amber-500 px-2.5 sm:px-4 py-1 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-wide sm:tracking-[0.12em] shadow-sm transition-all active:scale-95 shrink-0 whitespace-nowrap"
          >
            <span className="sm:hidden">{navigatingExec ? 'Abriendo...' : 'Executive'}</span>
            <span className="hidden sm:inline">{navigatingExec ? 'Abriendo Executive...' : 'Modo Executive'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              useAuthStore.getState().logout();
              setMode('student');
              void performFullLogout('/login');
            }}
            className="border border-red-200 bg-red-50/80 hover:bg-red-100 text-red-700 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer"
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
          >
            <LogOut size={14} />
            <span className="hidden xl:inline">Cerrar sesión</span>
          </button>
        </div>
      </nav>

      {/* Navegación rápida móvil / PWA */}
      <div className="lg:hidden bg-white/95 border-b border-slate-200 px-3 py-2 flex items-center justify-around gap-1.5 overflow-x-auto">
        <Link href="/dashboard/vocabulary" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-black text-black uppercase tracking-wider shrink-0">
          Vocabulario
        </Link>
        <Link href="/dashboard/chess" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-black text-black uppercase tracking-wider shrink-0">
          Ajedrez
        </Link>
        <Link href="/dashboard/leaderboard?tab=ranking" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-black text-black uppercase tracking-wider shrink-0">
          Ranking
        </Link>
        <Link href="/dashboard/profile" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-black text-black uppercase tracking-wider shrink-0">
          Perfil
        </Link>
      </div>

      <div className="max-w-full mx-auto flex flex-col xl:flex-row gap-6 pt-6 px-3 md:px-5">
        
        {/* ESPACIO PUBLICITARIO DERECHO */}
        <div className="hidden xl:block w-[160px] shrink-0">
          <div className="sticky top-24 flex justify-center w-full">
            <AdBanner slot="4653526972" style={{ display: 'inline-block', width: '160px', height: '600px' }} />
          </div>
        </div>

        <div className="flex-1 min-w-0 max-w-[1860px] mx-auto w-full flex flex-col lg:flex-row gap-6">

        <div className="flex-1 min-w-0">

          <div className="mb-3 bg-white border border-sky-200/80 px-3.5 py-2.5 rounded-xl shadow-[0_6px_24px_rgba(14,165,233,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 animate-fade-in-up">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-black text-slate-900 tracking-tight uppercase leading-none" style={{ fontSize: '15px' }}>
                  Bienvenido, {currentUser ? currentUser.substring(0, 2).toUpperCase() : '??'}
                </h1>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${
                    userTier === 'executive' || userTier === 'pro'
                      ? 'bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/35'
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {userTier === 'executive' ? 'Executive Tier' : userTier === 'pro' ? 'Pro Tier' : 'Free Tier'}
                </span>
              </div>
              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-wider leading-none">
                Curso activo · {activeLanguage === 'en' ? 'Inglés' : activeLanguage === 'fr' ? 'Francés' : 'Chino'} General
              </p>
            </div>

            <div className="grid grid-cols-3 sm:inline-flex bg-slate-100 p-0.5 rounded-xl border border-slate-200/80 gap-1">
              {(['en', 'fr', 'zh'] as const).map(lang => {
                const isActive = activeLanguage === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang as 'en' | 'fr' | 'zh')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang === 'en' ? 'Inglés' : lang === 'fr' ? 'Francés' : 'Chino'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between px-1 mb-1.5">
            <span className="text-[12.5px] font-black uppercase tracking-widest text-slate-800">
              1. Evaluación y Progreso
            </span>
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Métricas
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 mb-3">

            <div className="bg-white border border-sky-200/80 px-3.5 py-2.5 rounded-xl shadow-[0_6px_24px_rgba(14,165,233,0.06)] flex flex-col justify-between animate-fade-in-up opacity-0 [animation-delay:100ms]">
              <div>
                <div className="flex justify-between items-center font-black uppercase tracking-wider text-sky-950 mb-2">
                  <span className="flex items-center gap-1.5" style={{ fontSize: '12.5px' }}>
                    <Trophy size={13} className="text-[#D4AF37]" /> Progreso General del Curso
                  </span>
                  <span className="text-[#B45309] font-black text-sm">{getProgressPercentage()}%</span>
                </div>
                <div className="h-2 bg-sky-100 rounded-none overflow-hidden border border-sky-200">
                  <motion.div
                    className={`h-full bg-${theme.primary}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${getProgressPercentage()}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>

          </div>

          <div className="flex items-center justify-between px-1 mb-1.5">
            <span className="text-[12.5px] font-black uppercase tracking-widest text-slate-800">
              2. Seguimiento y Logros
            </span>
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Actividad
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-6 mb-4">
            <PracticeReminderWidget
              themeColor="blue"
              isExpanded={isActivityRowExpanded}
              onToggle={() => setIsActivityRowExpanded((prev) => !prev)}
            />

            {(() => {
              const myRankIndex = dynamicLeaderboard.findIndex((item) => item.isMe);
              const myEntry = myRankIndex >= 0 ? dynamicLeaderboard[myRankIndex] : null;
              const myPosition = myRankIndex >= 0 ? `#${myRankIndex + 1}` : '#—';
              const myName = myEntry?.name ? myEntry.name.substring(0, 2).toUpperCase() : (currentUser ? currentUser.substring(0, 2).toUpperCase() : 'TÚ');
              const myScore = myEntry?.count ?? `${userStats.xp} XP`;

              return (
                <div className="bg-white border border-sky-200/80 px-3.5 py-2 rounded-xl shadow-[0_6px_24px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden group animate-fade-in-up opacity-0 [animation-delay:300ms]">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isActivityRowExpanded}
                    onClick={() => setIsActivityRowExpanded((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsActivityRowExpanded((prev) => !prev);
                      }
                    }}
                    className="flex items-center justify-between gap-2 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Trophy size={13} className="text-[#D4AF37] shrink-0" />
                      <h3 className="font-black uppercase tracking-tight text-sky-950 truncate" style={{ fontSize: '12.5px' }}>
                        Ranking Global
                      </h3>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200 shrink-0 font-mono">
                        {myPosition}
                      </span>
                    </div>

                    <span className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 shrink-0" aria-hidden="true">
                      {isActivityRowExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </span>
                  </div>

                  {isActivityRowExpanded && (
                    <div className="mt-3 pt-3 border-t border-slate-200/70 space-y-2.5">
                      <p className="text-[11px] font-medium text-slate-600 leading-snug">
                        Tu posición actual en la clasificación global de XP.
                      </p>

                      <div className="flex items-center justify-between p-2.5 rounded-xl border border-sky-200 bg-sky-50/40 text-sky-950 font-extrabold">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-black ${
                              myRankIndex === 0
                                ? 'bg-[#D4AF37]/25 text-slate-900'
                                : myRankIndex === 1
                                  ? 'bg-slate-300 text-slate-900'
                                  : 'bg-sky-900 text-white'
                            }`}
                          >
                            {myRankIndex >= 0 ? myRankIndex + 1 : '—'}
                          </span>
                          <span className="text-xs font-black">{myName} (Tú)</span>
                        </div>
                        <span className="font-mono text-xs font-black text-sky-950">{myScore}</span>
                      </div>

                      <Link
                        href="/dashboard/leaderboard"
                        className="block text-center text-[10px] font-black uppercase tracking-wider text-sky-700 hover:text-sky-950 pt-0.5"
                      >
                        Ver tabla completa →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })()}

            {(() => {
              const unlockedCount = generalTrophies.filter((t) => t.unlocked).length;
              return (
                <div className="bg-white border border-sky-200/80 px-3.5 py-2 rounded-xl shadow-[0_6px_24px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden group animate-fade-in-up opacity-0 [animation-delay:400ms]">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isActivityRowExpanded}
                    onClick={() => setIsActivityRowExpanded((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsActivityRowExpanded((prev) => !prev);
                      }
                    }}
                    className="flex items-center justify-between gap-2 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Award size={13} className="text-[#D4AF37] shrink-0" />
                      <h3 className="font-black uppercase tracking-tight text-sky-950 truncate" style={{ fontSize: '12.5px' }}>
                        Trofeos Generales
                      </h3>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200 shrink-0 font-mono">
                        {unlockedCount}/200
                      </span>
                    </div>

                    <span className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 shrink-0" aria-hidden="true">
                      {isActivityRowExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </span>
                  </div>

                  {isActivityRowExpanded && (
                    <div className="mt-3 pt-3 border-t border-slate-200/70 space-y-2.5">
                      <p className="text-[11px] font-medium text-slate-600 leading-snug">
                        Consigue metas para desbloquear tus insignias.
                      </p>

                      <div className="space-y-1.5 max-h-[200px] overflow-y-auto pr-1 custom-scrollbar">
                        {generalTrophies.map((badge, idx) => (
                          <div
                            key={idx}
                            className={`flex items-center justify-between p-2 rounded-lg border ${
                              badge.unlocked
                                ? 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-slate-900'
                                : 'border-sky-100 text-slate-600 opacity-70'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {badge.icon === 'Crown' && <Crown size={12} className={badge.unlocked ? 'text-[#D4AF37]' : 'text-blue-900'} />}
                              {badge.icon === 'Flame' && <Flame size={12} className={badge.unlocked ? 'text-[#D4AF37]' : 'text-blue-900'} />}
                              {badge.icon === 'Award' && <Award size={12} className={badge.unlocked ? 'text-[#D4AF37]' : 'text-blue-900'} />}
                              {badge.icon === 'Sparkles' && <Sparkles size={12} className={badge.unlocked ? 'text-[#D4AF37]' : 'text-blue-900'} />}

                              <div className="text-left min-w-0">
                                <p className="text-xs font-black leading-tight truncate">{badge.title}</p>
                                <p className="text-[10px] font-semibold text-blue-900 mt-0.5 leading-tight">{badge.desc}</p>
                              </div>
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest shrink-0 ml-2">
                              {badge.unlocked ? '✓' : '🔒'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          <div className="flex items-center justify-between px-1 mb-1.5 mt-1">
            <span className="text-[12.5px] font-black uppercase tracking-widest text-slate-800">
              3. Ejercicios por Nivel
            </span>
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Lecciones
            </span>
          </div>
          <div className="flex items-center justify-between gap-2.5 px-3 py-2.5 mb-3 rounded-xl bg-white/95 border border-[#D4AF37]/50 shadow-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#b5952f] flex items-center justify-center text-slate-950 shadow-sm shrink-0">
                <BookOpen size={16} />
              </div>
              <div className="min-w-0">
                <h2
                  className="font-black uppercase tracking-wide leading-tight bg-gradient-to-r from-amber-700 via-yellow-600 to-[#B45309] bg-clip-text text-transparent"
                  style={{ fontSize: '16px' }}
                >
                  Ruta de Aprendizaje
                </h2>
                <p className="text-[11px] font-semibold text-black leading-snug">
                  Selecciona un nivel para iniciar tus lecciones y prácticas.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/40 shrink-0">
              {currentCurriculum.length} niveles
            </span>
          </div>

          <motion.div
            key={activeLanguage}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-2.5"
          >
            {currentCurriculum.map((section, sIdx) => {
              const sectionCompletedCount = section.lessons.filter(l => getLessonState(l.id) === 'completed').length;
              const sectionTotalCount = section.lessons.length;
              const isExpanded = !!expandedSections[section.id];
              const isLockedTier = userTier === 'free' && sIdx !== 0;

              return (
                <div key={section.id} className="bg-white border border-sky-200/80 rounded-xl shadow-[0_4px_16px_rgba(14,165,233,0.06)] overflow-hidden">

                  <div
                    onClick={() => {
                      if (isLockedTier) {
                        setShowUpgradeModal(true);
                      } else {
                        toggleSection(section.id);
                      }
                    }}
                    className={`
                      flex items-center justify-between gap-2.5 px-3.5 py-2.5 cursor-pointer transition-all border-b select-none
                      ${isExpanded ? 'bg-sky-50/70 border-sky-200' : 'bg-white hover:bg-sky-50/40 border-transparent'}
                      ${isLockedTier ? 'opacity-75 bg-slate-50/70 hover:bg-slate-100/60' : ''}
                    `}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isLockedTier ? 'bg-slate-100 text-slate-400' : 'bg-sky-100/90 text-sky-800 border border-sky-200/70'}`}>
                        {isLockedTier ? <Lock size={14} /> : <LayoutGrid size={14} />}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h2 className="font-black text-sky-950 leading-tight" style={{ fontSize: '14.5px' }}>
                            {section.title}
                          </h2>
                          {isLockedTier && (
                            <span className="bg-[#D4AF37]/15 text-[#B45309] text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded border border-[#D4AF37]/30">
                              PRO
                            </span>
                          )}
                        </div>
                        <p className="text-[12px] font-medium text-black leading-snug mt-0.5 normal-case">
                          {section.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {!isLockedTier ? (
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200 font-mono">
                          {sectionCompletedCount}/{sectionTotalCount}
                        </span>
                      ) : (
                        <span className="hidden sm:inline-block text-[10px] font-black uppercase tracking-wider text-[#B45309] bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-2 py-0.5 rounded-md">
                          PRO · $129
                        </span>
                      )}

                      {!isLockedTier ? (
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-blue-900"
                        >
                          <ChevronDown size={14} />
                        </motion.div>
                      ) : (
                        <div className="text-blue-900">
                          <Lock size={12} />
                        </div>
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <motion.div
                      initial="hidden"
                      animate="show"
                      variants={containerVariants}
                      className="px-3 py-2.5 sm:p-3.5 relative bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-sky-50 to-sky-100/20 border-t border-sky-200"
                    >
                      <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[2px] bg-sky-200 -translate-x-1/2 z-0" />

                      <div className="space-y-1.5 md:space-y-2 relative z-10">
                        {section.lessons.map((lesson, lIdx) => {
                          const status = getLessonState(lesson.id);
                          const stars = getStars(lesson.id);
                          const globalIndex = allLessonsFlat.findIndex(l => l.id === lesson.id);
                          const isEven = lIdx % 2 === 0;

                          return (
                            <LessonZigZagCard
                              key={lesson.id}
                              lesson={lesson}
                              status={status}
                              stars={stars}
                              progressPercent={getLessonProgressPercent(lesson.id)}
                              globalIndex={globalIndex}
                              isEven={isEven}
                              theme={theme}
                              timeMode={timeMode}
                            />
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </motion.div>

          <div className="mt-6 mb-10">
            <div className="flex items-center justify-between gap-2.5 px-3 py-2.5 mb-3 rounded-xl bg-white/95 border border-[#D4AF37]/50 shadow-sm">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#b5952f] flex items-center justify-center text-slate-950 shadow-sm shrink-0">
                  <Shield size={16} />
                </div>
                <div className="min-w-0">
                  <h2
                    className="font-black uppercase tracking-wide leading-tight bg-gradient-to-r from-amber-700 via-yellow-600 to-[#B45309] bg-clip-text text-transparent"
                    style={{ fontSize: '15px' }}
                  >
                    Simuladores Estratégicos
                  </h2>
                  <p className="text-[11px] font-semibold text-black leading-snug">
                    Práctica intensiva y evaluación tipo TOEIC®.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/40 shrink-0">
                3 modos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
              {[
                {
                  id: 'toeic_listening',
                  href: '/lesson/toeic_listening',
                  title: 'TOEIC Listening',
                  subtitle: 'Comprensión auditiva ejecutiva',
                  Icon: Headphones,
                },
                {
                  id: 'toeic_reading',
                  href: '/lesson/toeic_reading',
                  title: 'TOEIC Reading',
                  subtitle: 'Análisis lector y vocabulario',
                  Icon: BookOpen,
                },
                {
                  id: 'toeic_mock',
                  href: '/lesson/toeic_mock',
                  title: 'Simulador TOEIC®',
                  subtitle: 'Evaluación completa Listening & Reading',
                  Icon: Trophy,
                },
              ].map(({ id, href, title, subtitle, Icon }) => {
                const isExecLocked = userTier !== 'executive';
                const completedCount = getCompletedCount(id);

                return (
                  <Link
                    key={id}
                    href={href}
                    onClick={(e) => handleSimulatorClick(e, id)}
                    className={`px-3 py-2.5 rounded-xl border border-l-4 transition-all flex items-center gap-3 group relative overflow-hidden ${
                      isExecLocked
                        ? 'bg-gradient-to-r from-red-50/50 via-white to-white border-red-200 border-l-red-500'
                        : 'bg-gradient-to-r from-blue-50/70 via-white to-white border-blue-300 border-l-blue-600 hover:border-blue-500 shadow-sm'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isExecLocked
                          ? 'bg-red-100 text-red-700 border border-red-200'
                          : 'bg-blue-600 text-white shadow-sm'
                      }`}
                    >
                      <Icon size={16} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span
                          className={`text-[9.5px] font-black uppercase tracking-wider ${
                            isExecLocked
                              ? 'text-red-700'
                              : completedCount > 0
                                ? 'text-[#B45309]'
                                : 'text-blue-700'
                          }`}
                        >
                          {isExecLocked ? 'Executive · Bloqueado' : completedCount > 0 ? '✓ Completado' : 'Disponible · Versión Única'}
                        </span>
                      </div>
                      <h4 className="font-black text-black uppercase tracking-tight leading-tight truncate" style={{ fontSize: '12px' }}>
                        {title}
                      </h4>
                      <p className="text-black font-medium leading-snug mt-0.5 truncate" style={{ fontSize: '10.5px' }}>
                        {subtitle}
                      </p>
                    </div>

                    <div className="shrink-0">
                      {isExecLocked ? (
                        <span className="w-7 h-7 rounded-lg bg-red-100 text-red-700 border border-red-200 flex items-center justify-center">
                          <Lock size={13} />
                        </span>
                      ) : (
                        <span className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                          <ArrowRight size={14} />
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* SIDEBAR DERECHO */}
        <div className="hidden lg:flex flex-col gap-6 w-80 flex-shrink-0 lg:sticky lg:top-20 lg:self-start">
          <Sidebar userStats={userStats} />

          {/* AdSense debajo de Rendimiento */}
          <div className="mt-4 flex justify-center w-full">
            <AdBanner slot="9483726154" style={{ display: 'inline-block', width: '300px', height: '490px' }} />
          </div>
        </div>
        </div> {/* CIERRE CONTENEDOR CENTRAL */}

      </div> {/* CIERRE WRAPPER PRINCIPAL CON ANUNCIOS */}

      {showUpgradeModal && <UpgradeModal onClose={() => setShowUpgradeModal(false)} />}
      {showStatsModal && <StatsModal onClose={() => setShowStatsModal(false)} userStats={userStats} initialTab={statsModalTab} />}
    </div>
    </MiniVortexTransition>
  );
}