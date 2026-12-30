'use client';

import React, { useState } from 'react';
import { Trophy, Award, ChevronDown } from 'lucide-react';

interface KPIStats {
  totalXP: number;
  currentLevel: number;
  accuracy: number;
  fluencyScore: number;
  totalTickets: number;
  streakDays: number;
  completedModules: number;
}

export const ProStatsWidgets = ({ leaderboard, kpis }: { leaderboard: any[], kpis: KPIStats }) => {
  const [rankingOpen, setRankingOpen] = useState(false);
  const [trophiesOpen, setTrophiesOpen] = useState(false);

  const myIndex = leaderboard.findIndex((item) => item.isMe);
  const myEntry = myIndex >= 0 ? leaderboard[myIndex] : null;
  const myPosition = myEntry?.rank ?? (myIndex >= 0 ? myIndex + 1 : 1);

  const badges = [
    { title: 'Orador Alta Dirección', desc: 'Precisión >= 80%', unlocked: kpis.accuracy >= 80 },
    { title: 'Líder Global', desc: 'Más de 1,000 XP acumulados', unlocked: kpis.totalXP >= 1000 },
    { title: 'Negociador de Élite', desc: 'Completa al menos 1 módulo', unlocked: kpis.completedModules >= 1 },
  ];
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <>
      {/* Columna 2: Ranking Executive (Foldable ~20% más compacto) */}
      <div className="bg-white/95 border border-slate-200/90 rounded-xl shadow-xs overflow-hidden text-black">
        <button
          type="button"
          onClick={() => setRankingOpen((v) => !v)}
          className="w-full px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <Trophy size={13} className="text-[#D4AF37] shrink-0" />
            <span className="text-[10.5px] font-black uppercase tracking-wider text-black truncate">
              Ranking Executive
            </span>
            <span className="px-1.5 py-[1px] rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[9px] font-black">
              #{myPosition}
            </span>
          </div>
          <ChevronDown
            size={13}
            className={`text-black shrink-0 transition-transform duration-200 ${rankingOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {rankingOpen && (
          <div className="px-4 pb-3 pt-1 border-t border-slate-100 space-y-1.5">
            {leaderboard.map((item, index) => (
              <div
                key={index}
                className={`flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold border ${
                  item.isMe
                    ? 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-black'
                    : 'border-slate-200/70 bg-slate-50/60 text-black'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-5 h-5 rounded-md flex items-center justify-center font-mono text-[11px] font-black bg-white border border-slate-200 text-black shrink-0">
                    {item.rank ?? index + 1}
                  </span>
                  <span className="truncate">
                    {item.name ? String(item.name).substring(0, 14) : 'Usuario'}
                    {item.isMe ? ' (Tú)' : ''}
                  </span>
                </div>
                <span className="font-mono text-[11px] font-black text-black shrink-0 ml-2">{item.count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Columna 3: Trofeos de Liderazgo (Foldable ~20% más compacto) */}
      <div className="bg-white/95 border border-slate-200/90 rounded-xl shadow-xs overflow-hidden text-black">
        <button
          type="button"
          onClick={() => setTrophiesOpen((v) => !v)}
          className="w-full px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <Award size={13} className="text-[#D4AF37] shrink-0" />
            <span className="text-[10.5px] font-black uppercase tracking-wider text-black truncate">
              Trofeos de Liderazgo
            </span>
            <span className="px-1.5 py-[1px] rounded-full bg-amber-50 border border-amber-200 text-[#8f7119] text-[9px] font-black">
              {unlockedCount}/{badges.length}
            </span>
          </div>
          <ChevronDown
            size={13}
            className={`text-black shrink-0 transition-transform duration-200 ${trophiesOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {trophiesOpen && (
          <div className="px-4 pb-3 pt-1 border-t border-slate-100 space-y-1.5">
            {badges.map((badge, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-2 rounded-xl border ${
                  badge.unlocked
                    ? 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-black'
                    : 'border-slate-200/80 bg-slate-50/60 text-black'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Award size={13} className={badge.unlocked ? 'text-[#b5952f]' : 'text-black'} />
                  <div className="text-left">
                    <p className="text-[11px] font-black leading-none text-black">{badge.title}</p>
                    <p className="text-[10px] font-medium text-black mt-0.5 leading-none">{badge.desc}</p>
                  </div>
                </div>
                <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  badge.unlocked ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-600 border border-red-200'
                }`}>
                  {badge.unlocked ? 'Libre' : 'Bloqueado'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
