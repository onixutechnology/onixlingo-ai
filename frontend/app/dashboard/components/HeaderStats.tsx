'use client';

import { useEffect } from 'react';
import { Crown, Zap, Flame, ShieldCheck } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/useAuthStore';

export type StatsSectionTab = 'level' | 'xp' | 'streak' | 'energy' | 'plan';

export const calculateLevel = (xp: number): number => {
  if (xp < 100) return 1;
  if (xp < 500) return 2;
  if (xp < 1000) return 3;
  return 4 + Math.floor((xp - 1000) / 2000);
};

interface HeaderStatsProps {
  xp: number;
  streak: number;
  onOpenStats: (section: StatsSectionTab) => void;
}

export const HeaderStats = ({ xp, streak, onOpenStats }: HeaderStatsProps) => {
  const { energy: rawEnergy, userTier, regenerateEnergy } = useUIStore();
  const { user } = useAuthStore();
  const energy = Number.isFinite(rawEnergy) ? Math.max(0, Math.min(100, Math.round(rawEnergy))) : 100;
  const rawTierVal = (userTier || user?.tier || 'free').toLowerCase();
  const effectiveTier =
    rawTierVal === 'titanium' || rawTierVal === 'executive'
      ? 'executive'
      : rawTierVal === 'pro' || user?.is_pro
        ? 'pro'
        : 'free';

  useEffect(() => {
    regenerateEnergy();
  }, [regenerateEnergy]);

  const level = calculateLevel(xp);

  const getEnergyColor = (pct: number) => {
    if (pct > 50) return 'bg-gradient-to-r from-emerald-500 to-teal-400';
    if (pct > 20) return 'bg-gradient-to-r from-amber-500 to-yellow-400';
    return 'bg-gradient-to-r from-rose-600 to-rose-400 animate-pulse';
  };

  return (
    <div className="flex items-center gap-0.5 md:gap-1 bg-white px-1 md:px-2 py-0.5 md:py-1 rounded-xl border border-sky-200 shadow-sm max-w-full">
      <button
        type="button"
        onClick={() => onOpenStats('level')}
        className="flex items-center gap-1 md:gap-2 px-1.5 md:px-2.5 py-0.5 rounded-lg border-r border-sky-100 hover:bg-sky-50 transition-colors text-left outline-none cursor-pointer shrink-0"
      >
        <div className="text-purple-700"><Crown size={14} className="fill-purple-100 md:w-[17px] md:h-[17px]" /></div>
        <div className="hidden md:block">
          <p className="text-[10px] text-blue-900 font-black uppercase tracking-wider leading-none mb-0.5">Nivel</p>
          <span className="text-sm font-black text-black leading-none">{level}</span>
        </div>
        <div className="md:hidden text-xs font-black text-black leading-none">{level}</div>
      </button>

      <button
        type="button"
        onClick={() => onOpenStats('xp')}
        className="flex items-center gap-1 md:gap-2 px-1.5 md:px-2.5 py-0.5 rounded-lg border-r border-sky-100 hover:bg-amber-50 transition-colors text-left outline-none cursor-pointer shrink-0"
      >
        <div className="text-amber-600"><Zap size={14} fill="currentColor" className="md:w-[17px] md:h-[17px]" /></div>
        <div className="hidden md:block">
          <p className="text-[10px] text-blue-900 font-black uppercase tracking-wider leading-none mb-0.5">XP</p>
          <span className="text-sm font-black text-black leading-none">{xp.toLocaleString()}</span>
        </div>
        <div className="md:hidden text-xs font-black text-black leading-none">{xp >= 1000 ? (xp / 1000).toFixed(1) + 'k' : xp}</div>
      </button>

      <button
        type="button"
        onClick={() => onOpenStats('streak')}
        className="flex items-center gap-1 md:gap-2 px-1.5 md:px-2.5 py-0.5 rounded-lg border-r border-sky-100 hover:bg-orange-50 transition-colors text-left outline-none cursor-pointer shrink-0"
      >
        <div className="text-orange-500"><Flame size={14} fill="currentColor" className="md:w-[17px] md:h-[17px]" /></div>
        <div className="hidden md:block">
          <p className="text-[10px] text-blue-900 font-black uppercase tracking-wider leading-none mb-0.5">Racha</p>
          <span className="text-sm font-black text-black leading-none">{streak}</span>
        </div>
        <div className="md:hidden text-xs font-black text-black leading-none">{streak}</div>
      </button>

      <button
        type="button"
        onClick={() => onOpenStats('energy')}
        className="flex items-center gap-1 md:gap-1.5 px-1.5 md:px-2.5 py-0.5 rounded-lg hover:bg-amber-50 transition-colors text-left outline-none cursor-pointer shrink-0"
      >
        {effectiveTier === 'free' ? (
          <div className="flex items-center gap-1">
            <div className="text-amber-600 shrink-0 hidden sm:block">
              <Zap size={14} fill="currentColor" />
            </div>
            <div className="flex items-center">
              <div className="relative w-10 md:w-16 h-4 bg-sky-950 rounded-[4px] border border-sky-700 p-0.5 flex items-center overflow-hidden">
                <div
                  className={`h-full rounded-[2px] ${getEnergyColor(energy)} transition-all duration-500`}
                  style={{ width: `${energy}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[9px] md:text-[10px] font-black text-white font-mono leading-none">
                  {energy}%
                </span>
              </div>
              <div className="w-[2px] h-2 bg-sky-700 rounded-r-[2px] -ml-[1px] shrink-0" />
            </div>
            <div className="text-[10px] text-blue-900 font-black uppercase tracking-wider leading-none hidden md:block">
              Energía
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={15} className="fill-amber-50 text-amber-700 shrink-0 md:w-4 md:h-4" />
            <div className="text-left hidden md:block">
              <p className="text-[10px] text-blue-900 font-black uppercase tracking-wider leading-none mb-0.5">Energía</p>
              <span className="text-xs font-black uppercase tracking-wider text-amber-700">Ilimitada</span>
            </div>
          </div>
        )}
      </button>
    </div>
  );
};
