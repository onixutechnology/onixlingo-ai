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
  Lock, Trophy, Headphones, BookOpen, ArrowRight,
  Shield, LayoutGrid, Loader2, User, ChevronDown, Star as Sparkles, Crown, LogOut, Clock
} from 'lucide-react';
import PracticeReminderWidget from '@/components/dashboard/PracticeReminderWidget';
import { getStandardSectionAverageMinutes, SIMULATOR_MINUTES } from '@/data/lessonDurations';
import { isLevelCertificationLessonId } from '@/lib/certification';

// Extracted Components
import { PulseLoader } from '@/components/PulseLoader';
import { EnergyRegenerator } from '@/components/EnergyRegenerator';
import { HeaderStats, type StatsSectionTab } from './components/HeaderStats';
import { LessonZigZagCard, LessonStatus } from './components/LessonZigZagCard';

const LANGUAGE_COLORS: Record<string, { primary: string, barBg: string, secondary: string, accent: string, selection: string, bg: string }> = {
  en: { primary: 'sky-400', barBg: 'bg-sky-500', secondary: 'sky-50', accent: 'sky-500', selection: 'bg-sky-100', bg: 'text-sky-900' },
  fr: { primary: 'cyan-500', barBg: 'bg-cyan-600', secondary: 'cyan-50', accent: 'cyan-600', selection: 'bg-cyan-100', bg: 'text-cyan-900' },
  zh: { primary: 'indigo-200', barBg: 'bg-indigo-500', secondary: 'indigo-50', accent: 'indigo-300', selection: 'bg-indigo-100', bg: 'text-indigo-900' },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.15 } }
};

export default function DashboardPage() {
  const router = useRouter();
  const { setMode, activeLanguage, setLanguage, userTier, setUserTier } = useUIStore();

  const [isMounted, setIsMounted] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [dashboardData, setDashboardData] = useState<any>({ standard: [], pro: [], vocab: [] });
  const [userStats, setUserStats] = useState<any>({ xp: 0, lessons: 0, streak: 0, premiumCount: 0, xp_history: [], level_details: null, last_activity_at: null });
  const [isUserPremium, setIsUserPremium] = useState(false);
  const [timeMode, setTimeMode] = useState<'basic' | 'intermediate' | 'advanced'>('basic');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [statsModalTab, setStatsModalTab] = useState<StatsSectionTab>('level');

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [sectionPages, setSectionPages] = useState<Record<string, number>>({});
  const [navigatingExec, setNavigatingExec] = useState(false);
  const [currentCurriculum, setCurrentCurriculum] = useState<any[]>([]);
  const SECTION_PAGE_SIZE = 20;

  const getCompletedCount = (baseId: string) => {
    let count = 0;
    for (let i = 1; i <= 10; i++) {
      if (standardLessonsMap.get(`${baseId}_v${i}`)?.status === 'completed') {
        count++;
      }
    }
    return count;
  };

  useEffect(() => {
    let cancelled = false;
    setExpandedSections({});
    setSectionPages({});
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
        router.prefetch('/simulator/toeic_listening_v1');
        router.prefetch('/simulator/toeic_reading_v1');
        router.prefetch('/simulator/toeic_mock_v1');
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
          }
          if (cache.userRes) {
            let tierVal = (cache.userRes.membership?.tier || cache.userRes.tier || 'free').toLowerCase();
            if (tierVal === 'titanium') tierVal = 'executive';
            setUserTier(tierVal as 'free' | 'pro' | 'executive');
            setIsUserPremium(tierVal === 'pro' || tierVal === 'executive');
            useAuthStore.getState().updateUser({ tier: tierVal, is_pro: tierVal !== 'free' });

            if (cache.userRes.username) {
              setCurrentUser(cache.userRes.username);
              Cookies.set('username', cache.userRes.username);
            }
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

  const handleSimulatorClick = (e: React.MouseEvent, lessonId: string) => {
    e.preventDefault();
    if (userTier !== 'executive') {
      setShowUpgradeModal(true);
    } else {
      router.push(`/simulator/${lessonId}_v1`);
    }
  };

  const allLessonsFlat = useMemo(() => currentCurriculum.flatMap(section => section.lessons), [currentCurriculum]);

  const lessonGlobalIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    allLessonsFlat.forEach((l: any, idx: number) => map.set(l.id, idx));
    return map;
  }, [allLessonsFlat]);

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

  const courseProgress = useMemo(() => {
    const total = allLessonsFlat.length;
    if (total === 0) return { completed: 0, total: 0, percent: 0, barWidth: 0 };

    let completed = 0;
    for (const lesson of allLessonsFlat) {
      if (standardLessonsMap.get(lesson.id)?.status === 'completed') {
        completed++;
      }
    }

    const rawPercent = (completed / total) * 100;
    const percent =
      completed === 0
        ? 0
        : rawPercent < 10
          ? Number(rawPercent.toFixed(1))
          : Math.round(rawPercent);
    const barWidth = completed === 0 ? 0 : Math.max(1.5, Math.min(100, rawPercent));

    return { completed, total, percent, barWidth };
  }, [allLessonsFlat, standardLessonsMap]);

  const getLessonState = (lessonId: string): LessonStatus => {
    const firstLessonId = currentCurriculum?.[0]?.lessons?.[0]?.id;
    if (!dashboardData?.standard || dashboardData.standard.length === 0) {
      return lessonId === firstLessonId ? 'active' : 'locked';
    }
    const node = standardLessonsMap.get(lessonId);
    if (node) {
      return node.status === 'completed' ? 'completed' : 'active';
    }
    if (isLevelCertificationLessonId(lessonId)) {
      const idx = lessonGlobalIndexMap.get(lessonId);
      if (idx !== undefined && idx > 0) {
        const prevId = allLessonsFlat[idx - 1]?.id;
        if (prevId && standardLessonsMap.get(prevId)?.status === 'completed') {
          return 'active';
        }
      }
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
              const rawTier = (userTier || useAuthStore.getState().user?.tier || 'free').toLowerCase();
              const isExec = rawTier === 'executive' || rawTier === 'titanium';
              if (isExec) {
                setNavigatingExec(true);
                setMode('professional');
                router.push('/dashboard/pro');
              } else {
                setShowUpgradeModal(true);
              }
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

      <div className="max-w-full mx-auto flex flex-col xl:flex-row gap-4 pt-3.5 px-2.5 md:px-4">
        
        {/* ESPACIO PUBLICITARIO DERECHO */}
        <div className="hidden xl:block w-[160px] shrink-0">
          <div className="sticky top-20 flex justify-center w-full">
            <AdBanner slot="4653526972" style={{ display: 'inline-block', width: '160px', height: '600px' }} />
          </div>
        </div>

        <div className="flex-1 min-w-0 max-w-[1860px] mx-auto w-full flex flex-col lg:flex-row gap-4">

        <div className="flex-1 min-w-0">

          <div className="mb-2 bg-white border border-sky-200/80 px-2.5 py-1.5 rounded-xl shadow-[0_4px_16px_rgba(14,165,233,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 animate-fade-in-up">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-black text-slate-900 tracking-tight uppercase leading-none" style={{ fontSize: '13px' }}>
                Bienvenido, {currentUser ? currentUser.substring(0, 2).toUpperCase() : '??'}
              </h1>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[8.5px] font-black uppercase tracking-wider ${
                  userTier === 'executive' || userTier === 'pro'
                    ? 'bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/35'
                    : 'bg-slate-100 text-black border border-slate-200'
                }`}
              >
                {userTier === 'executive' ? 'Executive Tier' : userTier === 'pro' ? 'Pro Tier' : 'Free Tier'}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:inline-flex bg-slate-100 p-0.5 rounded-xl border border-slate-200/80 gap-1">
              {(['en', 'fr', 'zh'] as const).map(lang => {
                const isActive = activeLanguage === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang as 'en' | 'fr' | 'zh')}
                    className={`px-2 py-0.5 rounded-lg text-[9.5px] font-black uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-black hover:text-slate-900'
                    }`}
                  >
                    {lang === 'en' ? 'Inglés' : lang === 'fr' ? 'Francés' : 'Chino'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between px-1 mb-1">
            <span className="text-[10.5px] font-black uppercase tracking-widest text-black">
              1. Evaluación y Progreso
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 mb-2">

            <div className="bg-white border border-sky-200/80 px-3 py-2 rounded-xl shadow-[0_4px_16px_rgba(14,165,233,0.06)] flex flex-col justify-between animate-fade-in-up opacity-0 [animation-delay:100ms]">
              <div>
                <div className="flex justify-between items-center font-black uppercase tracking-wider text-black mb-1.5 gap-2">
                  <span className="flex items-center gap-1.5" style={{ fontSize: '11px' }}>
                    <Trophy size={12} className="text-[#D4AF37] shrink-0" /> Progreso General del Curso
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {courseProgress.total > 0 && (
                      <span className="text-[10px] font-bold font-mono text-black">
                        {courseProgress.completed}/{courseProgress.total}
                      </span>
                    )}
                    <span className="text-[#B45309] font-black text-xs">{courseProgress.percent}%</span>
                  </div>
                </div>
                <div className="h-2 bg-sky-100 rounded-full overflow-hidden border border-sky-200">
                  <div
                    className={`h-full ${theme.barBg} rounded-full transition-all duration-500`}
                    style={{ width: `${courseProgress.barWidth}%` }}
                  />
                </div>
              </div>
            </div>

          </div>

          <div className="flex items-center justify-between px-1 mb-1">
            <span className="text-[10.5px] font-black uppercase tracking-widest text-black">
              2. Recordatorio
            </span>
          </div>
          <div className="mb-2.5">
            <PracticeReminderWidget themeColor="blue" compact />
          </div>

          <div className="flex items-center justify-between px-1 mb-1">
            <span className="text-[10.5px] font-black uppercase tracking-widest text-black">
              3. Ejercicios por Nivel
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 px-2.5 py-2 mb-2 rounded-xl bg-white/95 border border-[#D4AF37]/50 shadow-xs">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#b5952f] flex items-center justify-center text-slate-950 shadow-xs shrink-0">
                <BookOpen size={14} />
              </div>
              <div className="min-w-0">
                <h2
                  className="font-black uppercase tracking-wide leading-tight bg-gradient-to-r from-amber-700 via-yellow-600 to-[#B45309] bg-clip-text text-transparent"
                  style={{ fontSize: '12px' }}
                >
                  Ruta de Aprendizaje
                </h2>
                <p className="text-[10px] font-semibold text-black leading-snug">
                  Selecciona un nivel para iniciar tus lecciones y prácticas.
                </p>
              </div>
            </div>
            <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/40 shrink-0">
              {currentCurriculum.length} niveles
            </span>
          </div>

          <motion.div
            key={activeLanguage}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-1.5"
          >
            {currentCurriculum.map((section, sIdx) => {
              const sectionCompletedCount = section.lessons.filter(l => getLessonState(l.id) === 'completed').length;
              const sectionTotalCount = section.lessons.length;
              const isExpanded = !!expandedSections[section.id];
              const isLockedTier = userTier === 'free' && sIdx > 1;
              const sectionAvgMinutes = getStandardSectionAverageMinutes(section.id);

              return (
                <div key={section.id} className="bg-white border border-sky-200/80 rounded-xl shadow-[0_3px_12px_rgba(14,165,233,0.05)] overflow-hidden">

                  <div
                    onClick={() => {
                      if (isLockedTier) {
                        setShowUpgradeModal(true);
                      } else {
                        toggleSection(section.id);
                      }
                    }}
                    className={`
                      flex items-center justify-between gap-2 px-2.5 py-2 cursor-pointer transition-all border-b select-none
                      ${isExpanded ? 'bg-sky-50/70 border-sky-200' : 'bg-white hover:bg-sky-50/40 border-transparent'}
                      ${isLockedTier ? 'opacity-75 bg-slate-50/70 hover:bg-slate-100/60' : ''}
                    `}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isLockedTier ? 'bg-slate-100 text-black' : 'bg-sky-100/90 text-sky-800 border border-sky-200/70'}`}>
                        {isLockedTier ? <Lock size={12} /> : <LayoutGrid size={13} />}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h2 className="font-black text-sky-950 leading-tight" style={{ fontSize: '12.5px' }}>
                            {section.title}
                          </h2>
                          {isLockedTier && (
                            <span className="bg-[#D4AF37]/15 text-[#B45309] text-[8.5px] font-black uppercase tracking-wider px-1.5 py-[1px] rounded border border-[#D4AF37]/30">
                              PRO
                            </span>
                          )}
                        </div>
                        <p className="text-[10.5px] font-medium text-black leading-snug mt-0.5 normal-case">
                          {section.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-[1px] rounded-md border whitespace-nowrap ${
                          isLockedTier
                            ? 'bg-red-50/80 border-red-200 text-red-700'
                            : 'bg-sky-50 border-sky-200 text-sky-900'
                        }`}
                        title="Duración promedio por lección en este nivel"
                      >
                        <Clock size={8.5} />
                        {sectionAvgMinutes}m/lec
                      </span>
                      {!isLockedTier ? (
                        <span className="text-[9.5px] font-black px-1.5 py-[1px] rounded-full bg-sky-50 text-sky-900 border border-sky-200 font-mono">
                          {sectionCompletedCount}/{sectionTotalCount}
                        </span>
                      ) : (
                        <span className="hidden sm:inline-block text-[9px] font-black uppercase tracking-wider text-[#B45309] bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-1.5 py-[1px] rounded-md">
                          PRO · $129
                        </span>
                      )}

                      {!isLockedTier ? (
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-blue-900"
                        >
                          <ChevronDown size={13} />
                        </motion.div>
                      ) : (
                        <div className="text-blue-900">
                          <Lock size={11} />
                        </div>
                      )}
                    </div>
                  </div>

                  {isExpanded && (() => {
                    const totalLessonsInSection = section.lessons.length;
                    const needsBlocks = totalLessonsInSection > 25;
                    const totalBlocks = needsBlocks ? Math.ceil(totalLessonsInSection / SECTION_PAGE_SIZE) : 1;
                    const defaultActiveIdx = section.lessons.findIndex((l: any) => getLessonState(l.id) === 'active');
                    const defaultBlock = defaultActiveIdx >= 0 ? Math.floor(defaultActiveIdx / SECTION_PAGE_SIZE) : 0;
                    const currentBlock = Math.min(totalBlocks - 1, Math.max(0, sectionPages[section.id] ?? defaultBlock));
                    const startIdx = needsBlocks ? currentBlock * SECTION_PAGE_SIZE : 0;
                    const visibleLessons = needsBlocks
                      ? section.lessons.slice(startIdx, startIdx + SECTION_PAGE_SIZE)
                      : section.lessons;

                    return (
                      <div className="px-2.5 py-2 sm:p-2.5 relative bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-sky-50 to-sky-100/20 border-t border-sky-200">
                        {needsBlocks && (
                          <div className="flex items-center justify-between flex-wrap gap-1.5 mb-2 pb-1.5 border-b border-sky-200/80 relative z-20">
                            <span className="text-[9.5px] font-black uppercase tracking-wider text-black">
                              Bloques de módulos:
                            </span>
                            <div className="flex flex-wrap items-center gap-1">
                              {Array.from({ length: totalBlocks }).map((_, blockIdx) => {
                                const fromNum = blockIdx * SECTION_PAGE_SIZE + 1;
                                const toNum = Math.min((blockIdx + 1) * SECTION_PAGE_SIZE, totalLessonsInSection);
                                const isSelected = currentBlock === blockIdx;
                                return (
                                  <button
                                    key={blockIdx}
                                    type="button"
                                    onClick={() => setSectionPages(prev => ({ ...prev, [section.id]: blockIdx }))}
                                    className={`px-2 py-0.5 rounded-md border text-[9.5px] font-black font-mono transition-colors ${
                                      isSelected
                                        ? 'bg-blue-600 border-blue-700 text-white shadow-xs'
                                        : 'bg-white border-sky-200 text-black hover:bg-sky-50'
                                    }`}
                                  >
                                    {fromNum}-{toNum}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        <div className="relative">
                          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[2px] bg-sky-200 -translate-x-1/2 z-0" />

                          <div className="space-y-1.5 relative z-10">
                            {visibleLessons.map((lesson: any, lIdx: number) => {
                              const status = getLessonState(lesson.id);
                              const stars = getStars(lesson.id);
                              const globalIndex = lessonGlobalIndexMap.get(lesson.id) ?? (startIdx + lIdx);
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
                        </div>
                      </div>
                    );
                  })()}
                </div>
              );
            })}
          </motion.div>

          <div className="mt-3.5 mb-5">
            <div className="flex items-center justify-between gap-1.5 px-2 py-1.5 mb-1.5 rounded-xl bg-white/95 border border-[#D4AF37]/50 shadow-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#b5952f] flex items-center justify-center text-slate-950 shadow-xs shrink-0">
                  <Shield size={12.5} />
                </div>
                <div className="min-w-0">
                  <h2
                    className="font-black uppercase tracking-wide leading-tight bg-gradient-to-r from-amber-700 via-yellow-600 to-[#B45309] bg-clip-text text-transparent"
                    style={{ fontSize: '11.2px' }}
                  >
                    Simuladores Estratégicos · Inglés TOEIC®
                  </h2>
                  <p className="text-[9px] font-semibold text-black leading-snug">
                    Práctica intensiva y evaluación tipo TOEIC®.
                  </p>
                </div>
              </div>
              <span className="text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/40 shrink-0">
                3 modos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-2">
              {[
                {
                  id: 'toeic_listening',
                  href: '/simulator/toeic_listening_v1',
                  title: 'TOEIC Listening',
                  subtitle: 'Comprensión auditiva ejecutiva',
                  Icon: Headphones,
                },
                {
                  id: 'toeic_reading',
                  href: '/simulator/toeic_reading_v1',
                  title: 'TOEIC Reading',
                  subtitle: 'Análisis lector y vocabulario',
                  Icon: BookOpen,
                },
                {
                  id: 'toeic_mock',
                  href: '/simulator/toeic_mock_v1',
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
                    className={`px-2 py-1.5 rounded-xl border border-l-4 transition-all flex items-center gap-1.5 group relative overflow-hidden ${
                      isExecLocked
                        ? 'bg-gradient-to-r from-red-50/50 via-white to-white border-red-200 border-l-red-500'
                        : 'bg-gradient-to-r from-blue-50/70 via-white to-white border-blue-300 border-l-blue-600 hover:border-blue-500 shadow-xs'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                        isExecLocked
                          ? 'bg-red-100 text-red-700 border border-red-200'
                          : 'bg-blue-600 text-white shadow-xs'
                      }`}
                    >
                      <Icon size={12.5} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span
                          className={`text-[8px] font-black uppercase tracking-wider ${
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
                      <h4 className="font-black text-black uppercase tracking-tight leading-tight truncate" style={{ fontSize: '10px' }}>
                        {title}
                      </h4>
                      <p className="text-black font-medium leading-snug mt-0.5 truncate" style={{ fontSize: '8.5px' }}>
                        {subtitle}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center gap-1">
                      <span
                        className={`inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded-md border text-[8px] font-bold whitespace-nowrap ${
                          isExecLocked
                            ? 'bg-red-50/90 border-red-200 text-red-700'
                            : 'bg-sky-50 border-sky-200 text-black'
                        }`}
                      >
                        <Clock size={8} className={isExecLocked ? 'text-red-500' : 'text-blue-600'} />
                        {SIMULATOR_MINUTES[id] ?? 60}m
                      </span>
                      {isExecLocked ? (
                        <span className="w-5 h-5 rounded-md bg-red-100 text-red-700 border border-red-200 flex items-center justify-center">
                          <Lock size={10} />
                        </span>
                      ) : (
                        <span className="w-5 h-5 rounded-md bg-blue-600 text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                          <ArrowRight size={10.5} />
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