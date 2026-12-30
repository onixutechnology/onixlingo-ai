'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Lock, Play, Shield, Star, Clock } from 'lucide-react';
import { CHESS_LEVELS } from '../chess-data';
import { getChessLessonMinutes, getChessModuleAverageMinutes } from '@/data/lessonDurations';

interface ChessLevelAccordionProps {
  modules: any[];
  expandedLevel: number | null;
  setExpandedLevel: (id: number | null) => void;
  userTier: string;
  setShowUpgrade: (val: boolean) => void;
}

export const ChessLevelAccordion = ({
  modules,
  expandedLevel,
  setExpandedLevel,
  userTier,
  setShowUpgrade,
}: ChessLevelAccordionProps) => {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const calculateProgress = (lessons: any[]) => {
    if (!lessons || lessons.length === 0) return 0;
    const completed = lessons.filter((l: any) => l.completed).length;
    return Math.round((completed / lessons.length) * 100);
  };

  return (
    <div className="space-y-2">
      {CHESS_LEVELS.map((level) => {
        const isLevelExpanded = expandedLevel === level.id;
        const levelModules = modules.filter((m) => m.level === level.id);

        return (
          <div
            key={level.id}
            className="bg-white border border-sky-200/80 rounded-xl shadow-[0_4px_16px_rgba(14,165,233,0.06)] overflow-hidden transition-all"
          >
            {/* HEADER DEL NIVEL (~10% más compacto) */}
            <div
              onClick={() => setExpandedLevel(isLevelExpanded ? null : level.id)}
              className={`px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                isLevelExpanded ? 'bg-sky-50/70 border-b border-sky-200' : 'bg-white hover:bg-sky-50/40'
              }`}
            >
              <div className="min-w-0">
                <h3 className="font-black text-sky-950 leading-tight" style={{ fontSize: '12.5px' }}>
                  {level.title}
                </h3>
                <p className="text-[10.5px] font-medium text-black mt-0.5 leading-snug">
                  {level.desc}
                </p>
              </div>
              <ChevronDown
                size={14}
                className={`text-sky-900 shrink-0 transition-transform duration-200 ${
                  isLevelExpanded ? 'rotate-180' : ''
                }`}
              />
            </div>

            {/* LISTA DE MÓDULOS DENTRO DEL NIVEL */}
            {isLevelExpanded && (
              <div className="p-2.5 space-y-2 bg-slate-50/70">
                {levelModules.map((module) => {
                  const currentProgress = calculateProgress(module.lessons);
                  const isCompleted = currentProgress === 100;
                  const isModExpanded = !!expandedModules[module.id];

                  return (
                    <div
                      key={module.id}
                      className={`rounded-xl border border-l-4 overflow-hidden transition-all ${
                        module.locked
                          ? 'bg-gradient-to-r from-red-50/50 via-white to-white border-red-200 border-l-red-500'
                          : 'bg-gradient-to-r from-blue-50/60 via-white to-white border-blue-300 border-l-blue-600 shadow-sm'
                      }`}
                    >
                      {/* HEADER DEL MÓDULO */}
                      <div
                        onClick={() => {
                          if (module.locked) {
                            setShowUpgrade(true);
                          } else {
                            toggleModule(module.id);
                          }
                        }}
                        className="px-2.5 py-2 flex items-center gap-2.5 cursor-pointer"
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            module.locked
                              ? 'bg-red-100 text-red-700 border border-red-200'
                              : 'bg-blue-600 text-white shadow-sm'
                          }`}
                        >
                          {module.locked ? <Lock size={14} /> : <module.icon size={14} />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span
                                className={`text-[8.5px] font-black uppercase tracking-wider ${
                                  module.locked ? 'text-red-700' : 'text-blue-700'
                                }`}
                              >
                                {module.locked ? 'Bloqueado · PRO' : `${currentProgress}% Completado`}
                              </span>
                              <span className="inline-flex items-center gap-1 px-1 py-[1px] rounded bg-sky-50 border border-sky-200 text-[8px] font-bold text-slate-700 whitespace-nowrap">
                                <Clock size={8} className="text-blue-600" />
                                ~{getChessModuleAverageMinutes(module.lessons, level.id)} min/lec
                              </span>
                            </div>
                            {!module.locked && (
                              <ChevronDown
                                size={13}
                                className={`text-blue-800 transition-transform duration-200 ${
                                  isModExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            )}
                          </div>
                          <h4 className="font-black text-black leading-tight truncate" style={{ fontSize: '11.5px' }}>
                            {module.title}
                          </h4>
                          <p className="text-[10px] font-medium text-black leading-snug mt-0.5">
                            {module.desc}
                          </p>

                          {!module.locked && (
                            <div className="h-1 w-full bg-blue-100 rounded-full overflow-hidden mt-1.5">
                              <div
                                className={`h-full transition-all duration-700 ${
                                  isCompleted ? 'bg-[#D4AF37]' : 'bg-blue-600'
                                }`}
                                style={{ width: `${currentProgress}%` }}
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* LECCIONES DEL MÓDULO */}
                      {!module.locked && isModExpanded && (
                        <div className="bg-white border-t border-blue-200/70 max-h-[300px] overflow-y-auto divide-y divide-slate-100">
                          {module.lessons.map((lesson: any, idx: number) => {
                            const isLessonLocked = userTier === 'free' && module.id !== 'lvl1-mod1';

                            const rowContent = (
                              <div
                                className={`flex items-center justify-between px-3 py-2 transition-colors w-full ${
                                  isLessonLocked
                                    ? 'bg-red-50/35 cursor-not-allowed'
                                    : 'hover:bg-blue-50/60 cursor-pointer'
                                }`}
                                onClick={(e) => {
                                  if (isLessonLocked) {
                                    e.preventDefault();
                                    setShowUpgrade(true);
                                  }
                                }}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div
                                    className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-black shrink-0 ${
                                      lesson.completed
                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                        : isLessonLocked
                                          ? 'bg-red-100 text-red-700 border border-red-200'
                                          : 'bg-blue-100 text-blue-800 border border-blue-200'
                                    }`}
                                  >
                                    {lesson.completed ? (
                                      <Shield size={12} fill="currentColor" />
                                    ) : isLessonLocked ? (
                                      <Lock size={10} />
                                    ) : (
                                      idx + 1
                                    )}
                                  </div>
                                  <span
                                    className={`font-bold text-xs truncate ${
                                      lesson.completed ? 'text-slate-600 line-through' : 'text-black'
                                    }`}
                                  >
                                    {lesson.title}
                                  </span>
                                </div>

                                {lesson.completed ? (
                                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                    <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-slate-500 whitespace-nowrap">
                                      <Clock size={8} />
                                      ~{getChessLessonMinutes(lesson.id, level.id)}m
                                    </span>
                                    <div className="flex gap-0.5">
                                      {[1, 2, 3].map((star) => (
                                        <Star key={star} size={10} className="text-[#D4AF37]" fill="currentColor" />
                                      ))}
                                    </div>
                                  </div>
                                ) : isLessonLocked ? (
                                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                    <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-red-700 whitespace-nowrap">
                                      <Clock size={8} />
                                      ~{getChessLessonMinutes(lesson.id, level.id)}m
                                    </span>
                                    <span className="text-[9.5px] font-black uppercase text-red-700">
                                      Bloqueado
                                    </span>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-sky-50 border border-sky-200 text-[9px] font-bold text-slate-700 whitespace-nowrap">
                                      <Clock size={8} className="text-blue-600" />
                                      ~{getChessLessonMinutes(lesson.id, level.id)}m
                                    </span>
                                    <span className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                                      <Play size={10} fill="currentColor" />
                                    </span>
                                  </div>
                                )}
                              </div>
                            );

                            return isLessonLocked ? (
                              <div key={lesson.id}>{rowContent}</div>
                            ) : (
                              <Link
                                href={`/dashboard/chess/practice?lessonId=${lesson.id}`}
                                key={lesson.id}
                                className="block w-full"
                              >
                                {rowContent}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
