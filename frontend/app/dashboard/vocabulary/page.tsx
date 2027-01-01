'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { useUIStore } from '@/store/uiStore';
import apiClient from '@/lib/apiClient';
import { fetchDashboardDataCached, fetchVocabLeaderboardCached } from '@/lib/dashboardCache';
import { AdBanner } from '@/components/ads/AdBanner';

import {
  ArrowLeft, BookA, Play, Clock,
  Briefcase, Plane, Users, Coffee,
  Lock, CheckCircle2, Crown, Languages, Flame, Zap, Star as Sparkles,
  MessageSquare, Coins, Handshake, Lightbulb, ChevronDown, Award
} from 'lucide-react';
import { getVocabLessonMinutes } from '@/data/lessonDurations';

// Extracted Components
import { VocabLanguageModal } from './components/VocabLanguageModal';
import { VocabLeaderboardWidget, VocabTrophiesWidget } from './components/VocabStatsWidgets';
import { getVocabularyTrophies } from '@/lib/vocabTrophies';
import { PulseLoader } from '@/components/PulseLoader';

const CATEGORIES = [
  { id: 'basics', label: 'Life Essentials', icon: Coffee },
  { id: 'travel', label: 'Global Travel', icon: Plane },
  { id: 'business', label: 'Business & Career', icon: Briefcase },
  { id: 'marketing', label: 'Marketing & Growth', icon: Users },
  { id: 'networking', label: 'Social & Networking', icon: MessageSquare },
  { id: 'leadership', label: 'Executive Leadership', icon: Crown },
  { id: 'finance', label: 'Finance & Wealth', icon: Coins },
  { id: 'negotiation', label: 'Negotiation & Deals', icon: Handshake },
  { id: 'lifestyle', label: 'Lifestyle & Wellness', icon: Sparkles },
  { id: 'innovation', label: 'Science & Tech', icon: Lightbulb }
];

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const CATEGORY_NAMES: Record<string, string> = {
  basics: 'Life Essentials',
  travel: 'Global Travel',
  business: 'Business & Career',
  marketing: 'Marketing & Growth',
  networking: 'Social & Networking',
  leadership: 'Executive Leadership',
  finance: 'Finance & Wealth',
  negotiation: 'Negotiation & Deals',
  lifestyle: 'Lifestyle & Wellness',
  innovation: 'Science & Tech',
};

const CATEGORY_SUBTITLES: Record<string, string> = {
  basics: 'Core Assets',
  travel: 'Transit Assets',
  business: 'Executive Assets',
  marketing: 'Growth Assets',
  networking: 'Social Assets',
  leadership: 'Rhetoric Assets',
  finance: 'Wealth Assets',
  negotiation: 'Bargaining Assets',
  lifestyle: 'Wellness Assets',
  innovation: 'Future Assets',
};

export default function VocabularyPage() {
  const router = useRouter();
  const { mode, activeLanguage, setLanguage, userTier, energy, checkAndResetDailyLimits } = useUIStore();

  useEffect(() => {
    checkAndResetDailyLimits();
  }, [checkAndResetDailyLimits]);

  const [activeCat, setActiveCat] = useState('basics');
  const [vocabProgress, setVocabProgress] = useState<any[]>([]);
  const [userStats, setUserStats] = useState({ streak: 0, totalXP: 0 });
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showLangModal, setShowLangModal] = useState(false);

  useEffect(() => {
    const cacheKey = `onix_vocab_cache_${activeLanguage}`;
    try {
      const cachedRaw = sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached?.vocab) setVocabProgress(cached.vocab);
        if (cached?.stats) setUserStats(cached.stats);
        if (Array.isArray(cached?.vocabLeaderboard)) setLeaderboard(cached.vocabLeaderboard);
        setIsLoading(false);
      }
    } catch { }

    const fetchCoreData = async () => {
      try {
        const [cacheSettled, vocabLbSettled] = await Promise.allSettled([
          fetchDashboardDataCached(),
          fetchVocabLeaderboardCached(10),
        ]);
        const cache = cacheSettled.status === 'fulfilled' ? cacheSettled.value : null;
        const vocabLbData = vocabLbSettled.status === 'fulfilled' ? vocabLbSettled.value : null;

        const nextVocab = cache?.mapRes?.vocab || null;
        const nextStats = cache?.statsRes
          ? { streak: cache.statsRes.streak_days || cache.statsRes.streak || 0, totalXP: cache.statsRes.total_xp || 0 }
          : null;
        const nextLb = Array.isArray(vocabLbData?.leaderboard) ? vocabLbData.leaderboard : null;

        if (nextVocab) setVocabProgress(nextVocab);
        if (nextStats) setUserStats(nextStats);
        if (nextLb) setLeaderboard(nextLb);

        try {
          const prev = JSON.parse(sessionStorage.getItem(cacheKey) || '{}');
          sessionStorage.setItem(cacheKey, JSON.stringify({
            ...prev,
            ...(nextVocab ? { vocab: nextVocab } : {}),
            ...(nextStats ? { stats: nextStats } : {}),
            ...(nextLb ? { vocabLeaderboard: nextLb } : {}),
          }));
        } catch { }
      } catch {
        // Fallback silencioso si la API no está disponible momentáneamente
      } finally {
        setIsLoading(false);
      }
    };

    fetchCoreData();
  }, [router, activeLanguage]);

  const dynamicLeaderboard = useMemo(() => {
    if (leaderboard.length > 0 && leaderboard.some(item => typeof item.pairs === 'number')) {
      return leaderboard.map((item, idx) => {
        const pairs = Number(item.pairs || 0);
        return {
          rank: item.rank ?? idx + 1,
          name: item.alias || 'Usuario',
          pairs,
          completedVocab: Number(item.completed_vocab || 0),
          count: `${pairs.toLocaleString()} parejas`,
          isMe: Boolean(item.isMe),
        };
      });
    }

    const myCompleted = vocabProgress.filter(p => p.status === 'completed').length;
    const myPairs = myCompleted * 50;
    return [
      {
        rank: 1,
        name: Cookies.get('username') || 'Tú',
        pairs: myPairs,
        completedVocab: myCompleted,
        count: `${myPairs.toLocaleString()} parejas`,
        isMe: true,
      },
    ];
  }, [leaderboard, vocabProgress]);

  const vocabTrophies = useMemo(() => getVocabularyTrophies(activeLanguage, vocabProgress, userStats.streak), [activeLanguage, vocabProgress, userStats.streak]);

  const vocabProgressMap = useMemo(() => {
    const map = new Map<string, any>();
    for (const p of vocabProgress) {
      if (p.language === activeLanguage) {
        map.set(p.lesson_id, p);
      }
    }
    return map;
  }, [vocabProgress, activeLanguage]);

  const completedVocabStats = useMemo(() => {
    let count = 0;
    let scoreSum = 0;
    for (const p of vocabProgress) {
      if (p.status === 'completed') {
        count++;
        scoreSum += p.score || 0;
      }
    }
    return {
      pairs: count * 50,
      accuracy: count > 0 ? Math.round(scoreSum / count) : 0,
    };
  }, [vocabProgress]);

  const getLessonState = (lessonId: string) => {
    const lessonData = vocabProgressMap.get(lessonId);
    if (lessonData) {
      if (lessonData.status === 'completed') return 'completed';
      if (lessonData.status === 'active' || lessonData.is_unlocked) return 'active';
    }
    if (lessonId.endsWith('_mod_1')) return 'active';
    if (lessonId.endsWith('_mod_cert')) {
      const cat = lessonId.replace(/_mod_cert$/, '');
      if (vocabProgressMap.get(`${cat}_mod_6`)?.status === 'completed') return 'active';
    }
    return 'locked';
  };

  const getScore = (lessonId: string) => vocabProgressMap.get(lessonId)?.score ?? 0;

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-orange-50/70 relative">
        <PulseLoader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pb-32 font-sans text-black selection:bg-orange-100 selection:text-black relative overflow-hidden">
      {/* --- HEADER --- */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 pt-[14px] pb-3 sm:py-0 sm:h-16 flex items-center shadow-xs">
        <div className="max-w-[1860px] mx-auto w-full px-2.5 sm:px-6 flex items-center justify-between gap-1.5 sm:gap-2">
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
            <h1 className="text-[13px] sm:text-base font-black uppercase tracking-tight text-black whitespace-nowrap">OnixLingo <span className="text-amber-700">Vocab</span></h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="relative">
              <button
                type="button"
                aria-expanded={showLangModal}
                aria-haspopup="dialog"
                onClick={() => setShowLangModal((prev) => !prev)}
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl border border-slate-200 text-black hover:border-[#D4AF37] transition-all font-black text-[11px] uppercase tracking-wider bg-white shadow-sm shrink-0 whitespace-nowrap"
              >
                <Languages size={13} className="text-[#B45309]" />
                <span>{activeLanguage === 'en' ? 'Inglés' : activeLanguage === 'fr' ? 'Francés' : 'Chino'}</span>
                <ChevronDown size={12} className={`text-black transition-transform duration-150 ${showLangModal ? 'rotate-180' : ''}`} />
              </button>

              {showLangModal && (
                <VocabLanguageModal
                  activeLanguage={activeLanguage}
                  setLanguage={setLanguage}
                  onClose={() => setShowLangModal(false)}
                />
              )}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 border-r border-slate-100 pr-4">
                <Flame size={14} className="text-rose-500" />
                <span className="text-[15px] font-black">{userStats.streak}</span>
              </div>
              <div className="flex items-center gap-2 border-r border-slate-100 pr-4">
                <Zap size={14} className="text-black" />
                <span className="text-[15px] font-black">{userStats.totalXP.toLocaleString()} XP</span>
              </div>
              {/* ⚡ ENERGÍA (Batería Premium) */}
              <div className="flex items-center gap-2">
                {userTier === 'free' ? (
                  <div className="flex items-center gap-1">
                    <div className="flex items-center">
                      <div className="relative w-14 h-5 bg-slate-900 rounded-[4px] border border-slate-700 p-0.5 flex items-center shadow-[inset_0_1.5px_4px_rgba(0,0,0,0.8)] overflow-hidden">
                        <div
                          className={`h-full rounded-[2px] transition-all duration-500 ${energy > 50
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                            : energy > 20
                              ? 'bg-gradient-to-r from-amber-500 to-yellow-400 shadow-[0_0_10px_rgba(245,158,11,0.5)]'
                              : 'bg-gradient-to-r from-rose-600 to-rose-400 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.6)]'
                            }`}
                          style={{ width: `${energy}%` }}
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-black text-white font-mono leading-none tracking-wider drop-shadow-[0_1.5px_2px_rgba(0,0,0,1)]">
                          {energy}%
                        </span>
                      </div>
                      <div className="w-[3px] h-2.5 bg-slate-700 rounded-r-[2px] -ml-[1px] shadow-[0_4px_15px_rgba(234,88,12,0.05)] shrink-0" />
                    </div>
                  </div>
                ) : (
                  <span className="text-xs font-black uppercase tracking-wider text-[#D4AF37]">Energía Ilimitada</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WRAPPER PRINCIPAL CON ANUNCIOS */}
      <div className="relative z-10 max-w-full mx-auto flex flex-col xl:flex-row gap-5 pt-4 px-3.5 sm:px-4">

        {/* ESPACIO PUBLICITARIO IZQUIERDO */}
        <div className="hidden xl:block w-[160px] shrink-0">
          <div className="sticky top-20 flex justify-center w-full">
            <AdBanner slot="9876543210" style={{ display: 'inline-block', width: '160px', height: '600px' }} />
          </div>
        </div>

        {/* CONTENEDOR CENTRAL */}
        <div className="flex-1 min-w-0 max-w-[1860px] mx-auto w-full flex flex-col">

          <div className="flex items-center justify-between px-1 mb-1">
            <span className="text-[10.5px] font-black uppercase tracking-widest text-black">
              1. Evaluación y Retención
            </span>
          </div>

          <div className="mb-2 bg-white border border-[#D4AF37]/45 px-2.5 py-2 rounded-xl shadow-[0_4px_14px_rgba(212,175,55,0.07)] text-black relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-1.5 relative z-10">
              <div className="flex items-center justify-between gap-1.5">
                <div>
                  <h2 className="font-black uppercase tracking-wider text-black leading-none" style={{ fontSize: '11px' }}>
                    Estadísticas de Retención
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-slate-200 bg-slate-50/90 border border-slate-200 rounded-lg w-full lg:w-auto shrink-0">
                <div className="py-1 px-2 text-center">
                  <p className="text-[8px] text-black font-black uppercase tracking-wider leading-tight">Parejas</p>
                  <p className="text-[10px] font-black text-black tracking-tight leading-tight font-mono mt-0.5">
                    {completedVocabStats.pairs}
                  </p>
                </div>

                <div className="py-1 px-2 text-center">
                  <p className="text-[8px] text-black font-black uppercase tracking-wider leading-tight">Racha</p>
                  <p className="text-[10px] font-black text-black font-mono leading-tight mt-0.5">
                    {userStats.streak} {userStats.streak === 1 ? 'día' : 'días'}
                  </p>
                </div>

                <div className="py-1 px-2 text-center">
                  <p className="text-[8px] text-black font-black uppercase tracking-wider leading-tight">Acierto</p>
                  <p className="text-[10px] font-black text-[#B45309] font-mono leading-tight mt-0.5">
                    {completedVocabStats.accuracy}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* --- GRID DE EXCELENCIA: RANKING Y TROFEOS --- */}
          <div className="flex items-center justify-between px-1 mb-1">
            <span className="text-[10.5px] font-black uppercase tracking-widest text-black">
              2. Seguimiento y Logros
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 mb-3">
            <VocabLeaderboardWidget leaderboard={dynamicLeaderboard} />
            <VocabTrophiesWidget trophies={vocabTrophies} />
          </div>

          {/* --- SINCRONIZACIÓN --- */}
          {(activeLanguage !== 'en' && activeLanguage !== 'fr' && activeLanguage !== 'zh') ? (
            <div className="bg-white border border-slate-200 p-12 text-center flex flex-col items-center justify-center shadow-[0_4px_15px_rgba(234,88,12,0.05)]">
              <div className="w-16 h-16 bg-orange-100 text-black flex items-center justify-center mb-6 border border-slate-200">
                <Languages size={32} />
              </div>
              <h3 className="text-xl font-black text-black mb-2 uppercase tracking-tight font-serif italic">Glosario en Sincronización</h3>
              <p className="text-black max-w-md mx-auto mb-8 text-sm font-bold uppercase tracking-widest leading-relaxed">
                El diccionario interactivo para <strong>{activeLanguage === 'fr' ? 'Francés' : 'Chino'}</strong> está siendo indexado.
              </p>
              <button onClick={() => setLanguage('en')} className="bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 font-black px-6 py-2.5 rounded-xl transition-all text-xs uppercase tracking-widest shadow-xs">
                Regresar a Inglés
              </button>
            </div>
          ) : (
            <>
              {/* --- SELECTOR DE CATEGORÍAS (GRID ORGANIZADO) --- */}
              <div className="flex items-center justify-between px-1 mb-1">
                <span className="text-[10.5px] font-black uppercase tracking-widest text-black">
                  3. Categorías de Vocabulario
                </span>
              </div>
              <div className="mb-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCat === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCat(cat.id)}
                      style={{ color: '#000000' }}
                      className={`
                      px-2 py-1.5 flex items-center gap-1 text-[9px] font-black uppercase tracking-[0.06em] transition-all border rounded-lg text-left leading-tight
                      ${isActive
                          ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-black shadow-sm'
                          : 'border-slate-300 bg-white text-black hover:border-black'}
                    `}
                    >
                      <cat.icon size={11.5} className="text-black shrink-0" style={{ color: '#000000' }} />
                      <span className="truncate" style={{ color: '#000000' }}>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* --- HEADER DINÁMICO --- */}
              <div className="flex items-center justify-between px-1 mb-1">
                <span className="text-[10.5px] font-black uppercase tracking-widest text-black">
                  4. Ejercicios y Prácticas
                </span>
              </div>
              <div className="mb-2 bg-white border border-[#D4AF37]/45 rounded-xl px-2.5 py-2 shadow-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#b5952f] flex items-center justify-center text-slate-950 shadow-xs shrink-0">
                    <BookA size={14} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-black text-black tracking-wide uppercase leading-tight truncate" style={{ fontSize: '12px' }}>
                      {CATEGORIES.find(c => c.id === activeCat)?.label}
                    </h2>
                    <p className="text-black text-[10px] font-semibold leading-snug truncate">
                      Léxico corporativo de alto rendimiento para dominio ejecutivo.
                    </p>
                  </div>
                </div>
                <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#B45309] border border-[#D4AF37]/40 shrink-0">
                  7 módulos
                </span>
              </div>

              {/* --- GRID DE LECCIONES (6 NIVELES CEFR × 50 PAREJAS + EXAMEN FINAL DE CERTIFICACIÓN 20m) --- */}
              <div
                key={activeCat}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5"
              >
                {[...LEVELS.map((level, levelIndex) => ({
                  lessonId: `${activeCat}_mod_${levelIndex + 1}`,
                  moduleNum: levelIndex + 1,
                  badgeMain: level,
                  badgeSub: '50p',
                  displayTitle: `${CATEGORY_NAMES[activeCat] || activeCat.toUpperCase()} • ${level}`,
                  subTitle: `50 parejas · ${CATEGORY_SUBTITLES[activeCat] || 'Technical Assets'}`,
                  isPremiumModule: levelIndex + 1 > 2,
                  isCertExam: false,
                  estimatedMinutes: getVocabLessonMinutes(`${activeCat}_mod_${levelIndex + 1}`, activeLanguage, level),
                })), {
                  lessonId: `${activeCat}_mod_cert`,
                  moduleNum: 7,
                  badgeMain: 'CERT',
                  badgeSub: '20m',
                  displayTitle: `Certificación • ${CATEGORY_NAMES[activeCat] || activeCat.toUpperCase()}`,
                  subTitle: 'Examen final (A1–C2) · 50 parejas',
                  isPremiumModule: true,
                  isCertExam: true,
                  estimatedMinutes: 20,
                }].map((item) => {
                  const { lessonId, badgeMain, badgeSub, displayTitle, subTitle, isPremiumModule, isCertExam, estimatedMinutes } = item;
                  const status = getLessonState(lessonId);
                  const score = getScore(lessonId);

                  const isTierLocked = isPremiumModule && userTier === 'free';
                  const isProgressionLocked = status === 'locked';
                  const isLocked = isProgressionLocked || isTierLocked;

                  const CardContent = (
                    <div className={`
                      h-full border border-l-4 px-2 py-1.5 flex items-center gap-2 transition-all duration-200 rounded-xl relative overflow-hidden group
                      ${!isLocked
                        ? isCertExam
                          ? 'bg-gradient-to-r from-amber-50/85 via-white to-white border-amber-400 border-l-[#D4AF37] hover:border-amber-500 shadow-xs'
                          : 'bg-gradient-to-r from-blue-50/75 via-white to-white border-blue-300 border-l-blue-600 hover:border-blue-500 shadow-xs'
                        : 'bg-gradient-to-r from-red-50/55 via-white to-white border-red-200 border-l-red-500 cursor-not-allowed'}
                    `}>
                      <div className={`
                        w-7 h-7 rounded-lg flex flex-col items-center justify-center font-black text-[9.5px] border transition-colors shrink-0 leading-none
                        ${!isLocked
                          ? isCertExam
                            ? 'bg-amber-400 border-amber-500 text-black'
                            : 'bg-blue-600 border-blue-700 text-white'
                          : 'bg-red-100 border-red-200 text-red-800'}
                      `}>
                        {isCertExam ? <Award size={12} /> : badgeMain}
                        <span className={`text-[6.5px] font-black mt-0.5 ${!isLocked ? (isCertExam ? 'text-black' : 'text-blue-100') : 'text-red-700'}`}>{badgeSub}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 mb-0.5">
                          <span className={`text-[8px] font-black uppercase tracking-wider ${!isLocked ? (isCertExam ? 'text-[#B45309]' : 'text-blue-700') : 'text-red-700'}`}>
                            {isCertExam ? 'Examen · ' : ''}{isLocked ? 'Bloqueado' : status === 'completed' ? `Completado · ${score}%` : `Disponible · ${score}%`}
                          </span>
                          {isPremiumModule && <span className="px-1 py-[1px] bg-[#D4AF37]/20 text-[#B45309] rounded text-[7px] font-black">PRO</span>}
                        </div>
                        <h3 className="font-black uppercase tracking-tight text-black leading-tight truncate" style={{ fontSize: '10px' }}>
                          {displayTitle}
                        </h3>
                        <p className="text-[8.5px] font-medium text-black leading-snug truncate">
                          {subTitle}
                        </p>
                      </div>

                      <div className="shrink-0 flex items-center gap-1">
                        <span className={`inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded-md border text-[8px] font-bold whitespace-nowrap ${isLocked ? 'bg-red-50/90 border-red-200 text-red-700' : 'bg-sky-50 border-sky-200 text-black'
                          }`}>
                          <Clock size={8} className={isLocked ? 'text-red-500' : 'text-blue-600'} />
                          {estimatedMinutes}m
                        </span>
                        <div className={`
                          w-6 h-6 rounded-lg flex items-center justify-center transition-all border shrink-0
                          ${isLocked ? 'bg-red-100 text-red-700 border-red-200' : isCertExam ? 'bg-amber-400 text-black border-amber-500 group-hover:translate-x-0.5' : 'bg-blue-600 text-white border-blue-700 group-hover:translate-x-0.5'}
                        `}>
                          {isLocked ? <Lock size={10.5} /> : (status === 'completed' ? <CheckCircle2 size={11.5} /> : <Play size={10.5} fill="currentColor" />)}
                        </div>
                      </div>
                    </div>
                  );

                  return (
                    <div key={lessonId} className="h-full">
                      {isLocked ? CardContent : (
                        <Link href={`/lesson/vocabulary/${lessonId}?type=vocab&lang=${activeLanguage}`} prefetch={false} className="h-full block">
                          {CardContent}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div> {/* CIERRE CONTENEDOR CENTRAL */}

        {/* AdSense Derecho */}
        <div className="hidden xl:block w-[160px] shrink-0">
          <div className="sticky top-24 flex justify-center w-full">
            <AdBanner slot="2348572911" style={{ display: 'inline-block', width: '160px', height: '600px' }} />
          </div>
        </div>

      </div>
    </div>
  );
}