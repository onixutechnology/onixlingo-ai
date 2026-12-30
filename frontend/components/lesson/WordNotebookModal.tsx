'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X, Volume2, NotebookPen, NotebookText, Plus, Search, Check,
  BookOpen, Star, MessageSquare, Eye, Languages, Loader2
} from 'lucide-react';
import {
  translateLive,
  getReturnToOriginalLabel,
  MAX_TRANSLATIONS_PER_LESSON,
} from '@/lib/translateClient';
import {
  getRegisteredWords,
  recordPracticedWords,
  saveWordNote,
  saveWordTranslation,
  toggleWordStar,
  getLessonNotebookNote,
  saveLessonNotebookNote,
  normalizeLangCode,
  type RegisteredWord,
} from '@/lib/wordRegistry';

interface WordNotebookModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeLanguage: string;
  lessonId: string;
  lessonTitle?: string;
  lessonLevel?: string;
  lessonStages?: any[];
  initialFocusWordKey?: string | null;
  translationsUsed?: number;
  maxTranslations?: number;
  onConsumeTranslation?: () => boolean;
  onWordsUpdated?: (words: RegisteredWord[]) => void;
  onSpeak?: (text: string) => void;
}

const LANG_LABEL: Record<string, string> = {
  en: 'Inglés',
  fr: 'Francés',
  zh: 'Chino Mandarín',
};

type NotebookTab = 'words' | 'notes' | 'theory' | 'review' | 'phrases';

export default function WordNotebookModal({
  isOpen,
  onClose,
  activeLanguage,
  lessonId,
  lessonTitle,
  lessonLevel,
  lessonStages = [],
  initialFocusWordKey,
  translationsUsed = 0,
  maxTranslations = MAX_TRANSLATIONS_PER_LESSON,
  onConsumeTranslation,
  onWordsUpdated,
  onSpeak,
}: WordNotebookModalProps) {
  const normLang = normalizeLangCode(activeLanguage);
  const [activeTab, setActiveTab] = useState<NotebookTab>('words');
  const [words, setWords] = useState<RegisteredWord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newWord, setNewWord] = useState('');
  const [newNote, setNewNote] = useState('');
  const [generalNote, setGeneralNote] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [activeTranslations, setActiveTranslations] = useState<Record<string, string>>({});
  const [translationErrorKey, setTranslationErrorKey] = useState<string | null>(null);
  const [translatingKey, setTranslatingKey] = useState<string | null>(null);
  const savedTimerRef = useRef<number | null>(null);

  const translationsRemaining = Math.max(0, maxTranslations - translationsUsed);

  useEffect(() => {
    if (!isOpen) {
      // Al salir de la libreta, limpiamos las traducciones activas y regresa todo al idioma original
      setActiveTranslations({});
      setTranslationErrorKey(null);
      setTranslatingKey(null);
      return;
    }
    setWords(getRegisteredWords(normLang));
    setGeneralNote(getLessonNotebookNote(lessonId, normLang));
    setActiveTranslations({});
    setTranslationErrorKey(null);
    if (initialFocusWordKey) {
      setActiveTab('words');
    }
  }, [isOpen, normLang, lessonId, initialFocusWordKey]);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) window.clearTimeout(savedTimerRef.current);
    };
  }, []);

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? words.filter(
          (w) =>
            w.word.toLowerCase().includes(q) ||
            (w.translation && w.translation.toLowerCase().includes(q)) ||
            (w.note && w.note.toLowerCase().includes(q))
        )
      : words;

    if (!initialFocusWordKey) return list;
    const focused = list.find((w) => w.key === initialFocusWordKey);
    if (!focused) return list;
    return [focused, ...list.filter((w) => w.key !== initialFocusWordKey)];
  }, [words, searchQuery, initialFocusWordKey]);

  // Sección 1 nueva: Resumen Teórico de la lección actual
  const theorySlides = useMemo(() => {
    const slides: Array<{ stageTitle: string; text: string }> = [];
    for (const st of lessonStages) {
      if ((st.type === 'lecture' || st.type === 'theory') && Array.isArray(st.parts)) {
        for (const p of st.parts) {
          if (p?.visual) {
            slides.push({ stageTitle: st.title || 'Explicación Teórica', text: p.visual });
          }
        }
      }
    }
    return slides;
  }, [lessonStages]);

  // Sección 2 nueva: Palabras marcadas o con errores para Repaso / Flashcards
  const reviewWords = useMemo(
    () => words.filter((w) => Boolean(w.starred) || (w.mistakes || 0) > 0),
    [words]
  );

  // Sección 3 nueva: Frases reales de contexto extraídas de la lección
  const contextPhrases = useMemo(() => {
    const items: Array<{ sentence: string; explanation?: string; tag: string }> = [];
    const seen = new Set<string>();
    for (const st of lessonStages) {
      const qs = Array.isArray(st.questions) ? st.questions : [];
      for (const q of qs) {
        let sentence = '';
        if (q.tts_text) {
          sentence = q.tts_text.trim();
        } else if (q.question && q.correct_answer && q.question.includes('____')) {
          sentence = q.question.replace(/_{2,}/g, q.correct_answer).trim();
        } else if (Array.isArray(q.correct_order) && q.correct_order.length > 0) {
          sentence = q.correct_order.join(' ').trim();
        }
        if (sentence && !seen.has(sentence.toLowerCase())) {
          seen.add(sentence.toLowerCase());
          items.push({
            sentence,
            explanation: q.explanation,
            tag: st.title || 'Ejemplo',
          });
        }
        if (items.length >= 16) return items;
      }
    }
    return items;
  }, [lessonStages]);

  if (!isOpen) return null;

  const triggerSavedIndicator = () => {
    setSavedNotice(true);
    if (savedTimerRef.current) window.clearTimeout(savedTimerRef.current);
    savedTimerRef.current = window.setTimeout(() => setSavedNotice(false), 1200);
  };

  const handleAddManualWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim()) return;
    recordPracticedWords(
      [
        {
          word: newWord.trim(),
          translation: newNote.trim() || undefined,
          lang: normLang,
          level: lessonLevel,
          lessonId,
          lessonTitle,
        },
      ],
      { allowLongerManual: true }
    );
    const updated = getRegisteredWords(normLang);
    setWords(updated);
    onWordsUpdated?.(updated);
    setNewWord('');
    setNewNote('');
    triggerSavedIndicator();
  };

  const handleWordNoteChange = (wordKey: string, val: string) => {
    const updated = saveWordNote(wordKey, val, normLang);
    setWords(updated);
    onWordsUpdated?.(updated);
    triggerSavedIndicator();
  };

  const handleWordTranslationChange = (wordKey: string, val: string) => {
    const updated = saveWordTranslation(wordKey, val, normLang);
    setWords(updated);
    onWordsUpdated?.(updated);
    triggerSavedIndicator();
  };

  const handleTranslateAndSaveWord = async (wordItem: RegisteredWord) => {
    setTranslationErrorKey(null);
    if (translationsRemaining <= 0) {
      setTranslationErrorKey(wordItem.key);
      return;
    }
    setTranslatingKey(wordItem.key);
    const translated = await translateLive(wordItem.word, normLang, 'es');
    setTranslatingKey(null);
    if (translated) {
      const allowed = onConsumeTranslation ? onConsumeTranslation() : true;
      if (allowed) {
        handleWordTranslationChange(wordItem.key, translated);
      } else {
        setTranslationErrorKey(wordItem.key);
      }
    } else {
      setTranslationErrorKey(wordItem.key);
    }
  };

  const handleToggleStar = (wordKey: string, forceState?: boolean) => {
    const updated = toggleWordStar(wordKey, normLang, forceState);
    setWords(updated);
    onWordsUpdated?.(updated);
    triggerSavedIndicator();
  };

  const handleGeneralNoteChange = (val: string) => {
    setGeneralNote(val);
    saveLessonNotebookNote(lessonId, normLang, val);
    triggerSavedIndicator();
  };

  const handleCloseModal = () => {
    setActiveTranslations({});
    setTranslationErrorKey(null);
    setTranslatingKey(null);
    onClose();
  };

  const handleToggleItemTranslation = async (key: string, textToTranslate: string) => {
    setTranslationErrorKey(null);

    if (activeTranslations[key]) {
      setActiveTranslations((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      return;
    }

    if (translationsRemaining <= 0) {
      setTranslationErrorKey(key);
      return;
    }

    setTranslatingKey(key);
    const translated = await translateLive(textToTranslate, normLang, 'es');
    setTranslatingKey(null);

    if (translated) {
      const allowed = onConsumeTranslation ? onConsumeTranslation() : true;
      if (allowed) {
        setActiveTranslations((prev) => ({ ...prev, [key]: translated }));
      } else {
        setTranslationErrorKey(key);
      }
    } else {
      setTranslationErrorKey(key);
    }
  };

  const returnToOriginalLabel = getReturnToOriginalLabel(normLang);

  const tabs: Array<{ id: NotebookTab; label: string; icon: React.ReactNode; count?: number }> = [
    { id: 'words', label: 'Palabras', icon: <NotebookPen size={11} className="text-amber-700 shrink-0" />, count: words.length },
    { id: 'notes', label: 'Apuntes', icon: <NotebookText size={11} className="text-blue-700 shrink-0" /> },
    { id: 'theory', label: 'Teoría', icon: <BookOpen size={11} className="text-emerald-700 shrink-0" /> },
    { id: 'review', label: 'Repaso', icon: <Star size={11} className="text-amber-600 shrink-0" />, count: reviewWords.length },
    { id: 'phrases', label: 'Frases', icon: <MessageSquare size={11} className="text-indigo-700 shrink-0" /> },
  ];

  return (
    <div
      onClick={handleCloseModal}
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-start justify-center pt-[7vh] px-1.5 pb-4 sm:pt-[7vh] sm:px-3"
    >
      {/* CONTENEDOR CON FORMA DE LIBRETA ESPIRAL REFINADA (~30% MÁS AMPLIA Y ACOTADA AL VIEWPORT) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl h-[80vh] sm:h-[82vh] max-h-[86vh] flex rounded-r-xl rounded-l-md overflow-hidden shadow-2xl border border-slate-300/90 bg-[#FFFDF7]"
      >
        {/* ESPIRAL METÁLICA LATERAL */}
        <div className="w-5 sm:w-6 shrink-0 bg-gradient-to-b from-slate-200 via-slate-100 to-slate-200 flex flex-col items-center justify-evenly py-3 border-r border-slate-300/80 select-none relative">
          {Array.from({ length: 17 }).map((_, idx) => (
            <div key={idx} className="relative flex items-center w-full justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-700/25 border border-slate-400/50" />
              <div className="absolute -right-1.5 w-4 h-[3px] rounded-full bg-gradient-to-r from-slate-500 via-white to-slate-400 border border-slate-500/60 shadow-2xs" />
            </div>
          ))}
        </div>

        {/* LÍNEA DE MARGEN ROJA + HOJA */}
        <div className="flex-1 min-w-0 min-h-0 flex flex-col border-l border-rose-300/75 bg-[#FFFDF7]">
          {/* ENCABEZADO COMPACTO */}
          <div className="shrink-0 px-3 py-2 border-b border-amber-200/70 bg-[#FBF6E9] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-md bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0">
                <NotebookPen size={13} />
              </div>
              <div className="min-w-0">
                <h3 className="text-[12px] sm:text-[13px] font-black text-slate-900 leading-tight truncate">
                  Libreta de Palabras y Apuntes
                </h3>
                <p className="text-[9.5px] font-bold text-slate-600 leading-tight truncate">
                  {LANG_LABEL[normLang]} {lessonTitle ? `· ${lessonTitle}` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {savedNotice && (
                <span className="inline-flex items-center gap-0.5 text-[9px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                  <Check size={9} /> Guardado
                </span>
              )}
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-1 rounded-md border border-amber-200 bg-white hover:bg-amber-50 text-slate-800 transition-colors"
                aria-label="Cerrar libreta"
              >
                <X size={13} />
              </button>
            </div>
          </div>

          {/* 5 PESTAÑAS ÚTILES EN UNA SOLA FILA */}
          <div className="shrink-0 px-2 sm:px-3 py-1.5 bg-[#FBF6E9]/55 border-b border-amber-200/60">
            <div className="grid grid-cols-5 bg-amber-100/70 p-0.5 rounded-lg border border-amber-200/80 gap-0.5">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id !== 'phrases' && tab.id !== 'theory') {
                        setActiveTranslations({});
                        setTranslationErrorKey(null);
                      }
                      setActiveTab(tab.id);
                    }}
                    className={`px-1 py-1.5 rounded-md text-[9.5px] sm:text-[10.5px] font-black transition-all flex items-center justify-center gap-1 min-w-0 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-2xs border border-amber-200'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    {tab.icon}
                    <span className="truncate">{tab.label}</span>
                    {typeof tab.count === 'number' && tab.count > 0 && (
                      <span className="hidden sm:inline text-[9px] font-mono text-slate-500">
                        ({tab.count})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CUERPO RAYADO COMPACTO CON SCROLL ACOTADO */}
          <div
            className="flex-1 min-h-0 overflow-y-auto px-3 py-2.5 space-y-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-amber-50/70 [&::-webkit-scrollbar-thumb]:bg-amber-400/80 [&::-webkit-scrollbar-thumb]:rounded-full"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#f59e0b #fffbeb',
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent, transparent 21px, rgba(148, 163, 184, 0.15) 22px)',
            }}
          >
            {/* 1. PALABRAS */}
            {activeTab === 'words' && (
              <>
                <form
                  onSubmit={handleAddManualWord}
                  className="bg-white/95 border border-amber-200/90 rounded-lg p-2 shadow-2xs space-y-1.5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5">
                    <input
                      type="text"
                      value={newWord}
                      onChange={(e) => setNewWord(e.target.value)}
                      placeholder="Nueva palabra o frase..."
                      className="sm:col-span-5 px-2 py-1 text-[11px] font-bold text-slate-900 bg-slate-50/80 border border-slate-200 rounded-md outline-none focus:border-amber-500 focus:bg-white"
                    />
                    <input
                      type="text"
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Traducción (opcional)..."
                      className="sm:col-span-5 px-2 py-1 text-[11px] font-medium text-slate-800 bg-slate-50/80 border border-slate-200 rounded-md outline-none focus:border-amber-500 focus:bg-white"
                    />
                    <button
                      type="submit"
                      disabled={!newWord.trim()}
                      className="sm:col-span-2 px-2.5 py-1 rounded-md bg-amber-400 hover:bg-amber-500 disabled:opacity-50 border border-amber-500 text-black text-[10.5px] font-black flex items-center justify-center gap-1 transition-colors"
                    >
                      <Plus size={11} />
                      <span>Anotar</span>
                    </button>
                  </div>
                </form>

                {words.length > 4 && (
                  <div className="relative">
                    <Search size={11} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar palabra o apunte..."
                      className="w-full pl-7 pr-2.5 py-1 text-[11px] font-medium text-slate-900 bg-white/95 border border-slate-200 rounded-md outline-none focus:border-blue-500"
                    />
                  </div>
                )}

                {filteredWords.length > 0 ? (
                  <div className="space-y-1.5">
                    {filteredWords.map((w) => {
                      const isHighlighted = initialFocusWordKey === w.key;
                      return (
                        <div
                          key={w.key}
                          className={`p-2 rounded-lg border bg-white/95 shadow-2xs space-y-1.5 transition-colors ${
                            isHighlighted ? 'border-amber-400 ring-1 ring-amber-200' : 'border-slate-200/90'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                              <span className="text-[12px] font-black text-slate-900">{w.word}</span>
                              {w.translation && (
                                <span className="text-[10.5px] font-semibold text-indigo-700">· {w.translation}</span>
                              )}
                              <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800">
                                {w.level} · ×{w.uses}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={translatingKey === w.key || translationsRemaining <= 0}
                                onClick={() => handleTranslateAndSaveWord(w)}
                                className="inline-flex items-center gap-1 px-1.5 py-1 rounded-md bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-[9.5px] font-black transition-colors disabled:opacity-50"
                                title={translationsRemaining <= 0 ? 'Límite de 5 traducciones alcanzado' : 'Traducir y guardar en libreta'}
                              >
                                {translatingKey === w.key ? <Loader2 size={10} className="animate-spin" /> : <Languages size={10} />}
                                <span>{translatingKey === w.key ? '...' : 'Traducir'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleStar(w.key)}
                                className={`p-1 rounded-md border transition-colors ${
                                  w.starred
                                    ? 'bg-amber-50 border-amber-300 text-amber-600'
                                    : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-amber-600'
                                }`}
                                title={w.starred ? 'Quitar de Repaso' : 'Marcar para Repaso'}
                              >
                                <Star size={11} fill={w.starred ? 'currentColor' : 'none'} />
                              </button>
                              {onSpeak && (
                                <button
                                  type="button"
                                  onClick={() => onSpeak(w.word)}
                                  className="p-1 rounded-md bg-slate-100 hover:bg-blue-50 border border-slate-200 text-slate-800 transition-colors"
                                  title="Escuchar pronunciación"
                                >
                                  <Volume2 size={11} />
                                </button>
                              )}
                            </div>
                          </div>

                          {translationErrorKey === w.key && (
                            <p className="text-[9.5px] font-bold text-rose-700">
                              {translationsRemaining <= 0
                                ? 'Límite de 5 traducciones alcanzado en esta lección.'
                                : 'No se pudo traducir ahora. Puedes escribirla manualmente abajo.'}
                            </p>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            <input
                              type="text"
                              value={w.translation || ''}
                              onChange={(e) => handleWordTranslationChange(w.key, e.target.value)}
                              placeholder="Guardar traducción aquí..."
                              className="w-full px-2 py-1 text-[10.5px] font-semibold text-indigo-950 bg-indigo-50/40 border border-indigo-200/75 rounded-md outline-none focus:border-indigo-500 focus:bg-white placeholder:text-slate-400"
                            />
                            <input
                              type="text"
                              value={w.note || ''}
                              onChange={(e) => handleWordNoteChange(w.key, e.target.value)}
                              placeholder="Apunte, ejemplo o recordatorio..."
                              className="w-full px-2 py-1 text-[10.5px] font-medium text-slate-900 bg-[#FFFDF7] border border-amber-200/80 rounded-md outline-none focus:border-amber-500 placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 rounded-lg border border-dashed border-amber-300 bg-white/85 text-center space-y-1">
                    <p className="text-[11px] font-black text-slate-800">
                      Tu libreta de palabras está lista
                    </p>
                    <p className="text-[10px] font-medium text-slate-600">
                      Las palabras practicadas se anotarán automáticamente, o puedes agregar las tuyas arriba.
                    </p>
                  </div>
                )}
              </>
            )}

            {/* 2. HOJA DE APUNTES */}
            {activeTab === 'notes' && (
              <div className="flex flex-col h-full min-h-[340px]">
                <p className="text-[10px] font-bold text-slate-700 mb-1.5">
                  Apuntes libres ({lessonTitle || lessonId}) — guardado automático:
                </p>
                <textarea
                  value={generalNote}
                  onChange={(e) => handleGeneralNoteChange(e.target.value)}
                  placeholder="Escribe reglas, frases de ejemplo o recordatorios aquí..."
                  className="w-full flex-1 min-h-[320px] p-2.5 text-[12px] font-medium text-slate-900 bg-transparent border border-amber-200/80 rounded-lg outline-none focus:border-amber-500 resize-none leading-[22px]"
                />
              </div>
            )}

            {/* 3. RESUMEN TEÓRICO */}
            {activeTab === 'theory' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-slate-700">
                    Resumen teórico de la lección:
                  </span>
                  <span className={`text-[9px] font-black px-1.5 py-0.5 rounded border ${translationsRemaining > 0 ? 'bg-indigo-50 border-indigo-200 text-indigo-800' : 'bg-rose-50 border-rose-200 text-rose-700'}`}>
                    Traducciones: {translationsRemaining}/{maxTranslations}
                  </span>
                </div>
                {theorySlides.length > 0 ? (
                  theorySlides.map((slide, idx) => {
                    const key = `theory_${idx}`;
                    const translatedText = activeTranslations[key];
                    const isTranslated = Boolean(translatedText);
                    const isBusy = translatingKey === key;
                    const hasError = translationErrorKey === key;
                    return (
                      <div key={idx} className="p-2.5 rounded-lg border border-emerald-200/80 bg-white/95 shadow-2xs space-y-1.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800">
                            {slide.stageTitle} · Parte {idx + 1}
                          </span>
                          <div className="flex items-center gap-1">
                            {onSpeak && (
                              <button
                                type="button"
                                onClick={() => onSpeak(slide.text)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-[10px] font-black"
                              >
                                <Volume2 size={10} /> Escuchar
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={isBusy || (!isTranslated && translationsRemaining <= 0)}
                              onClick={() => handleToggleItemTranslation(key, slide.text)}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[9.5px] font-black transition-colors whitespace-nowrap disabled:opacity-50 ${
                                isTranslated
                                  ? 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900'
                                  : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-800'
                              }`}
                            >
                              {isBusy ? <Loader2 size={10} className="animate-spin" /> : <Languages size={10} />}
                              <span>{isBusy ? 'Traduciendo...' : isTranslated ? returnToOriginalLabel : 'Traducir'}</span>
                            </button>
                          </div>
                        </div>
                        {hasError && (
                          <p className="text-[9.5px] font-bold text-rose-700">
                            {translationsRemaining <= 0 ? 'Límite de 5 traducciones alcanzado en esta lección.' : 'No se pudo traducir ahora.'}
                          </p>
                        )}
                        <p className="text-[11.5px] font-medium text-slate-900 leading-relaxed whitespace-pre-line">
                          {isTranslated ? translatedText : slide.text}
                        </p>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-4 rounded-lg border border-dashed border-emerald-300 bg-white/85 text-center text-[11px] font-medium text-slate-600">
                    Esta lección es práctica directa; no incluye láminas de teoría previa.
                  </div>
                )}
              </div>
            )}

            {/* 4. REPASO RÁPIDO (ESTRELLAS Y ERRORES) */}
            {activeTab === 'review' && (
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-700">
                  Palabras marcadas con ★ o con errores recientes para practicar como tarjeta de memoria:
                </p>
                {reviewWords.length > 0 ? (
                  reviewWords.map((w) => {
                    const isRevealed = !!revealedKeys[w.key];
                    return (
                      <div key={w.key} className="p-2.5 rounded-lg border border-amber-200 bg-white/95 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                            <span className="text-[12.5px] font-black text-slate-900">{w.word}</span>
                            {(w.mistakes || 0) > 0 && (
                              <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-rose-50 border border-rose-200 text-rose-700">
                                {w.mistakes} {w.mistakes === 1 ? 'fallo' : 'fallos'}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            {onSpeak && (
                              <button
                                type="button"
                                onClick={() => onSpeak(w.word)}
                                className="p-1 rounded-md bg-slate-100 hover:bg-blue-50 border border-slate-200 text-slate-800"
                                title="Escuchar"
                              >
                                <Volume2 size={11} />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleToggleStar(w.key, false)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[9.5px] font-black"
                            >
                              <Check size={10} /> Dominada
                            </button>
                          </div>
                        </div>

                        {isRevealed ? (
                          <div className="p-2 rounded-md bg-[#FFFDF7] border border-amber-200/80 text-[11px] text-slate-800 flex items-center justify-between gap-2">
                            <span>
                              {w.note || w.translation || `Practicada en ${w.lessonTitle || w.lessonId} (${w.level})`}
                            </span>
                            <button
                              type="button"
                              onClick={() => setRevealedKeys((prev) => ({ ...prev, [w.key]: false }))}
                              className="text-[9.5px] font-black text-slate-500 hover:text-slate-800 shrink-0"
                            >
                              Ocultar
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setRevealedKeys((prev) => ({ ...prev, [w.key]: true }))}
                            className="w-full py-1.5 rounded-md bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-[10px] font-black flex items-center justify-center gap-1"
                          >
                            <Eye size={11} /> Mostrar significado / apunte
                          </button>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="p-4 rounded-lg border border-dashed border-amber-300 bg-white/85 text-center space-y-1">
                    <p className="text-[11px] font-black text-slate-800">Sin palabras pendientes de repaso</p>
                    <p className="text-[10px] font-medium text-slate-600">
                      Toca la estrella ★ en cualquier palabra de tu lista (o falla un ejercicio) para enviarla aquí.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* 5. FRASES CLAVE EN CONTEXTO */}
            {activeTab === 'phrases' && (
              <div className="flex flex-col gap-1.5 h-full min-h-0">
                <div className="flex items-center justify-between gap-2 shrink-0">
                  <p className="text-[10px] font-bold text-slate-700">
                    Oraciones reales de esta lección (desliza para ver más):
                  </p>
                  <span className={`text-[9px] font-black px-1.5 py-0.5 rounded border shrink-0 ${translationsRemaining > 0 ? 'bg-indigo-50 border-indigo-200 text-indigo-800' : 'bg-rose-50 border-rose-200 text-rose-700'}`}>
                    {translationsRemaining}/{maxTranslations} trad.
                  </span>
                </div>
                {contextPhrases.length > 0 ? (
                  <div
                    className="flex-1 min-h-0 overflow-y-auto pr-1.5 space-y-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-amber-50/70 [&::-webkit-scrollbar-thumb]:bg-amber-400/85 [&::-webkit-scrollbar-thumb]:rounded-full"
                    style={{ scrollbarWidth: 'thin', scrollbarColor: '#f59e0b #fffbeb' }}
                  >
                    {contextPhrases.slice(0, 10).map((item, idx) => {
                      const key = `phrase_${idx}`;
                      const translatedText = activeTranslations[key];
                      const isTranslated = Boolean(translatedText);
                      const isBusy = translatingKey === key;
                      const hasError = translationErrorKey === key;
                      const displayedText = isTranslated ? translatedText : item.sentence;

                      return (
                        <div key={idx} className="p-2 rounded-lg border border-indigo-200/75 bg-white/95 shadow-2xs space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              {isTranslated && (
                                <span className="inline-block text-[8.5px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded mb-1">
                                  Traducción · Español
                                </span>
                              )}
                              <p className={`text-[11.5px] font-bold leading-snug ${isTranslated ? 'text-emerald-950' : 'text-slate-900'}`}>
                                {displayedText}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              {onSpeak && (
                                <button
                                  type="button"
                                  onClick={() => onSpeak(item.sentence)}
                                  className="p-1 rounded-md bg-slate-100 hover:bg-blue-50 border border-slate-200 text-slate-800"
                                  title="Escuchar oración"
                                >
                                  <Volume2 size={11} />
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={isBusy || (!isTranslated && translationsRemaining <= 0)}
                                onClick={() => handleToggleItemTranslation(key, item.sentence)}
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[9.5px] font-black transition-colors whitespace-nowrap disabled:opacity-50 ${
                                  isTranslated
                                    ? 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900'
                                    : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-800'
                                }`}
                                title={
                                  isTranslated
                                    ? returnToOriginalLabel
                                    : translationsRemaining <= 0
                                      ? 'Límite de 5 traducciones alcanzado en esta lección'
                                      : 'Traducir al español'
                                }
                              >
                                {isBusy ? <Loader2 size={10} className="animate-spin" /> : <Languages size={10} />}
                                <span>
                                  {isBusy
                                    ? 'Traduciendo...'
                                    : isTranslated
                                      ? returnToOriginalLabel
                                      : translationsRemaining <= 0
                                        ? 'Límite 5/5'
                                        : 'Traducir'}
                                </span>
                              </button>
                            </div>
                          </div>
                          {hasError && (
                            <p className="text-[9.5px] font-bold text-rose-700">
                              {translationsRemaining <= 0
                                ? 'Alcanzaste el límite de 5 traducciones para esta lección.'
                                : 'No se pudo traducir en este momento. Intenta nuevamente.'}
                            </p>
                          )}
                          {item.explanation && (
                            <p className="text-[10px] font-medium text-slate-600 leading-snug">
                              {item.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 rounded-lg border border-dashed border-indigo-300 bg-white/85 text-center text-[11px] font-medium text-slate-600">
                    No hay oraciones contextuales disponibles en esta lección.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
