'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, Zap, Flame, Calendar, TrendingUp, Crown, ShieldCheck, BatteryCharging } from 'lucide-react';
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

  const effectiveTier = (user?.tier && user.tier !== 'free') ? user.tier : (user?.is_pro ? 'pro' : userTier);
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
    { id: 'energy', label: 'Energía', icon: <ShieldCheck size={13} /> },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4 font-sans"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-blue-600 rounded-t-2xl" />

        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-4 pt-1">
          <div>
            <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black leading-none">
              Centro de Estadísticas
            </h2>
            <p className="text-xs font-semibold text-slate-600 mt-1">
              Detalle de tu nivel, experiencia, racha y energía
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

        {/* Selector de 4 secciones */}
        <div className="grid grid-cols-4 gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 mb-5">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${
                  isSelected
                    ? 'bg-amber-400 text-black shadow-xs border border-amber-500'
                    : 'text-black hover:bg-white'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. TAB NIVEL */}
        {activeTab === 'level' && (
          <div className="space-y-4">
            <div className="bg-amber-50/70 border border-amber-300 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-800">
                    Nivel Actual
                  </span>
                  <p className="text-3xl font-black text-black leading-none mt-1">
                    Nivel {levelDetails.level}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-[11px] font-black uppercase tracking-wider text-black">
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { lvl: 'Nivel 1', req: '0 - 99 XP' },
                { lvl: 'Nivel 2', req: '100 - 499 XP' },
                { lvl: 'Nivel 3', req: '500 - 999 XP' },
                { lvl: 'Nivel 4+', req: '1,000+ XP' },
              ].map((tier) => (
                <div key={tier.lvl} className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                  <p className="text-xs font-black text-black uppercase">{tier.lvl}</p>
                  <p className="text-[11px] font-semibold text-slate-700 mt-0.5">{tier.req}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. TAB XP */}
        {activeTab === 'xp' && (
          <div className="space-y-4">
            <div className="bg-amber-50/70 border border-amber-300 rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                  <Zap size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-black">Experiencia Acumulada</p>
                  <p className="text-[11px] font-semibold text-slate-700">Historial reciente de puntos ganados</p>
                </div>
              </div>
              <span className="text-xl sm:text-2xl font-black text-amber-800 shrink-0">
                {totalXp.toLocaleString()} XP
              </span>
            </div>

            <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
              {xpHistory.length === 0 ? (
                <p className="text-xs text-black font-semibold p-5 text-center border border-dashed border-slate-200 rounded-xl">
                  No hay actividad reciente de XP todavía.
                </p>
              ) : (
                xpHistory.map((log: any, idx: number) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-3 hover:border-amber-300 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                        <Zap size={14} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-black text-black uppercase tracking-tight truncate">{log.module}</p>
                        <p className="text-[11px] font-semibold text-slate-600">{formatDate(log.date)}</p>
                      </div>
                    </div>
                    <span className="text-xs font-black text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg shrink-0">
                      +{log.amount} XP
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* 3. TAB RACHA */}
        {activeTab === 'streak' && (
          <div className="space-y-4">
            <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                  <Flame size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-black">Historial de Constancia</p>
                  <p className="text-[11px] font-semibold text-slate-700">Días consecutivos practicando</p>
                </div>
              </div>
              <span className="text-xl sm:text-2xl font-black text-orange-700 shrink-0">
                {streakDays} {streakDays === 1 ? 'día' : 'días'}
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                <span className="text-xs font-black uppercase text-black flex items-center gap-2">
                  <Calendar size={13} /> {currentMonth}
                </span>
                <span className="text-[10px] bg-orange-100 text-orange-800 px-2.5 py-0.5 rounded-full font-black uppercase border border-orange-200">
                  En Racha
                </span>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => (
                  <div key={d} className="text-center text-[11px] font-black text-black pb-1">{d}</div>
                ))}
                {Array.from({ length: startDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-8 border border-transparent" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayDate = new Date(now.getFullYear(), now.getMonth(), i + 1);
                  const d1 = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
                  const d2 = new Date(lastActivityDate.getFullYear(), lastActivityDate.getMonth(), lastActivityDate.getDate());
                  const diffDays = (d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24);
                  const isActive = diffDays >= 0 && diffDays < streakDays;
                  const isToday = d1.getTime() === new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

                  return (
                    <div
                      key={i}
                      className={`h-8 rounded-lg flex items-center justify-center text-xs font-black border ${
                        isToday
                          ? 'bg-amber-400 text-black border-amber-500'
                          : isActive
                            ? 'bg-orange-100 text-orange-800 border-orange-200'
                            : 'bg-slate-50 text-black border-slate-200'
                      }`}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border-l-4 border-orange-500 flex items-start gap-2.5">
              <TrendingUp size={16} className="text-orange-600 mt-0.5 shrink-0" />
              <p className="text-xs text-black font-medium leading-relaxed">
                Mantener una racha activa protege tu progreso diario y desbloquea trofeos de disciplina en tu vitrina.
              </p>
            </div>
          </div>
        )}

        {/* 4. TAB ENERGÍA */}
        {activeTab === 'energy' && (
          <div className="space-y-4">
            <div className="bg-amber-50/70 border border-amber-300 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                  {effectiveTier === 'free' ? <BatteryCharging size={20} /> : <ShieldCheck size={20} />}
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-black">
                    Estado de Energía
                  </p>
                  <p className="text-[11px] font-semibold text-slate-700">
                    Plan activo: <strong className="uppercase text-black">{effectiveTier}</strong>
                  </p>
                </div>
              </div>
              <span className="text-lg sm:text-xl font-black text-amber-800 shrink-0 uppercase">
                {effectiveTier === 'free' ? `${energy}%` : 'Ilimitada'}
              </span>
            </div>

            {effectiveTier === 'free' ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="w-full h-3 bg-slate-100 rounded-full border border-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all"
                    style={{ width: `${energy}%` }}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="font-black text-black uppercase">Vocabulario hoy</p>
                    <p className="text-slate-700 font-semibold mt-0.5">{vocabLessonsToday} / 1 lección diaria</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="font-black text-black uppercase">Ajedrez hoy</p>
                    <p className="text-slate-700 font-semibold mt-0.5">{chessPuzzlesToday} / 2 puzzles diarios</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    router.push('/dashboard/pricing');
                  }}
                  className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all"
                >
                  Desbloquear Energía Ilimitada
                </button>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 text-xs text-black font-semibold leading-relaxed">
                Tu cuenta cuenta con acceso ilimitado a lecciones, vocabulario, arena de ajedrez y simuladores sin consumir energía diaria.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
