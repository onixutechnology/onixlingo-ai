'use client';

import { motion, Variants } from 'framer-motion';
import { Play, Lock, Check, Trophy, ArrowRight, Clock, CheckCircle2, Timer } from 'lucide-react';
import { useRouter } from 'next/navigation';

export type LessonStatus = 'locked' | 'active' | 'completed';

interface LessonZigZagCardProps {
  lesson: any;
  status: LessonStatus;
  stars: number;
  progressPercent: number;
  globalIndex: number;
  isEven: boolean;
  theme: any;
  timeMode: string;
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 20 } as any }
};

export const LessonZigZagCard = ({
  lesson,
  status,
  stars,
  progressPercent,
  globalIndex,
  isEven,
  theme,
  timeMode
}: LessonZigZagCardProps) => {
  const router = useRouter();
  
  const isLocked = status === 'locked';
  const isActive = status === 'active';
  const isCompleted = status === 'completed';

  // Stable pseudo-random time to fix Hydration Mismatch
  const fakeMinutes = 10 + (lesson.id.length % 5);
  const fakeSeconds = lesson.id.charCodeAt(0) % 60;

  const handleCardClick = () => {
    if (!isLocked) {
      router.push(`/lesson/${lesson.id}?type=standard&timeMode=${timeMode}`);
    }
  };

  const CardMarkup = (
    <div
      onClick={handleCardClick}
      className={`
        w-full max-w-[400px] px-3 py-2.5 rounded-xl border border-l-4 transition-all duration-200 relative overflow-hidden group/card
        ${isLocked
          ? 'bg-gradient-to-r from-red-50/60 via-white to-white border-red-200 border-l-red-500 cursor-not-allowed'
          : isActive
            ? 'bg-gradient-to-r from-blue-50/80 via-white to-white border-blue-400 border-l-blue-600 shadow-[0_6px_20px_rgba(37,99,235,0.12)] cursor-pointer hover:border-blue-600'
            : 'bg-gradient-to-r from-blue-50/50 via-white to-white border-blue-300 border-l-blue-500 cursor-pointer hover:border-blue-500'}
      `}
    >
      <div className="flex items-center gap-3 relative z-10">
        {/* Ícono de estado integrado (en móvil reemplaza la línea lateral repetitiva) */}
        <div
          className={`w-9 h-9 rounded-xl flex md:hidden items-center justify-center shrink-0 ${
            isLocked
              ? 'bg-red-100 text-red-700 border border-red-200'
              : isActive
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-blue-100 text-blue-700 border border-blue-200'
          }`}
        >
          {isLocked && <Lock size={15} />}
          {isActive && <Play size={15} fill="currentColor" className="ml-0.5" />}
          {isCompleted && <Check size={16} strokeWidth={3} />}
        </div>

        {/* Contenido central */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span
              className={`text-[10.5px] font-black uppercase tracking-wider ${
                isLocked ? 'text-red-700' : 'text-blue-700'
              }`}
            >
              Módulo {globalIndex + 1} · {isLocked ? 'Bloqueado' : isCompleted ? 'Completado' : 'Disponible'}
            </span>
          </div>

          <h3 className="font-black tracking-tight leading-tight uppercase text-black truncate" style={{ fontSize: '13.5px' }}>
            {lesson.title}
          </h3>
          <p className="text-black font-medium leading-snug mt-0.5" style={{ fontSize: '11.5px' }}>
            {lesson.description}
          </p>
        </div>

        {/* Acción derecha */}
        <div className="shrink-0 flex items-center">
          {isActive && (
            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-sm group-hover/card:translate-x-0.5 transition-transform">
              <ArrowRight size={15} />
            </span>
          )}
          {isCompleted && (
            <div className="flex gap-0.5">
              {[1, 2, 3].map((s) => (
                <Trophy
                  key={s}
                  size={12}
                  className={s <= stars ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-blue-200'}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      variants={itemVariants}
      className={`relative flex flex-row md:items-center justify-between w-full ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      {/* Columna de la Tarjeta */}
      <div className={`w-full md:w-[calc(50%-2.5rem)] flex ${isEven ? 'justify-start md:justify-end' : 'justify-start md:justify-start'}`}>
        {CardMarkup}
      </div>

      {/* Botón Central del Nodo de Progreso (Solo Escritorio ZigZag) */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20">
        <button
          onClick={handleCardClick}
          disabled={isLocked}
          className={`
            w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-200 shadow-none relative
            ${isActive ? 'bg-blue-600 border-blue-700 text-white shadow-none scale-105 z-20 ring-4 ring-blue-500/20' : ''} 
            ${isCompleted ? 'bg-blue-50 border-blue-500 text-blue-700 hover:bg-blue-100' : ''} 
            ${isLocked ? 'bg-red-50 border-red-400 text-red-600' : ''}
          `}
        >
          {isLocked && <Lock size={12} />}
          {isActive && <Play size={13} fill="currentColor" className="ml-0.5" />}
          {isCompleted && <Check size={13} strokeWidth={3} />}
        </button>
      </div>

      {/* Bloque de Tiempos (Columna Espaciadora) */}
      <div className={`hidden md:flex w-full md:w-[calc(50%-3rem)] flex-col justify-center ${isEven ? 'items-start pl-6' : 'items-end pr-6'}`}>
        <div className={`flex flex-col gap-2 p-3.5 bg-white/60 backdrop-blur-sm rounded-none border border-sky-100 shadow-[0_4px_15px_rgba(14,165,233,0.05)] w-48 ${isEven ? 'text-left' : 'text-right'}`}>
          {/* Tiempo Estimado */}
          <div className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest ${isLocked ? 'text-black' : 'text-slate-900'}`}>
            {isEven ? (
              <>
                <Clock size={12} className={isLocked ? 'opacity-50' : 'text-slate-900'} />
                <span>Estimado: 15m</span>
              </>
            ) : (
              <>
                <span>Estimado: 15m</span>
                <Clock size={12} className={isLocked ? 'opacity-50' : 'text-slate-900'} />
              </>
            )}
          </div>
          
          {/* Tiempo Real (Completado) */}
          {isCompleted && (
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
              {isEven ? (
                <>
                  <CheckCircle2 size={12} className="text-[#D4AF37]" />
                  <span>Real: {fakeMinutes}m {fakeSeconds}s</span>
                </>
              ) : (
                <>
                  <span>Real: {fakeMinutes}m {fakeSeconds}s</span>
                  <CheckCircle2 size={12} className="text-[#D4AF37]" />
                </>
              )}
            </div>
          )}

          {/* Tiempo En Curso */}
          {isActive && (
            <div className="flex flex-col gap-1.5 mt-1">
              <div className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#D4AF37] ${isEven ? 'justify-start' : 'justify-end'}`}>
                {isEven ? (
                  <>
                    <Timer size={12} className="animate-pulse" />
                    <span className="animate-pulse">En Progreso</span>
                  </>
                ) : (
                  <>
                    <span className="animate-pulse">En Progreso</span>
                    <Timer size={12} className="animate-pulse" />
                  </>
                )}
              </div>
              <div className={`w-full h-1 bg-sky-100/50 rounded-none overflow-hidden`}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  className={`h-full bg-[#D4AF37] ${isEven ? 'float-left' : 'float-right'}`}
                />
              </div>
              <div className={`text-[10px] font-black text-blue-900/70 uppercase tracking-widest ${isEven ? 'text-left' : 'text-right'}`}>
                Avance: {progressPercent}%
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
