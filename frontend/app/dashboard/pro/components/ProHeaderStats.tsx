'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Activity, Lock, Crown, Mic, Ticket } from 'lucide-react';

interface KPIStats {
  totalXP: number;
  currentLevel: number;
  accuracy: number;
  fluencyScore: number;
  totalTickets: number;
  streakDays: number;
  completedModules: number;
}

interface ProHeaderStatsProps {
  kpis: KPIStats;
  getLevelProgress: (xp: number) => number;
  setShowCommandCenter: (show: boolean) => void;
  setShowSpeechCalibrate: (show: boolean) => void;
  setShowRaffleModal: (show: boolean) => void;
}

export const ProHeaderStats = ({
  kpis,
  getLevelProgress,
  setShowCommandCenter,
  setShowSpeechCalibrate,
  setShowRaffleModal
}: ProHeaderStatsProps) => {
  return (
    <div className="grid grid-cols-2 gap-2.5 relative z-10">

      {/* 1. COMMAND STATUS */}
      <div 
        onClick={() => setShowCommandCenter(true)}
        className="group relative rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 hover:border-[#D4AF37]/60 transition-all cursor-pointer overflow-hidden shadow-xs flex flex-col justify-between"
      >
        <div>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-1.5">
              <div className="p-1.5 bg-amber-50 border border-amber-300 rounded-lg text-amber-700">
                <Trophy size={13} />
              </div>
              <span className="text-[10px] font-black text-black uppercase tracking-wider">Command</span>
            </div>
            <span className="px-2 py-0.5 bg-amber-50 border border-amber-300 text-amber-800 text-[10px] font-black uppercase rounded-full">
              LVL {kpis.currentLevel}
            </span>
          </div>

          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-xl font-black tracking-tight text-black leading-none">{kpis.totalXP.toLocaleString()}</span>
            <span className="text-[10px] font-black text-black uppercase">XP</span>
          </div>
          <p className="text-[10px] font-semibold text-black mb-2">
            🔥 {kpis.streakDays}d • {kpis.completedModules} mód.
          </p>
        </div>

        <div>
          <div className="flex justify-between text-[9px] font-black text-black uppercase mb-1">
            <span>Progreso</span>
            <span>{getLevelProgress(kpis.totalXP)}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-2">
            <div 
              className="h-full bg-[#D4AF37] rounded-full transition-all duration-700" 
              style={{ width: `${getLevelProgress(kpis.totalXP)}%` }}
            />
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-black text-amber-700 uppercase tracking-wider">
            <span>Analytics</span>
            <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
          </div>
        </div>
      </div>

      {/* 2. SPEECH CALIBRATION LAB */}
      <div 
        onClick={() => setShowSpeechCalibrate(true)}
        className="group relative rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 cursor-pointer hover:border-blue-400/60 transition-all shadow-xs flex flex-col justify-between"
      >
        <div>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-1.5">
              <div className="p-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-700">
                <Mic size={13} />
              </div>
              <span className="text-[10px] font-black text-black uppercase tracking-wider">Speech</span>
            </div>
            <span className="px-2 py-0.5 border border-slate-200 bg-slate-50 text-black text-[10px] font-black uppercase rounded-full">
              {kpis.accuracy >= 88 ? 'C1' : kpis.accuracy >= 78 ? 'B2' : 'B1'}
            </span>
          </div>

          <div className="mb-2 flex items-baseline gap-1">
            <span className="text-xl font-black text-black tracking-tight leading-none">{kpis.accuracy}%</span>
            <span className="text-[10px] font-black text-black uppercase">Precisión</span>
          </div>

          <div className="space-y-1.5 mb-2">
            <div>
              <div className="flex justify-between text-[9px] font-bold text-black uppercase mb-0.5">
                <span>Pronunciación</span>
                <span>{kpis.accuracy}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${kpis.accuracy}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[9px] font-bold text-black uppercase mb-0.5">
                <span>Fluidez</span>
                <span>{kpis.fluencyScore}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-slate-700 rounded-full transition-all" style={{ width: `${kpis.fluencyScore}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-black text-blue-700 uppercase tracking-wider">
          <span>Calibrar Lab</span>
          <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
        </div>
      </div>
    </div>
  );
};
