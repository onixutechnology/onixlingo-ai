'use client';

import { useState } from 'react';
import { Trophy, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { CHESS_TROPHIES } from '../chess-trophies';

interface ChessLeaderboardWidgetProps {
  leaderboard: any[];
}

export const ChessLeaderboardWidget = ({ leaderboard }: ChessLeaderboardWidgetProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const myRankIndex = leaderboard.findIndex((item) => item.isMe);
  const myEntry = myRankIndex >= 0 ? leaderboard[myRankIndex] : null;
  const myPosition = myEntry?.rank ? `#${myEntry.rank}` : myRankIndex >= 0 ? `#${myRankIndex + 1}` : '#—';
  const myScore = myEntry?.count ?? '1200 ELO';

  return (
    <div className="bg-white border border-sky-200/80 px-2.5 py-1.5 rounded-lg shadow-[0_4px_14px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden">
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
        <div className="flex items-center gap-1.5 min-w-0">
          <Trophy size={13} className="text-[#D4AF37] shrink-0" />
          <h3 className="font-black uppercase tracking-tight text-sky-950 truncate" style={{ fontSize: '11.5px' }}>
            Ranking de la Arena
          </h3>
          <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-sky-50 text-sky-900 border border-sky-200 shrink-0 font-mono leading-none">
            {myPosition} · {myScore}
          </span>
        </div>

        <span className="w-5 h-5 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-100 shrink-0" aria-hidden="true">
          {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </span>
      </div>

      {isExpanded && (
        <div className="mt-2 pt-2 border-t border-slate-200/70 space-y-1.5">
          <div className="flex items-center justify-between">
            <p className="text-[9.5px] font-bold text-slate-700 leading-snug">
              Clasificación real por ELO PvP
            </p>
            <span className="text-[8.5px] font-black uppercase text-sky-800">
              {leaderboard.length} {leaderboard.length === 1 ? 'jugador' : 'jugadores'}
            </span>
          </div>
          <div className="space-y-1 max-h-[195px] overflow-y-auto pr-0.5 custom-scrollbar">
            {leaderboard.map((entry, idx) => {
              const displayRank = entry.rank ?? idx + 1;
              const shortName = entry.name ? String(entry.name).substring(0, 12) : 'Jugador';
              return (
                <div
                  key={`${entry.name}-${displayRank}-${idx}`}
                  className={`flex items-center justify-between px-2 py-1.5 rounded-lg border text-black ${
                    entry.isMe
                      ? 'border-amber-400 bg-amber-50/75 font-black'
                      : 'border-slate-200 bg-slate-50/60 font-bold'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center font-mono text-[9.5px] font-black shrink-0 ${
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
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-black leading-tight truncate">
                        {shortName} {entry.isMe ? '(Tú)' : ''}
                      </p>
                      <p className="text-[8.5px] font-semibold text-slate-600 leading-tight">
                        {entry.tierLabel || 'Asociado'}
                        {entry.matchesPlayed > 0 ? ` · ${entry.matchesPlayed} PvP` : ''}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-black text-sky-950 shrink-0 ml-2">
                    {entry.count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

interface ChessTrophiesWidgetProps {
  stats: any;
  user: any;
}

export const ChessTrophiesWidget = ({ stats, user }: ChessTrophiesWidgetProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const unlockedCount = CHESS_TROPHIES.filter((badge) => badge.condition(stats, user)).length;

  return (
    <div className="bg-white border border-sky-200/80 px-2.5 py-1.5 rounded-lg shadow-[0_4px_14px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden">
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
        <div className="flex items-center gap-1.5 min-w-0">
          <Award size={13} className="text-[#D4AF37] shrink-0" />
          <h3 className="font-black uppercase tracking-tight text-sky-950 truncate" style={{ fontSize: '11.5px' }}>
            Trofeos de Ajedrez
          </h3>
          <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-sky-50 text-sky-900 border border-sky-200 shrink-0 font-mono leading-none">
            {unlockedCount}/{CHESS_TROPHIES.length}
          </span>
        </div>

        <span className="w-5 h-5 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-100 shrink-0" aria-hidden="true">
          {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </span>
      </div>

      {isExpanded && (
        <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 space-y-2">
          <p className="text-[11px] font-medium text-black leading-snug">
            Conquista lecciones tácticas y PvP para desbloquear.
          </p>

          <div className="space-y-1.5 max-h-[200px] overflow-y-auto pr-1 custom-scrollbar">
            {CHESS_TROPHIES.map((badge, idx) => {
              const isUnlocked = badge.condition(stats, user);
              return (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-2 rounded-lg border ${
                    isUnlocked
                      ? 'border-[#D4AF37]/50 bg-[#D4AF37]/10 text-black'
                      : 'border-slate-200 bg-white text-black'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Award size={12} className={isUnlocked ? 'text-[#D4AF37]' : 'text-black'} />
                    <div className="text-left min-w-0">
                      <p className="text-xs font-black leading-tight truncate">{badge.title}</p>
                      <p className="text-[10px] font-semibold text-black mt-0.5 leading-tight">{badge.desc}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest shrink-0 ml-2">
                    {isUnlocked ? '✓' : '🔒'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
