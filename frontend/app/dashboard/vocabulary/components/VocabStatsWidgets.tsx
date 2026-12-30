'use client';

import { useState } from 'react';
import { Trophy, Star as Sparkles, Award, Crown, Flame, ChevronDown, ChevronUp } from 'lucide-react';
import { VocabTrophy } from '@/lib/vocabTrophies';

interface VocabLeaderboardWidgetProps {
  leaderboard: any[];
}

export const VocabLeaderboardWidget = ({ leaderboard }: VocabLeaderboardWidgetProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const myRankIndex = leaderboard.findIndex((item) => item.isMe);
  const myEntry = myRankIndex >= 0 ? leaderboard[myRankIndex] : null;
  const myPosition = myEntry?.rank ? `#${myEntry.rank}` : myRankIndex >= 0 ? `#${myRankIndex + 1}` : '#—';
  const myScore = myEntry?.count ?? '0 parejas';

  return (
    <div className="bg-white border border-sky-200/80 px-3.5 py-2.5 rounded-xl shadow-[0_6px_20px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden">
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        onClick={() => setIsExpanded((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsExpanded((prev) => !prev);
          }
        }}
        className="flex items-center justify-between gap-2 cursor-pointer select-none"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Trophy size={14} className="text-[#D4AF37] shrink-0" />
          <h3 className="font-black uppercase tracking-tight text-sky-950 truncate" style={{ fontSize: '12.5px' }}>
            Ranking de Vocabulario
          </h3>
          <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200 shrink-0 font-mono">
            {myPosition} · {myScore}
          </span>
        </div>

        <span className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 shrink-0" aria-hidden="true">
          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </span>
      </div>

      {isExpanded && (
        <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[10.5px] font-bold text-slate-700 leading-snug">
              Clasificación real por parejas dominadas
            </p>
            <span className="text-[9.5px] font-black uppercase text-sky-800">
              {leaderboard.length} {leaderboard.length === 1 ? 'jugador' : 'jugadores'}
            </span>
          </div>
          <div className="space-y-1.5 max-h-[195px] overflow-y-auto pr-1 custom-scrollbar">
            {leaderboard.map((entry, idx) => {
              const displayRank = entry.rank ?? idx + 1;
              const shortName = entry.name ? String(entry.name).substring(0, 12) : 'Usuario';
              return (
                <div
                  key={`${entry.name}-${displayRank}-${idx}`}
                  className={`flex items-center justify-between p-2 rounded-xl border text-black ${
                    entry.isMe
                      ? 'border-amber-400 bg-amber-50/75 font-black'
                      : 'border-slate-200 bg-slate-50/60 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-black shrink-0 ${
                        displayRank === 1
                          ? 'bg-amber-400 text-black'
                          : displayRank === 2
                            ? 'bg-slate-200 text-slate-900'
                            : displayRank === 3
                              ? 'bg-amber-200 text-amber-950'
                              : 'bg-white border border-slate-200 text-slate-700'
                      }`}
                    >
                      {displayRank}
                    </span>
                    <span className="text-xs font-black truncate">
                      {shortName} {entry.isMe ? '(Tú)' : ''}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-black text-sky-950 shrink-0 ml-2">{entry.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

interface VocabTrophiesWidgetProps {
  trophies: VocabTrophy[];
}

export const VocabTrophiesWidget = ({ trophies }: VocabTrophiesWidgetProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const unlockedCount = trophies.filter((t) => t.unlocked).length;

  return (
    <div className="bg-white border border-sky-200/80 px-3.5 py-2.5 rounded-xl shadow-[0_6px_20px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden">
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        onClick={() => setIsExpanded((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsExpanded((prev) => !prev);
          }
        }}
        className="flex items-center justify-between gap-2 cursor-pointer select-none"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Award size={14} className="text-[#D4AF37] shrink-0" />
          <h3 className="font-black uppercase tracking-tight text-sky-950 truncate" style={{ fontSize: '12.5px' }}>
            Trofeos de Vocabulario
          </h3>
          <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 border border-sky-200 shrink-0 font-mono">
            {unlockedCount}/100
          </span>
        </div>

        <span className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 shrink-0" aria-hidden="true">
          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </span>
      </div>

      {isExpanded && (
        <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 space-y-2">
          <p className="text-[11px] font-medium text-black leading-snug">
            Completa lecciones y mantén tu racha activa.
          </p>

          <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1 custom-scrollbar">
            {trophies.map((badge, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-2 rounded-lg border ${
                  badge.unlocked
                    ? 'border-[#D4AF37]/50 bg-[#D4AF37]/10 text-black'
                    : 'border-slate-200 bg-white text-black'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {badge.icon === 'Crown' && <Crown size={12} className={badge.unlocked ? 'text-[#D4AF37]' : 'text-black'} />}
                  {badge.icon === 'Flame' && <Flame size={12} className={badge.unlocked ? 'text-[#D4AF37]' : 'text-black'} />}
                  {badge.icon === 'Award' && <Award size={12} className={badge.unlocked ? 'text-[#D4AF37]' : 'text-black'} />}
                  {badge.icon === 'Sparkles' && <Sparkles size={12} className={badge.unlocked ? 'text-[#D4AF37]' : 'text-black'} />}

                  <div className="text-left min-w-0">
                    <p className="text-xs font-black leading-tight truncate">{badge.title}</p>
                    <p className="text-[10px] font-semibold text-black mt-0.5 leading-tight">{badge.desc}</p>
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
};
