'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import dynamic from 'next/dynamic';
import Cookies from 'js-cookie';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/useAuthStore';

import {
  Briefcase, Trophy, BarChart3, Crown, Mic, Activity,
  Gem, Video, MessageSquare, BookOpen, Star as Sparkles, ArrowLeft
} from 'lucide-react';

const UpgradeModal = dynamic(() => import('@/components/pro/UpgradeModal').then(m => m.UpgradeModal), { ssr: false });
const ReadingStudio = dynamic(() => import('@/components/pro/ReadingStudio').then(m => m.ReadingStudio), { ssr: false });
const B2BNegotiations = dynamic(() => import('@/components/pro/B2BNegotiations').then(m => m.B2BNegotiations), { ssr: false });
const ExecutiveCommandCenter = dynamic(() => import('@/components/pro/ExecutiveCommandCenter').then(m => m.ExecutiveCommandCenter), { ssr: false });
const SpeechCalibrateModal = dynamic(() => import('@/components/pro/SpeechCalibrateModal').then(m => m.SpeechCalibrateModal), { ssr: false });
const RaffleModal = dynamic(() => import('@/components/pro/RaffleModal').then(m => m.RaffleModal), { ssr: false });
import apiClient from '@/lib/apiClient';
import { PRO_CURRICULUM, PRO_CURRICULUM_FR } from '@/data/curriculum_pro_fr';
import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';
import PracticeReminderWidget from '@/components/dashboard/PracticeReminderWidget';
import { AdBanner } from '@/components/ads/AdBanner';

import { ProHeaderStats } from './components/ProHeaderStats';
import { ProStatsWidgets } from './components/ProStatsWidgets';
import { ProLevelAccordion } from './components/ProLevelAccordion';

const calculateLevel = (xp: number): number => {
  if (xp < 100) return 1;
  if (xp < 500) return 2;
  if (xp < 1000) return 3;
  return 4 + Math.floor((xp - 1000) / 2000);
};

const getLevelProgress = (xp: number): number => {
  if (xp < 100) return Math.min(100, Math.round((xp / 100) * 100));
  if (xp < 500) return Math.min(100, Math.round(((xp - 100) / 400) * 100));
  if (xp < 1000) return Math.min(100, Math.round(((xp - 500) / 500) * 100));
  const excess = xp - 1000;
  return Math.min(100, Math.round(((excess % 2000) / 2000) * 100));
};

interface KPIStats {
  totalXP: number;
  currentLevel: number;
  accuracy: number;
  fluencyScore: number;
  totalTickets: number;
  streakDays: number;
  completedModules: number;
}

interface LessonStatus {
  lesson_id: string;
  status: 'locked' | 'active' | 'completed';
  is_unlocked: boolean;
  score?: number;
  language?: string;
}

const LEVEL_CONFIG: Record<string, { gradient: string; badge: string; badgeText: string; glow: string; border: string; iconBg: string; iconColor: string }> = {
  B1: {
    gradient: 'from-sky-600 to-blue-700',
    badge: 'bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-sky-50 to-sky-100 text-blue-900 border-sky-200',
    badgeText: 'Foundation',
    glow: 'shadow-sky-500/5',
    border: 'border-sky-200',
    iconBg: 'bg-sky-100',
    iconColor: 'text-blue-900',
  },
  B2: {
    gradient: 'from-blue-600 to-indigo-700',
    badge: 'bg-blue-50 text-blue-900 border-blue-200',
    badgeText: 'Management',
    glow: 'shadow-blue-500/5',
    border: 'border-blue-200',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#D4AF37]',
  },
  C1: {
    gradient: 'from-indigo-600 to-violet-700',
    badge: 'bg-indigo-50 text-blue-900 border-indigo-200',
    badgeText: 'Advanced',
    glow: 'shadow-indigo-500/5',
    border: 'border-indigo-200',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-[#D4AF37]',
  },
  C2: {
    gradient: 'from-violet-600 to-purple-700',
    badge: 'bg-violet-50 text-violet-700 border-violet-200',
    badgeText: 'Executive',
    glow: 'shadow-violet-500/5',
    border: 'border-violet-200',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  Exec: {
    gradient: 'from-amber-500 to-orange-600',
    badge: 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/30',
    badgeText: 'Corporativo',
    glow: 'shadow-amber-500/5',
    border: 'border-[#D4AF37]/30',
    iconBg: 'bg-amber-100',
    iconColor: 'text-[#D4AF37]',
  },
  Mastery: {
    gradient: 'from-rose-500 to-pink-700',
    badge: 'bg-[#D4AF37]/10 text-rose-700 border-[#D4AF37]/30',
    badgeText: 'Mastery',
    glow: 'shadow-rose-500/5',
    border: 'border-[#D4AF37]/30',
    iconBg: 'bg-rose-100',
    iconColor: 'text-[#D4AF37]',
  },
};

export default function ExecutiveDashboard() {
  const router = useRouter();
  const { setMode, activeLanguage } = useUIStore();
  const { user } = useAuthStore();

  const [proProgress, setProProgress] = useState<LessonStatus[]>([]);
  const [kpis, setKpis] = useState<KPIStats>({ 
    totalXP: 0, 
    currentLevel: 1, 
    accuracy: 0, 
    fluencyScore: 0,
    totalTickets: 0,
    streakDays: 0,
    completedModules: 0
  });
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUserPremium, setIsUserPremium] = useState(() => {
    const t = (user?.tier || '').toLowerCase();
    return t === 'executive' || t === 'titanium' || Boolean(user?.is_pro);
  });
  const [isPremiumChecked, setIsPremiumChecked] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [clientUsername, setClientUsername] = useState('Tú');
  
  const [showReadingStudio, setShowReadingStudio] = useState(false);
  const [showB2BNegotiations, setShowB2BNegotiations] = useState(false);
  const [showCommandCenter, setShowCommandCenter] = useState(false);
  const [showSpeechCalibrate, setShowSpeechCalibrate] = useState(false);
  const [showRaffleModal, setShowRaffleModal] = useState(false);

  const currentCurriculum = useMemo(() => {
    if (activeLanguage === 'fr') return PRO_CURRICULUM_FR;
    return PRO_CURRICULUM;
  }, [activeLanguage]);

  useEffect(() => {
    setClientUsername(Cookies.get('username') || 'Tú');
    try {
      const cachedRaw = sessionStorage.getItem('onix_pro_cache');
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (typeof cached?.isUserPremium === 'boolean') {
          setIsUserPremium(cached.isUserPremium);
          setIsPremiumChecked(true);
        }
        if (cached?.proProgress) setProProgress(cached.proProgress);
        if (cached?.kpis) setKpis(cached.kpis);
        if (cached?.leaderboard) setLeaderboard(cached.leaderboard);
      }
    } catch {}

    const fetchCoreData = async () => {
      try {
        const results = await Promise.allSettled([
          apiClient.get('/users/me'),
          apiClient.get('/progress/map'),
          apiClient.get('/progress/stats')
        ]);

        const rejected = results.filter((r): r is PromiseRejectedResult => r.status === 'rejected');
        if (rejected.length > 0) {
          const firstRealError = rejected.find(r => {
            const err = r.reason;
            const isAbort = err?.code === 'ERR_CANCELED' || err?.message === 'canceled' || err?.message?.includes('aborted') || err?.name === 'AbortError';
            const is401 = err?.response?.status === 401;
            return !isAbort && !is401;
          });
          if (firstRealError) {
            throw firstRealError.reason;
          }
          return;
        }

        const [userRes, mapRes, statsRes] = results.map(
          r => (r as PromiseFulfilledResult<any>).value
        );

        const tier = (userRes.data.membership?.tier || userRes.data.tier || 'free').toLowerCase();
        const isExecutive = tier === 'executive' || tier === 'titanium';
        setIsUserPremium(isExecutive);
        setIsPremiumChecked(true);
        const nextProProgress = mapRes.data.pro || [];
        setProProgress(nextProProgress);

        const statsData = statsRes.data;
        const totalXP = statsData.total_xp || 0;
        const currentLevel = statsData.level || calculateLevel(totalXP);
        const nextKpis = {
          totalXP,
          currentLevel,
          accuracy: statsData.accuracy || 0,
          fluencyScore: statsData.fluency_score || 0,
          totalTickets: statsData.total_tickets || 0,
          streakDays: statsData.streak_days || 0,
          completedModules: statsData.completed_modules || 0
        };
        setKpis(nextKpis);

        try {
          const prev = JSON.parse(sessionStorage.getItem('onix_pro_cache') || '{}');
          sessionStorage.setItem('onix_pro_cache', JSON.stringify({
            ...prev,
            isUserPremium: isExecutive,
            proProgress: nextProProgress,
            kpis: nextKpis,
          }));
        } catch {}
      } catch (error) {
        console.error('Error fetching executive data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchLeaderboard = async () => {
      try {
        const res = await apiClient.get('/progress/leaderboard');
        const nextLb = res.data.leaderboard || [];
        setLeaderboard(nextLb);
        try {
          const prev = JSON.parse(sessionStorage.getItem('onix_pro_cache') || '{}');
          sessionStorage.setItem('onix_pro_cache', JSON.stringify({ ...prev, leaderboard: nextLb }));
        } catch {}
      } catch (e) {
        console.warn("No se pudo cargar el leaderboard");
      }
    };

    fetchCoreData();
    fetchLeaderboard();
  }, [activeLanguage]);

  const getProLeaderboard = () => {
    const list = [...leaderboard];
    
    if (!list.some(item => item.isMe)) {
      list.push({
        rank: '-',
        alias: clientUsername,
        xp: kpis.totalXP,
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
  };

  const toggleSection = (id: string) => {
    setExpandedSection(prev => (prev === id ? null : id));
  };

  if (isLoading) {
    return null;
  }

  return (
    <div className="min-h-screen text-black font-sans selection:bg-teal-400/30 selection:text-teal-900 pb-24 bg-white relative">
      <AnimatedMeshBackground className="absolute inset-0 z-[0]" />
      {/* Ambient glow layer */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[0]">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-teal-200/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-200/10 rounded-full blur-[100px]" />
      </div>

      {isPremiumChecked && !isUserPremium && <UpgradeModal />}

      {/* ─── NAVBAR COMPACTO ─── */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 px-4 sm:px-6 pt-[14px] pb-3 sm:py-0 sm:h-16 flex items-center justify-between bg-white/95 backdrop-blur-md shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            aria-label="Regresar a la página anterior"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Atrás</span>
          </button>
          <Link
            href="/dashboard"
            prefetch={false}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            aria-label="Regresar a la página principal"
          >
            <span>Inicio</span>
          </Link>
          <BrandLogo className="w-10 h-10 sm:w-11 sm:h-11" />
          <span className="font-black text-black text-base tracking-tight truncate">
            OnixLingo <span className="text-amber-700">Exec</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-amber-400 bg-amber-50 text-[11px] font-black text-amber-800 uppercase tracking-wider">
            <Gem size={11} />
            Titanium
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-4 text-xs font-black text-black uppercase tracking-wider mr-2">
            <span className="flex items-center gap-1 text-amber-700">
              <Crown size={12} /> LVL {kpis.currentLevel}
            </span>
            <span className="flex items-center gap-1 text-black">
              <Trophy size={12} className="text-[#D4AF37]" /> {kpis.totalXP} XP
            </span>
            <span className="flex items-center gap-1 text-black">
              <Activity size={12} className="text-blue-600" /> {kpis.accuracy}% ACC
            </span>
          </div>
          <Link
            href="/dashboard/leaderboard?tab=ranking&from=pro"
            prefetch={false}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-black text-black transition-colors uppercase tracking-wider flex items-center gap-1.5"
          >
            <Trophy size={14} className="text-[#D4AF37]" /> Ranking
          </Link>
        </div>
      </nav>

      <main className="max-w-full mx-auto flex flex-col xl:flex-row gap-4 px-3.5 py-4 relative z-10">

        {/* ESPACIO PUBLICITARIO IZQUIERDO */}
        <div className="hidden xl:block w-[160px] shrink-0">
          <div className="sticky top-20 flex justify-center w-full">
            <AdBanner slot="1234567890" style={{ display: 'inline-block', width: '160px', height: '600px' }} />
          </div>
        </div>

        {/* CONTENEDOR CENTRAL WIDER */}
        <div className="flex-1 min-w-0 max-w-[1860px] mx-auto w-full flex flex-col gap-3.5">

          {/* ─── HERO COMPACTO ─── */}
          <header className="rounded-2xl border border-[#D4AF37]/30 bg-white/95 p-4 shadow-xs text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-amber-400 bg-amber-50 text-[10px] font-black text-amber-800 uppercase tracking-widest mb-2">
              <Gem size={10} className="text-amber-700" /> Titanium Executive Platform
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-tight text-black mb-1">
              Executive{' '}
              <span className="text-amber-700">
                Command Center
              </span>
            </h1>
            <p className="text-black text-[13.5px] sm:text-[15px] font-medium leading-snug">
              {activeLanguage === 'fr'
                ? '3 000 leçons professionnelles de haut niveau pour maîtriser la communication en entreprise.'
                : '3,000 lecciones profesionales de élite para dominar la comunicación corporativa real.'}
            </p>
          </header>

          {/* ─── 1. EVALUACIÓN Y MÉTRICAS ─── */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[12.5px] font-black uppercase tracking-widest text-black">
                1. Evaluación y Progreso
              </span>
              <span className="text-[11px] font-bold text-black uppercase tracking-wider">
                Métricas
              </span>
            </div>
            <ProHeaderStats 
              kpis={kpis} 
              getLevelProgress={getLevelProgress} 
              setShowCommandCenter={setShowCommandCenter}
              setShowSpeechCalibrate={setShowSpeechCalibrate}
              setShowRaffleModal={setShowRaffleModal}
            />
          </section>

          {/* ─── 2. HERRAMIENTAS Y SIMULADORES ─── */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[12.5px] font-black uppercase tracking-widest text-black">
                2. Herramientas y Simuladores
              </span>
              <span className="text-[11px] font-bold text-black uppercase tracking-wider">
                Práctica en vivo
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <Link
                href="/dashboard/pro/meeting-room"
                prefetch={false}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3 hover:border-[#D4AF37]/50 transition-all shadow-xs"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 shrink-0">
                  <Video size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-black text-black uppercase tracking-tight leading-tight truncate">Corporativo Simulator</h3>
                    <span className="px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-[9px] font-black text-blue-700 uppercase shrink-0">Simulador</span>
                  </div>
                  <p className="text-[11px] text-black font-medium leading-snug mt-0.5 truncate">Junta directiva en tiempo real</p>
                </div>
                <span className="text-[11px] font-black text-blue-700 uppercase tracking-wider shrink-0">Entrar &rarr;</span>
              </Link>

              <div
                onClick={() => setShowReadingStudio(true)}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3 hover:border-[#D4AF37]/50 transition-all cursor-pointer shadow-xs"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#b5952f] shrink-0">
                  <Mic size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-black text-black uppercase tracking-tight leading-tight truncate">Speech Analytics</h3>
                    <span className="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-300 text-[9px] font-black text-amber-800 uppercase shrink-0">Evaluación</span>
                  </div>
                  <p className="text-[11px] text-black font-medium leading-snug mt-0.5 truncate">Análisis fonético y fluidez</p>
                </div>
                <span className="text-[11px] font-black text-amber-700 uppercase tracking-wider shrink-0">Abrir &rarr;</span>
              </div>

              <div
                onClick={() => setShowB2BNegotiations(true)}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3 hover:border-[#D4AF37]/50 transition-all cursor-pointer shadow-xs"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                  <Briefcase size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-black text-black uppercase tracking-tight leading-tight truncate">B2B Negotiations</h3>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[9px] font-black text-emerald-700 uppercase shrink-0">Herramienta</span>
                  </div>
                  <p className="text-[11px] text-black font-medium leading-snug mt-0.5 truncate">Ventas y alianzas globales</p>
                </div>
                <span className="text-[11px] font-black text-emerald-700 uppercase tracking-wider shrink-0">Iniciar &rarr;</span>
              </div>
            </div>
          </section>

          {/* ─── 3. SEGUIMIENTO Y LOGROS ─── */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[12.5px] font-black uppercase tracking-widest text-black">
                3. Seguimiento y Logros
              </span>
              <span className="text-[11px] font-bold text-black uppercase tracking-wider">
                Actividad
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <PracticeReminderWidget themeColor="teal" />
              <ProStatsWidgets leaderboard={getProLeaderboard()} kpis={kpis} />
            </div>
          </section>

          {/* ─── 4. EJERCICIOS Y LECCIONES ─── */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[13px] font-black uppercase tracking-widest text-black">
                4. Ejercicios por Nivel
              </span>
              <span className="text-[12px] font-bold text-black uppercase tracking-wider">
                Lecciones
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/30 bg-white/95 px-4 py-3.5 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700">
                  <BookOpen size={17} />
                </div>
                <div>
                  <h2 className="text-sm font-black text-amber-700 uppercase tracking-widest leading-none">
                    Ruta Ejecutiva
                  </h2>
                  <p className="text-[13px] font-semibold text-black mt-1 leading-snug">
                    Selecciona un bloque para iniciar ejercicios
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full border border-amber-300 bg-amber-50 text-[11px] font-black text-amber-800 uppercase tracking-wider shrink-0">
                {currentCurriculum.reduce((acc, s) => acc + s.lessons.length, 0)} Módulos
              </span>
            </div>
          </section>

          {/* ─── ACCORDION LIST ─── */}
          <ProLevelAccordion 
            currentCurriculum={currentCurriculum}
            levelConfig={LEVEL_CONFIG}
            proProgress={proProgress}
            activeLanguage={activeLanguage}
            expandedSection={expandedSection}
            toggleSection={toggleSection}
          />

        </div> {/* END CONTENEDOR CENTRAL */}

        {/* ESPACIO PUBLICITARIO DERECHO */}
        <div className="hidden xl:block w-[160px] shrink-0">
          <div className="sticky top-20 flex justify-center w-full">
             <AdBanner slot="0987654321" style={{ display: 'inline-block', width: '160px', height: '600px' }} />
          </div>
        </div>

      </main>

      {showReadingStudio && <ReadingStudio onClose={() => setShowReadingStudio(false)} />}
      {showB2BNegotiations && <B2BNegotiations onClose={() => setShowB2BNegotiations(false)} />}
      {showCommandCenter && (
        <ExecutiveCommandCenter
          onClose={() => setShowCommandCenter(false)}
          kpis={kpis}
          completedLessons={kpis.completedModules}
        />
      )}
      {showSpeechCalibrate && (
        <SpeechCalibrateModal
          onClose={() => setShowSpeechCalibrate(false)}
          initialAccuracy={kpis.accuracy}
          initialFluency={kpis.fluencyScore}
        />
      )}
      {showRaffleModal && (
        <RaffleModal 
          onClose={() => setShowRaffleModal(false)} 
          totalTickets={kpis.totalTickets} 
        />
      )}
    </div>
  );
}