'use client';

import React, { useMemo } from 'react';
import { ChevronDown, Play, Check, Lock, Clock, Award } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getProLessonMinutes } from '@/data/lessonDurations';
import { isLevelCertificationLessonId } from '@/lib/certification';

interface ProLevelAccordionProps {
  currentCurriculum: any[];
  levelConfig: Record<string, any>;
  proProgress: any[];
  activeLanguage: string;
  expandedSection: string | null;
  toggleSection: (id: string) => void;
}

export const ProLevelAccordion = ({
  currentCurriculum,
  levelConfig,
  proProgress,
  activeLanguage,
  expandedSection,
  toggleSection
}: ProLevelAccordionProps) => {
  const router = useRouter();

  const { completedIds, activeIds } = useMemo(() => {
    const completed = new Set<string>();
    const active = new Set<string>();
    for (const p of proProgress) {
      if (p.language === activeLanguage || (!p.language && activeLanguage === 'en')) {
        if (p.status === 'completed') completed.add(p.lesson_id);
        else if (p.status === 'active') active.add(p.lesson_id);
      }
    }
    return { completedIds: completed, activeIds: active };
  }, [proProgress, activeLanguage]);

  return (
    <div className="flex flex-col gap-1.5">
      {currentCurriculum.map((section, sectionIndex) => {
        const cfg = levelConfig[section.level] || levelConfig['B1'];
        const isOpen = expandedSection === section.id;
        let completedCount = 0;
        let hasUnlockedLesson = sectionIndex === 0;
        for (const l of section.lessons) {
          if (completedIds.has(l.id)) {
            completedCount++;
            hasUnlockedLesson = true;
          } else if (activeIds.has(l.id) || l.id === 'pro-exec-b1-1' || l.id === 'pro-b1-1') {
            hasUnlockedLesson = true;
          }
        }
        const isGroupLocked = !hasUnlockedLesson;
        const progressPct = Math.round((completedCount / section.lessons.length) * 100);

        return (
          <div
            key={section.id}
            className={`rounded-xl border overflow-hidden transition-all duration-200 shadow-xs ${
              isGroupLocked
                ? 'border-red-200/90 bg-red-50/45'
                : isOpen
                  ? 'border-[#D4AF37]/60 bg-white/95'
                  : 'border-blue-200/90 bg-white/95 hover:border-blue-300'
            }`}
          >
            {/* ACCORDION HEADER (~20% más compacto y equilibrado) */}
            <button
              onClick={() => !isGroupLocked && toggleSection(section.id)}
              disabled={isGroupLocked}
              className={`w-full px-2.5 py-1.5 flex items-center justify-between transition-colors text-left gap-2 ${
                isGroupLocked ? 'cursor-not-allowed' : 'hover:bg-slate-50/70 cursor-pointer'
              }`}
            >
              <div className="flex items-start gap-2 min-w-0 flex-1">
                <div
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    isGroupLocked
                      ? 'bg-red-100 border-red-200 text-red-600'
                      : `${cfg.iconBg} ${cfg.border}`
                  }`}
                >
                  {isGroupLocked ? (
                    <Lock size={11} className="text-red-600" />
                  ) : (
                    <section.icon size={12} className={cfg.iconColor} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-[11.5px] sm:text-[12.5px] font-black text-black uppercase tracking-tight leading-snug">
                      {section.title}
                    </h3>
                    <span className={`px-1.5 py-[1px] rounded-full text-[8.5px] font-black uppercase tracking-wider border ${cfg.badge}`}>
                      {section.level}
                    </span>
                  </div>
                  <p className="text-[10px] text-black font-medium mt-0.5 leading-snug">{section.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                {isGroupLocked ? (
                  <span className="inline-flex items-center gap-1 px-1.5 py-[1px] rounded-full bg-red-100 border border-red-200 text-[8.5px] font-black text-red-700 uppercase">
                    <Lock size={9} /> Bloqueado
                  </span>
                ) : (
                  <>
                    <span className="px-1.5 py-[1px] rounded-full bg-blue-50 border border-blue-200 text-[9px] font-black text-blue-800">
                      {completedCount}/{section.lessons.length}
                    </span>
                    <ChevronDown
                      size={12}
                      className={`text-black transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </>
                )}
              </div>
            </button>

            {/* ACCORDION BODY */}
            {!isGroupLocked && isOpen && (
              <div className="overflow-hidden">
                <div className="px-2.5 pb-1 pt-1 bg-slate-50/60 border-t border-slate-100">
                  <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden mb-1">
                    <div
                      className={`h-full bg-gradient-to-r ${cfg.gradient} rounded-full transition-all duration-500`}
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
                <div className="px-2.5 pb-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1 bg-slate-50/60">
                  {section.lessons.map((lesson: any, idx: number) => {
                    const isCertExam = isLevelCertificationLessonId(lesson.id);
                    const prevLessonId = idx > 0 ? section.lessons[idx - 1]?.id : null;
                    const isCompleted = completedIds.has(lesson.id);
                    const isActive =
                      activeIds.has(lesson.id) ||
                      lesson.id === 'pro-exec-b1-1' ||
                      lesson.id === 'pro-b1-1' ||
                      (isCertExam && prevLessonId && completedIds.has(prevLessonId));
                    const isLocked = !isCompleted && !isActive;
                    const estimatedMinutes = getProLessonMinutes(lesson.id, activeLanguage, section.level);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => !isLocked && router.push(`/lesson/${lesson.id}?type=pro`)}
                        disabled={isLocked}
                        className={`flex items-center justify-between px-2 py-1.5 rounded-lg border transition-all text-left group/lesson
                          ${isLocked
                            ? 'border-red-200/80 bg-red-50/50 cursor-not-allowed'
                            : isCompleted
                              ? 'border-emerald-200 bg-emerald-50/70 cursor-pointer hover:bg-emerald-50'
                              : isCertExam
                                ? 'border-amber-400 bg-amber-50/80 hover:bg-amber-100/70 cursor-pointer'
                                : 'border-blue-200 bg-blue-50/70 hover:bg-blue-100/70 cursor-pointer'
                          }`}
                      >
                        <div className="flex items-center gap-1.5 min-w-0 flex-1">
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 text-[9.5px] font-black
                            ${isCompleted ? 'bg-emerald-100 text-emerald-700' : isLocked ? 'bg-red-100 text-red-600' : isCertExam ? 'bg-amber-200 text-amber-900' : 'bg-blue-100 text-blue-700'}`}>
                            {isCompleted
                              ? <Check size={10} />
                              : isLocked
                                ? <Lock size={9.5} />
                                : isCertExam
                                  ? <Award size={10} />
                                  : <span>{idx + 1}</span>
                            }
                          </div>
                          <span className={`text-[11px] font-bold tracking-tight leading-tight truncate
                            ${isLocked ? 'text-red-700' : isCompleted ? 'text-emerald-800' : isCertExam ? 'text-amber-950' : 'text-blue-900'}`}>
                            {lesson.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 ml-1.5">
                          <span
                            className={`inline-flex items-center gap-0.5 px-1 py-[1px] rounded border text-[8px] font-bold whitespace-nowrap ${
                              isLocked
                                ? 'bg-red-50/90 border-red-200 text-red-700'
                                : isCompleted
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                  : 'bg-white/90 border-blue-200 text-blue-800'
                            }`}
                          >
                            <Clock size={8} />
                            {estimatedMinutes}m
                          </span>
                          <Play
                            size={9}
                            className={`flex-shrink-0 transition-transform group-hover/lesson:translate-x-0.5
                              ${isLocked ? 'text-red-400' : isCompleted ? 'text-emerald-600' : 'text-blue-600'}`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
