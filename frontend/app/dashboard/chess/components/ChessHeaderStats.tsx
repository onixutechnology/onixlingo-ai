'use client';

import { useState } from 'react';
import { Trophy, Target, Flame, Crown, Zap, Shield, Layers, Swords, Info, X } from 'lucide-react';

interface ChessHeaderStatsProps {
  user: any;
  stats: {
    tacticalElo: number;
    arenaElo: number;
    puzzlesSolved: number;
    streakDays?: number;
    xp?: number;
    winRate?: number | null;
    accuracy?: number | null;
  };
}

export const ChessHeaderStats = ({ user, stats }: ChessHeaderStatsProps) => {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const arenaElo = user?.chess_elo ?? stats.arenaElo;
  const tacticalElo = user?.chess_tactical_elo ?? stats.tacticalElo;
  const rankLabel =
    arenaElo >= 2350
      ? 'IM / GM'
      : arenaElo >= 2200
        ? 'Maestro FIDE'
        : arenaElo >= 2000
          ? 'Maestro Nacional'
          : arenaElo >= 1800
            ? 'Experto'
            : arenaElo >= 1600
              ? 'Categoría B'
              : arenaElo >= 1400
                ? 'Club'
                : 'Asociado';

  const items = [
    {
      label: 'ELO Táctico',
      value: tacticalElo,
      desc: 'Problemas de táctica',
      detail: 'Mide tu nivel resolviendo problemas tácticos. Inicia en 800 y sube según tu desempeño en cada ejercicio.',
      formula: `Base inicial 800 → Valor actual en tu cuenta: ${tacticalElo}`,
      Icon: Trophy,
      color: 'text-[#B45309]',
      bg: 'bg-[#D4AF37]/15',
    },
    {
      label: 'ELO Arena',
      value: arenaElo,
      desc: 'Combate en vivo',
      detail: 'Mide tu nivel competitivo en la Arena PvP. Inicia en 1200 y se ajusta tras cada partida según el rival.',
      formula: `Base inicial 1200 → Valor actual en tu cuenta: ${arenaElo}`,
      Icon: Swords,
      color: 'text-blue-700',
      bg: 'bg-blue-100',
    },
    {
      label: 'Resueltos',
      value: stats.puzzlesSolved,
      desc: 'De 3,000 ejercicios',
      detail: 'Conteo total de ejercicios completados exitosamente en los 10 bloques (3,000 lecciones totales).',
      formula: `Completados en BD: ${stats.puzzlesSolved} de 3,000`,
      Icon: Target,
      color: 'text-emerald-700',
      bg: 'bg-emerald-100',
    },
    {
      label: 'Racha Activa',
      value: `${stats.streakDays ?? 0} ${(stats.streakDays ?? 0) === 1 ? 'Día' : 'Días'}`,
      desc: 'Días entrenando',
      detail: 'Días consecutivos de práctica en ajedrez registrados en tu cuenta.',
      formula: `streak_days actual en tu perfil: ${stats.streakDays ?? 0}`,
      Icon: Flame,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
    },
    {
      label: 'Rango',
      value: rankLabel,
      desc: 'Categoría Arena',
      detail: 'Clasificación real según tu ELO Arena: Asociado (<1400), Club (1400+), Categoría B (1600+), Experto (1800+), Maestro Nacional (2000+), Maestro FIDE (2200+) e IM/GM (2350+).',
      formula: `ELO Arena (${arenaElo}) → Categoría: ${rankLabel}`,
      Icon: Crown,
      color: 'text-[#B45309]',
      bg: 'bg-[#D4AF37]/15',
    },
    {
      label: 'Puntos XP',
      value: stats.xp ?? stats.puzzlesSolved * 15,
      desc: 'Experiencia en ajedrez',
      detail: 'Experiencia real acumulada en ajedrez (15 XP por cada lección o puzzle completado).',
      formula: `${stats.puzzlesSolved} resueltos × 15 XP = ${stats.xp ?? stats.puzzlesSolved * 15} XP`,
      Icon: Zap,
      color: 'text-sky-700',
      bg: 'bg-sky-100',
    },
    {
      label: 'Win Rate',
      value: stats.winRate !== null && stats.winRate !== undefined ? `${stats.winRate}%` : '—',
      desc: 'Efectividad PvP',
      detail: 'Porcentaje real de partidas ganadas o empatadas frente al total de encuentros en la Arena.',
      formula: stats.winRate !== null && stats.winRate !== undefined
        ? `(Victorias + Empates) ÷ Partidas PvP completadas × 100 = ${stats.winRate}%`
        : 'Sin partidas PvP completadas todavía en ChessMatch',
      Icon: Shield,
      color: 'text-rose-700',
      bg: 'bg-rose-100',
    },
    {
      label: 'Precisión',
      value: stats.accuracy !== null && stats.accuracy !== undefined && stats.puzzlesSolved > 0 ? `${stats.accuracy}%` : '—',
      desc: 'Efectividad táctica',
      detail: 'Porcentaje real de ejercicios completados respecto a tus intentos registrados en la base de datos.',
      formula: stats.puzzlesSolved > 0 && stats.accuracy !== null && stats.accuracy !== undefined
        ? `${stats.puzzlesSolved} completados ÷ total de intentos × 100 = ${stats.accuracy}%`
        : 'Completa o recarga el progreso para calcular completados ÷ intentos',
      Icon: Layers,
      color: 'text-purple-700',
      bg: 'bg-purple-100',
    },
  ];

  const activeItem = items.find((i) => i.label === selectedLabel) || null;

  return (
    <div className="w-full mt-2 space-y-2">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
        {items.map(({ label, value, desc, Icon, color, bg }) => {
          const isSelected = selectedLabel === label;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setSelectedLabel(isSelected ? null : label)}
              className={`text-left border p-2.5 rounded-xl flex flex-col justify-between transition-all cursor-pointer ${
                isSelected
                  ? 'bg-amber-50/60 border-[#D4AF37] shadow-sm'
                  : 'bg-slate-50/90 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5 w-full">
                <span className="font-black text-base sm:text-lg text-black leading-none font-mono truncate">
                  {value}
                </span>
                <span className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${bg} ${color}`}>
                  <Icon size={13} />
                </span>
              </div>
              <div className="mt-1.5">
                <p className="text-[10px] text-black font-black uppercase tracking-wider leading-tight">
                  {label}
                </p>
                <p className="text-[9.5px] text-slate-700 font-medium leading-tight mt-0.5 truncate">
                  {desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div className="bg-white border border-[#D4AF37]/50 rounded-xl px-3 py-2.5 flex items-start justify-between gap-2 shadow-sm">
          <div className="flex items-start gap-2 min-w-0">
            <Info size={14} className="text-[#B45309] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-wider text-black leading-tight">
                {activeItem.label} · {activeItem.value}
              </p>
              <p className="text-[11px] font-medium text-black leading-snug mt-0.5">
                {activeItem.detail}
              </p>
              <p className="text-[10.5px] font-mono font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-2 py-1 mt-1.5 inline-block">
                Cálculo: {activeItem.formula}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSelectedLabel(null)}
            aria-label="Cerrar explicación"
            className="p-1 rounded-lg text-slate-500 hover:text-black hover:bg-slate-100 shrink-0"
          >
            <X size={13} />
          </button>
        </div>
      )}
    </div>
  );
};
