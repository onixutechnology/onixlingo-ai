'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  X, Zap, Flame, Calendar, TrendingUp, Crown, ShieldCheck,
  BatteryCharging, Sparkles, Check, ArrowUpRight, Clock, BookOpen, BrainCircuit
} from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/useAuthStore';
import type { StatsSectionTab } from '@/app/dashboard/components/HeaderStats';

interface StatsModalProps {
  onClose: () => void;
  userStats: any;
  initialTab?: StatsSectionTab;
}

export function StatsModal({ onClose, userStats, initialTab = 'level' }: StatsModalProps) {
  const router = useRouter();
  const { energy, userTier, vocabLessonsToday, chessPuzzlesToday, lastEnergyUpdateTimestamp, regenerateEnergy } = useUIStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<StatsSectionTab>(initialTab);
  const [secondsToNextEnergy, setSecondsToNextEnergy] = useState<number>(60);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    regenerateEnergy();
    const updateCountdown = () => {
      const nowMs = Date.now();
      const elapsedSinceLast = Math.max(0, nowMs - (lastEnergyUpdateTimestamp || nowMs));
      const rem = Math.max(1, 60 - Math.floor((elapsedSinceLast % 60000) / 1000));
      setSecondsToNextEnergy(rem);
    };
    updateCountdown();
    const tick = setInterval(() => {
      regenerateEnergy();
      updateCountdown();
    }, 1000);
    return () => clearInterval(tick);
  }, [lastEnergyUpdateTimestamp, regenerateEnergy]);

  const effectiveTier = user?.tier
    ? (user.tier === 'free' && user.is_pro ? 'pro' : user.tier)
    : userTier;

  const normalizedTier = effectiveTier === 'titanium' ? 'executive' : effectiveTier;
  const xpHistory = userStats?.xp_history || [];
  const totalXp = userStats?.xp || 0;
  const streakDays = userStats?.streak || 0;

  const levelDetails = userStats?.level_details || (() => {
    const level = totalXp < 100 ? 1 : totalXp < 500 ? 2 : totalXp < 1000 ? 3 : 4 + Math.floor((totalXp - 1000) / 2000);
    const nextThreshold = level === 1 ? 100 : level === 2 ? 500 : level === 3 ? 1000 : 1000 + (level - 3) * 2000;
    const prevThreshold = level === 1 ? 0 : level === 2 ? 100 : level === 3 ? 500 : 1000 + (level - 4) * 2000;
    const span = Math.max(1, nextThreshold - prevThreshold);
    const pct = Math.min(100, Math.max(0, Math.round(((totalXp - prevThreshold) / span) * 100)));
    return {
      level,
      next_level: level + 1,
      xp_to_next: Math.max(0, nextThreshold - totalXp),
      progress_percent: pct,
    };
  })();

  const now = new Date();
  const currentMonth = now.toLocaleString('es-ES', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
  const startDay = firstDay === 0 ? 6 : firstDay - 1;
  const lastActivityDate = userStats?.last_activity_at ? new Date(userStats.last_activity_at) : new Date();

  const formatDate = (isoString: string) => {
    if (!isoString) return 'Desconocido';
    return new Date(isoString).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const tabs: Array<{ id: StatsSectionTab; label: string; icon: React.ReactNode }> = [
    { id: 'level', label: 'Nivel', icon: <Crown size={11.5} /> },
    { id: 'xp', label: 'XP', icon: <Zap size={11.5} /> },
    { id: 'streak', label: 'Racha', icon: <Flame size={11.5} /> },
    { id: 'energy', label: 'Energía', icon: <BatteryCharging size={11.5} /> },
    { id: 'plan', label: 'Plan', icon: <Sparkles size={11.5} /> },
  ];

  const getEnergyBarClass = (pct: number) => {
    if (pct > 50) return 'bg-gradient-to-r from-emerald-500 to-teal-500';
    if (pct > 20) return 'bg-gradient-to-r from-amber-500 to-yellow-400';
    return 'bg-gradient-to-r from-rose-600 to-rose-400';
  };

  const navigateToPlans = (plan?: 'pro' | 'executive') => {
    onClose();
    router.push(plan ? `/planes?highlight=${plan}` : '/planes');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-[100] p-3.5 sm:p-6 font-sans"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 max-w-[490px] w-[88%] max-h-[68dvh] overflow-y-auto shadow-2xl relative"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-blue-600 rounded-t-2xl" />

        {/* Header */}
        <div className="flex items-start justify-between gap-2.5 mb-3 pt-0.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-[13px] sm:text-[15.5px] font-black uppercase tracking-tight text-black leading-none">
                Centro de Estadísticas
              </h2>
              <span className="px-1.5 py-0.5 bg-amber-100 border border-amber-300 text-black text-[9px] font-black uppercase tracking-wider rounded-md">
                Plan {normalizedTier.toUpperCase()}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-black mt-0.5">
              Progreso, consumo de energía y actualización de membresía
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-black hover:bg-slate-100 border border-slate-200 rounded-lg p-1.5 transition-all shrink-0"
            aria-label="Cerrar"
          >
            <X size={14} />
          </button>
        </div>

        {/* Selector de 5 secciones (~10% más compacto) */}
        <div className="grid grid-cols-5 gap-0.5 bg-slate-100 p-0.5 rounded-lg border border-slate-200 mb-2.5">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 py-1 px-1 rounded-md text-[8.5px] sm:text-[10px] font-black uppercase tracking-wider transition-all ${
                  isSelected
                    ? 'bg-amber-400 text-black shadow-xs border border-amber-500'
                    : 'text-black hover:bg-white'
                }`}
              >
                {tab.icon}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. TAB NIVEL */}
        {activeTab === 'level' && (
          <div className="space-y-2.5">
            <div className="bg-amber-50/70 border border-amber-300 rounded-xl p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <span className="text-[9.5px] font-black uppercase tracking-wider text-amber-800">
                    Nivel Actual
                  </span>
                  <p className="text-xl sm:text-2xl font-black text-black leading-none mt-0.5">
                    Nivel {levelDetails.level}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-[9.5px] font-black uppercase tracking-wider text-black">
                    Siguiente: Nivel {levelDetails.next_level}
                  </span>
                  <p className="text-[11px] font-black text-amber-800 mt-0.5">
                    Faltan {levelDetails.xp_to_next.toLocaleString()} XP
                  </p>
                </div>
              </div>
              <div className="w-full bg-white h-2 rounded-full border border-amber-200 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-400 to-amber-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${levelDetails.progress_percent}%` }}
                />
              </div>
              <p className="text-[10px] font-bold text-black mt-1.5 text-right">
                {levelDetails.progress_percent}% completado hacia el Nivel {levelDetails.next_level}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {[
                { lvl: 'Nivel 1', req: '0 - 99 XP' },
                { lvl: 'Nivel 2', req: '100 - 499 XP' },
                { lvl: 'Nivel 3', req: '500 - 999 XP' },
                { lvl: 'Nivel 4+', req: '1,000+ XP' },
              ].map((tier) => (
                <div key={tier.lvl} className="bg-slate-50 border border-slate-200 rounded-xl p-2 text-center">
                  <p className="text-[11px] font-black text-black uppercase">{tier.lvl}</p>
                  <p className="text-[10px] font-semibold text-black mt-0.5">{tier.req}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. TAB XP */}
        {activeTab === 'xp' && (
          <div className="space-y-2.5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-2.5">
              <div>
                <p className="text-[9.5px] font-black uppercase tracking-wider text-black">
                  Experiencia Acumulada
                </p>
                <p className="text-xl sm:text-2xl font-black text-black leading-none mt-0.5">
                  {totalXp.toLocaleString()} XP
                </p>
              </div>
              <div className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                <Zap size={17} className="fill-amber-500 text-amber-700" />
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-slate-50 px-3 py-1.5 border-b border-slate-200">
                <p className="text-[10px] font-black uppercase tracking-wider text-black">
                  Últimas Lecciones con XP
                </p>
              </div>
              {xpHistory.length === 0 ? (
                <p className="p-3 text-[11px] font-semibold text-black text-center">
                  Aún no hay lecciones completadas registradas. Completa tu primera lección para ganar XP.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 max-h-44 overflow-y-auto">
                  {xpHistory.map((item: any, idx: number) => (
                    <div key={idx} className="px-3 py-2 flex items-center justify-between gap-2.5 text-[11px]">
                      <div className="min-w-0">
                        <p className="font-bold text-black truncate">{item.lesson_id}</p>
                        <p className="text-[10px] text-black font-medium">
                          {item.language?.toUpperCase()} • {formatDate(item.completed_at)}
                        </p>
                      </div>
                      <span className="font-black text-amber-800 shrink-0">+{item.xp} XP</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. TAB RACHA */}
        {activeTab === 'streak' && (
          <div className="space-y-2.5">
            <div className="bg-orange-50/70 border border-orange-200 rounded-xl p-3 flex items-center justify-between gap-2.5">
              <div>
                <p className="text-[9.5px] font-black uppercase tracking-wider text-orange-800">
                  Racha Activa
                </p>
                <p className="text-xl sm:text-2xl font-black text-black leading-none mt-0.5">
                  {streakDays} {streakDays === 1 ? 'Día' : 'Días'}
                </p>
              </div>
              <div className="w-8 h-8 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                <Flame size={17} className="fill-orange-500 text-orange-600" />
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-black flex items-center gap-1">
                  <Calendar size={13} className="text-amber-700" /> {currentMonth}
                </span>
                <span className="text-[10px] font-black text-orange-600 uppercase">
                  {streakDays > 0 ? 'Constancia Activa' : 'Sin actividad hoy'}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[9.5px] font-black text-black uppercase mb-1">
                {['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].map((d) => (
                  <div key={d} className="py-0.5">{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {Array.from({ length: startDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-6 sm:h-7" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const cellDate = new Date(now.getFullYear(), now.getMonth(), dayNum);
                  cellDate.setHours(0, 0, 0, 0);

                  const endStreak = new Date(lastActivityDate);
                  endStreak.setHours(0, 0, 0, 0);

                  const startStreak = new Date(endStreak);
                  startStreak.setDate(endStreak.getDate() - Math.max(0, streakDays - 1));

                  const isStreakDay = streakDays > 0 && cellDate >= startStreak && cellDate <= endStreak;
                  const isToday = dayNum === now.getDate();

                  return (
                    <div
                      key={dayNum}
                      className={`h-6 sm:h-7 rounded-md flex items-center justify-center text-[11px] font-bold border ${
                        isStreakDay
                          ? 'bg-orange-500 text-white border-orange-600 font-black'
                          : isToday
                            ? 'bg-white text-black border-amber-400 font-black'
                            : 'bg-white text-black border-slate-100'
                      }`}
                    >
                      {dayNum}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-50 p-2.5 rounded-xl border-l-4 border-orange-500 flex items-start gap-2">
              <TrendingUp size={13} className="text-orange-600 mt-0.5 shrink-0" />
              <p className="text-[11px] text-black font-medium leading-snug">
                Mantener una racha activa protege tu progreso diario y desbloquea trofeos de disciplina.
              </p>
            </div>
          </div>
        )}

        {/* 4. TAB ENERGÍA */}
        {activeTab === 'energy' && (
          <div className="space-y-2">
            <div className="bg-amber-50/70 border border-amber-300 rounded-lg px-2.5 py-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                  {normalizedTier === 'free' ? <BatteryCharging size={15} /> : <ShieldCheck size={15} />}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-wider text-black leading-tight">
                    Estado de Energía
                  </p>
                  <p className="text-[9.5px] font-semibold text-black truncate leading-tight">
                    Plan activo: <strong className="uppercase">{normalizedTier}</strong>
                  </p>
                </div>
              </div>
              <span className="text-sm sm:text-base font-black text-amber-800 shrink-0 uppercase">
                {normalizedTier === 'free' ? `${energy}%` : 'Ilimitada'}
              </span>
            </div>

            {normalizedTier === 'free' ? (
              <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                <div className="w-full h-2.5 bg-slate-100 rounded-full border border-slate-200 overflow-hidden">
                  <div
                    className={`h-full ${getEnergyBarClass(energy)} rounded-full transition-all`}
                    style={{ width: `${energy}%` }}
                  />
                </div>
                <p className="text-[10px] font-bold text-black flex items-center justify-between">
                  <span>{energy < 100 ? 'Regenerando automáticamente (+1% / min)' : 'Energía al máximo (100%)'}</span>
                  {energy < 100 && (
                    <span className="font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-[1px] rounded">
                      +1% en {secondsToNextEnergy}s
                    </span>
                  )}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[11px]">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center gap-2">
                    <Sparkles size={14} className="text-amber-700 shrink-0" />
                    <div>
                      <p className="font-black text-black uppercase text-[10px]">Lección Estándar</p>
                      <p className="text-black font-semibold">-20% energía c/u (Niveles 0 y A1)</p>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center gap-2">
                    <BookOpen size={14} className="text-amber-700 shrink-0" />
                    <div>
                      <p className="font-black text-black uppercase text-[10px]">Vocabulario hoy</p>
                      <p className="text-black font-semibold">{vocabLessonsToday} / 2 diarias (-15% c/u)</p>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center gap-2">
                    <BrainCircuit size={14} className="text-amber-700 shrink-0" />
                    <div>
                      <p className="font-black text-black uppercase text-[10px]">Ajedrez hoy</p>
                      <p className="text-black font-semibold">{chessPuzzlesToday} / 2 diarios (-15% c/u)</p>
                    </div>
                  </div>
                </div>

                {/* Explicación de cómo se gasta y regenera la energía */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 space-y-1 text-[11px] text-black">
                  <p className="font-black uppercase tracking-wider text-[10px] flex items-center gap-1">
                    <Clock size={12} className="text-amber-700" /> ¿Cómo se gasta y recarga la energía?
                  </p>
                  <ul className="space-y-0.5 text-[10.5px] font-medium leading-snug list-disc pl-4">
                    <li>En <strong>Plan Free</strong> dispones de <strong>100% de energía diaria</strong>: cada lección estándar consume <strong>20%</strong>, cada lección de Vocabulario <strong>15%</strong> (máx. 2/día) y cada puzzle de Ajedrez <strong>15%</strong> (máx. 2/día).</li>
                    <li>Tu energía se regenera automáticamente a razón de <strong>+1% por minuto</strong> y vuelve al <strong>100%</strong> cada nuevo día.</li>
                    <li>Al actualizar a <strong>PRO</strong> o <strong>Executive</strong> desbloqueas <strong>Energía Ilimitada</strong> sin topes diarios.</li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('plan')}
                  className="w-full py-2 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-[11px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles size={13} /> Actualizar Plan Activo
                </button>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                <p className="text-[11px] text-black font-semibold leading-snug">
                  Tu cuenta <strong>{normalizedTier.toUpperCase()}</strong> cuenta con <strong>Energía Ilimitada</strong>: puedes practicar lecciones, vocabulario, arena de ajedrez y simuladores sin límites diarios ni consumo de energía.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('plan')}
                  className="w-full sm:w-auto px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-black text-[11px] font-black uppercase tracking-wider transition-all"
                >
                  Ver / Gestionar Plan Activo
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. TAB ACTUALIZAR PLAN ACTIVO */}
        {activeTab === 'plan' && (
          <div className="space-y-2.5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[9.5px] font-black uppercase tracking-wider text-black">Membresía Vigente</p>
                <p className="text-sm font-black text-black uppercase mt-0.5">
                  Plan {normalizedTier}
                </p>
              </div>
              <span className="px-2 py-0.5 bg-amber-100 border border-amber-300 text-black text-[9.5px] font-black uppercase tracking-wider rounded-lg">
                {normalizedTier === 'free' ? 'Con límite diario de energía' : 'Energía Ilimitada Activa'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Plan PRO */}
              <div className={`border rounded-xl p-3 flex flex-col justify-between gap-2.5 ${
                normalizedTier === 'pro' ? 'border-amber-500 bg-amber-50/50' : 'border-slate-200 bg-white'
              }`}>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[13px] font-black uppercase text-black">Plan PRO</h3>
                    <span className="text-[11px] font-black text-black font-mono">$129 MXN/mes</span>
                  </div>
                  <ul className="space-y-0.5 text-[10.5px] font-medium text-black">
                    <li className="flex items-center gap-1"><Check size={11} className="text-amber-700 shrink-0" /> Energía ilimitada en todo el panel</li>
                    <li className="flex items-center gap-1"><Check size={11} className="text-amber-700 shrink-0" /> Vocabulario y Ajedrez sin límite diario</li>
                    <li className="flex items-center gap-1"><Check size={11} className="text-amber-700 shrink-0" /> Acceso total a niveles y recompensas de XP</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToPlans('pro')}
                  disabled={normalizedTier === 'pro' || normalizedTier === 'executive'}
                  className="w-full py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-[11px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1 disabled:opacity-60 disabled:cursor-default"
                >
                  {normalizedTier === 'pro'
                    ? 'Plan Actual'
                    : normalizedTier === 'executive'
                      ? 'Incluido en Executive'
                      : <>Actualizar a PRO <ArrowUpRight size={12} /></>}
                </button>
              </div>

              {/* Plan Executive */}
              <div className={`border rounded-xl p-3 flex flex-col justify-between gap-2.5 ${
                normalizedTier === 'executive' ? 'border-amber-500 bg-amber-50/50' : 'border-blue-300 bg-blue-50/40'
              }`}>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[13px] font-black uppercase text-black flex items-center gap-1">
                      <Crown size={13} className="text-amber-700" /> Executive
                    </h3>
                    <span className="text-[11px] font-black text-black font-mono">$249 MXN/mes</span>
                  </div>
                  <ul className="space-y-0.5 text-[10.5px] font-medium text-black">
                    <li className="flex items-center gap-1"><Check size={11} className="text-amber-700 shrink-0" /> Todo lo de PRO + Energía Ilimitada</li>
                    <li className="flex items-center gap-1"><Check size={11} className="text-amber-700 shrink-0" /> Simulador Corporativo Alta Dirección</li>
                    <li className="flex items-center gap-1"><Check size={11} className="text-amber-700 shrink-0" /> Certificación Executive Speech Standard</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToPlans('executive')}
                  disabled={normalizedTier === 'executive'}
                  className="w-full py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                >
                  {normalizedTier === 'executive' ? 'Plan Actual' : <>Subir a Executive <ArrowUpRight size={12} /></>}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
