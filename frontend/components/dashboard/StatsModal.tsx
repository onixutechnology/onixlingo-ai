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
  const { energy, userTier, vocabLessonsToday, chessPuzzlesToday } = useUIStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<StatsSectionTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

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
    { id: 'level', label: 'Nivel', icon: <Crown size={13} /> },
    { id: 'xp', label: 'XP', icon: <Zap size={13} /> },
    { id: 'streak', label: 'Racha', icon: <Flame size={13} /> },
    { id: 'energy', label: 'Energía', icon: <BatteryCharging size={13} /> },
    { id: 'plan', label: 'Plan', icon: <Sparkles size={13} /> },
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
        className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-5 max-w-xl w-[94%] max-h-[78dvh] overflow-y-auto shadow-2xl relative"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-slate-900 rounded-t-2xl" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4 pt-1">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm sm:text-lg font-black uppercase tracking-tight text-black leading-none">
                Centro de Estadísticas
              </h2>
              <span className="px-2 py-0.5 bg-amber-100 border border-amber-300 text-black text-[10px] font-black uppercase tracking-wider rounded-md">
                Plan {normalizedTier.toUpperCase()}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs font-semibold text-black mt-1">
              Progreso, consumo de energía y actualización de membresía
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-black hover:bg-slate-100 border border-slate-200 rounded-xl p-2 transition-all shrink-0"
            aria-label="Cerrar"
          >
            <X size={16} />
          </button>
        </div>

        {/* Selector de 5 secciones (responsive PWA + Desktop) */}
        <div className="grid grid-cols-5 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 mb-4">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1.5 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all ${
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
          <div className="space-y-3.5">
            <div className="bg-amber-50/70 border border-amber-300 rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-800">
                    Nivel Actual
                  </span>
                  <p className="text-2xl sm:text-3xl font-black text-black leading-none mt-1">
                    Nivel {levelDetails.level}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-black uppercase tracking-wider text-black">
                    Siguiente: Nivel {levelDetails.next_level}
                  </span>
                  <p className="text-xs font-black text-amber-800 mt-1">
                    Faltan {levelDetails.xp_to_next.toLocaleString()} XP
                  </p>
                </div>
              </div>
              <div className="w-full bg-white h-2.5 rounded-full border border-amber-200 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-400 to-amber-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${levelDetails.progress_percent}%` }}
                />
              </div>
              <p className="text-[11px] font-bold text-black mt-2 text-right">
                {levelDetails.progress_percent}% completado hacia el Nivel {levelDetails.next_level}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { lvl: 'Nivel 1', req: '0 - 99 XP' },
                { lvl: 'Nivel 2', req: '100 - 499 XP' },
                { lvl: 'Nivel 3', req: '500 - 999 XP' },
                { lvl: 'Nivel 4+', req: '1,000+ XP' },
              ].map((tier) => (
                <div key={tier.lvl} className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-center">
                  <p className="text-xs font-black text-black uppercase">{tier.lvl}</p>
                  <p className="text-[11px] font-semibold text-black mt-0.5">{tier.req}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. TAB XP */}
        {activeTab === 'xp' && (
          <div className="space-y-3.5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-black">
                  Experiencia Acumulada
                </p>
                <p className="text-2xl sm:text-3xl font-black text-black leading-none mt-1">
                  {totalXp.toLocaleString()} XP
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                <Zap size={20} className="fill-amber-500 text-amber-700" />
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-slate-50 px-3.5 py-2 border-b border-slate-200">
                <p className="text-[11px] font-black uppercase tracking-wider text-black">
                  Últimas Lecciones con XP
                </p>
              </div>
              {xpHistory.length === 0 ? (
                <p className="p-4 text-xs font-semibold text-black text-center">
                  Aún no hay lecciones completadas registradas. Completa tu primera lección para ganar XP.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto">
                  {xpHistory.map((item: any, idx: number) => (
                    <div key={idx} className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <p className="font-bold text-black truncate">{item.lesson_id}</p>
                        <p className="text-[11px] text-black font-medium">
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
          <div className="space-y-3.5">
            <div className="bg-orange-50/70 border border-orange-200 rounded-xl p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-orange-800">
                  Racha Activa
                </p>
                <p className="text-2xl sm:text-3xl font-black text-black leading-none mt-1">
                  {streakDays} {streakDays === 1 ? 'Día' : 'Días'}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                <Flame size={20} className="fill-orange-500 text-orange-600" />
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-black uppercase tracking-wider text-black flex items-center gap-1.5">
                  <Calendar size={14} className="text-amber-700" /> {currentMonth}
                </span>
                <span className="text-[11px] font-black text-orange-600 uppercase">
                  {streakDays > 0 ? 'Constancia Activa' : 'Sin actividad hoy'}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-black text-black uppercase mb-1.5">
                {['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].map((d) => (
                  <div key={d} className="py-1">{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {Array.from({ length: startDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-7 sm:h-8" />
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
                      className={`h-7 sm:h-8 rounded-lg flex items-center justify-center text-xs font-bold border ${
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

            <div className="bg-slate-50 p-3 rounded-xl border-l-4 border-orange-500 flex items-start gap-2.5">
              <TrendingUp size={15} className="text-orange-600 mt-0.5 shrink-0" />
              <p className="text-xs text-black font-medium leading-relaxed">
                Mantener una racha activa protege tu progreso diario y desbloquea trofeos de disciplina.
              </p>
            </div>
          </div>
        )}

        {/* 4. TAB ENERGÍA */}
        {activeTab === 'energy' && (
          <div className="space-y-3.5">
            <div className="bg-amber-50/70 border border-amber-300 rounded-xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                  {normalizedTier === 'free' ? <BatteryCharging size={20} /> : <ShieldCheck size={20} />}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black uppercase tracking-wider text-black">
                    Estado de Energía
                  </p>
                  <p className="text-[11px] font-semibold text-black truncate">
                    Plan activo: <strong className="uppercase">{normalizedTier}</strong>
                  </p>
                </div>
              </div>
              <span className="text-lg sm:text-xl font-black text-amber-800 shrink-0 uppercase">
                {normalizedTier === 'free' ? `${energy}%` : 'Ilimitada'}
              </span>
            </div>

            {normalizedTier === 'free' ? (
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="w-full h-3 bg-slate-100 rounded-full border border-slate-200 overflow-hidden">
                  <div
                    className={`h-full ${getEnergyBarClass(energy)} rounded-full transition-all`}
                    style={{ width: `${energy}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-2.5">
                    <BookOpen size={16} className="text-amber-700 shrink-0" />
                    <div>
                      <p className="font-black text-black uppercase text-[11px]">Vocabulario hoy</p>
                      <p className="text-black font-semibold">{vocabLessonsToday} / 1 lección diaria</p>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-2.5">
                    <BrainCircuit size={16} className="text-amber-700 shrink-0" />
                    <div>
                      <p className="font-black text-black uppercase text-[11px]">Ajedrez hoy</p>
                      <p className="text-black font-semibold">{chessPuzzlesToday} / 2 puzzles diarios</p>
                    </div>
                  </div>
                </div>

                {/* Explicación de cómo se gasta y regenera la energía */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5 text-xs text-black">
                  <p className="font-black uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Clock size={13} className="text-amber-700" /> ¿Cómo se gasta y recarga la energía?
                  </p>
                  <ul className="space-y-1 text-[11px] font-medium leading-relaxed list-disc pl-4">
                    <li>En <strong>Plan Free</strong> dispones de <strong>100% de energía diaria</strong>, más el límite diario de <strong>1 lección de Vocabulario</strong> y <strong>2 puzzles de Ajedrez</strong>.</li>
                    <li>Tu energía se regenera automáticamente a razón de <strong>+1% por minuto</strong> y vuelve al <strong>100%</strong> cada nuevo día.</li>
                    <li>Al actualizar a <strong>PRO</strong> o <strong>Executive</strong> desbloqueas <strong>Energía Ilimitada</strong> sin topes diarios.</li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('plan')}
                  className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles size={14} /> Actualizar Plan Activo
                </button>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <p className="text-xs text-black font-semibold leading-relaxed">
                  Tu cuenta <strong>{normalizedTier.toUpperCase()}</strong> cuenta con <strong>Energía Ilimitada</strong>: puedes practicar lecciones, vocabulario, arena de ajedrez y simuladores sin límites diarios ni consumo de energía.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('plan')}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-black text-xs font-black uppercase tracking-wider transition-all"
                >
                  Ver / Gestionar Plan Activo
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. TAB ACTUALIZAR PLAN ACTIVO */}
        {activeTab === 'plan' && (
          <div className="space-y-3.5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-black">Membresía Vigente</p>
                <p className="text-base font-black text-black uppercase mt-0.5">
                  Plan {normalizedTier}
                </p>
              </div>
              <span className="px-2.5 py-1 bg-amber-100 border border-amber-300 text-black text-[10px] font-black uppercase tracking-wider rounded-lg">
                {normalizedTier === 'free' ? 'Con límite diario de energía' : 'Energía Ilimitada Activa'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Plan PRO */}
              <div className={`border rounded-xl p-4 flex flex-col justify-between gap-3 ${
                normalizedTier === 'pro' ? 'border-amber-500 bg-amber-50/50' : 'border-slate-200 bg-white'
              }`}>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black uppercase text-black">Plan PRO</h3>
                    <span className="text-xs font-black text-black font-mono">$129 MXN/mes</span>
                  </div>
                  <ul className="space-y-1 text-[11px] font-medium text-black">
                    <li className="flex items-center gap-1.5"><Check size={12} className="text-amber-700 shrink-0" /> Energía ilimitada en todo el panel</li>
                    <li className="flex items-center gap-1.5"><Check size={12} className="text-amber-700 shrink-0" /> Vocabulario y Ajedrez sin límite diario</li>
                    <li className="flex items-center gap-1.5"><Check size={12} className="text-amber-700 shrink-0" /> Acceso total a niveles y recompensas de XP</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToPlans('pro')}
                  disabled={normalizedTier === 'pro' || normalizedTier === 'executive'}
                  className="w-full py-2 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1 disabled:opacity-60 disabled:cursor-default"
                >
                  {normalizedTier === 'pro'
                    ? 'Plan Actual'
                    : normalizedTier === 'executive'
                      ? 'Incluido en Executive'
                      : <>Actualizar a PRO <ArrowUpRight size={13} /></>}
                </button>
              </div>

              {/* Plan Executive */}
              <div className={`border rounded-xl p-4 flex flex-col justify-between gap-3 ${
                normalizedTier === 'executive' ? 'border-amber-500 bg-amber-50/50' : 'border-slate-900 bg-slate-50'
              }`}>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black uppercase text-black flex items-center gap-1">
                      <Crown size={14} className="text-amber-700" /> Executive
                    </h3>
                    <span className="text-xs font-black text-black font-mono">$249 MXN/mes</span>
                  </div>
                  <ul className="space-y-1 text-[11px] font-medium text-black">
                    <li className="flex items-center gap-1.5"><Check size={12} className="text-amber-700 shrink-0" /> Todo lo de PRO + Energía Ilimitada</li>
                    <li className="flex items-center gap-1.5"><Check size={12} className="text-amber-700 shrink-0" /> Simulador Corporativo Alta Dirección</li>
                    <li className="flex items-center gap-1.5"><Check size={12} className="text-amber-700 shrink-0" /> Certificación Executive Speech Standard</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToPlans('executive')}
                  disabled={normalizedTier === 'executive'}
                  className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                >
                  {normalizedTier === 'executive' ? 'Plan Actual' : <>Subir a Executive <ArrowUpRight size={13} /></>}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
