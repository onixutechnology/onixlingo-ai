'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // 👈 Importante para animaciones suaves
import { Check, X, Zap, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUIStore } from '@/store/uiStore';

// --- CONFIGURACIÓN ---
const BATCH_SIZE = 6; // Número de parejas por ronda (12 cartas en total)

// --- TIPOS ---
interface VocabPair {
  id: string;
  en?: string;
  fr?: string;
  zh?: string;
  word?: string;
  es: string;
}

interface PairingDrillProps {
  stage: {
    title?: string;
    description?: string;
  };
  pairs: VocabPair[]; // Recibe TODAS las palabras
  targetLang?: string;
  isPro: boolean;
  onComplete: () => void;
  onError: () => void;
  onCorrect: () => void;
  initialCompletedIds?: string[];
  onProgressChange?: (completedIds: string[]) => void;
}

interface CardItem {
  id: string;      // ID único de la carta (ej: p_01_en)
  pairId: string;  // ID de la pareja (ej: p_01)
  text: string;
  type: 'en' | 'es';
  status: 'idle' | 'selected' | 'matched' | 'error';
}

export default function PairingDrill({ 
  stage, 
  pairs = [], // Default array vacío para evitar crash
  targetLang,
  isPro, 
  onComplete, 
  onError, 
  onCorrect,
  initialCompletedIds = [],
  onProgressChange
}: PairingDrillProps) {
  const { activeLanguage } = useUIStore();
  const langKey = (targetLang || activeLanguage || 'en') as 'en' | 'fr' | 'zh';
  
  // Etiqueta correcta: 'EN' | 'FR' | 'ZH' para la tarjeta objetivo y 'ES' para español
  const targetLabel = langKey === 'fr' ? 'FR' : langKey === 'zh' ? 'ZH' : 'EN';
  const spanishLabel = 'ES';
  
  // --- ESTADOS ---
  const [activeCards, setActiveCards] = useState<CardItem[]>([]);
  const [completedPairIds, setCompletedPairIds] = useState<Set<string>>(new Set(initialCompletedIds));
  const [selectedCards, setSelectedCards] = useState<CardItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // --- 1. LÓGICA DE LOTES (BATCHING) ---
  useEffect(() => {
    // Si no hay pares, no hacer nada
    if (!pairs || pairs.length === 0) return;

    // Si completamos todas las parejas disponibles -> FIN
    if (completedPairIds.size === pairs.length) {
      setTimeout(onComplete, 1000);
      return;
    }

    // Verificar si necesitamos cargar nuevas cartas
    // Criterio: No hay cartas O todas las visibles están matcheadas
    const allVisibleMatched = activeCards.length > 0 && activeCards.every(c => c.status === 'matched');
    
    if (activeCards.length === 0 || allVisibleMatched) {
      loadNextBatch();
    }
  }, [completedPairIds, pairs.length]);

  const loadNextBatch = () => {
    // 1. Filtrar las que faltan por hacer
    const remainingPairs = pairs.filter(p => !completedPairIds.has(p.id));
    
    if (remainingPairs.length === 0) return;

    // 2. Tomar las siguientes N parejas
    const nextBatch = remainingPairs.slice(0, BATCH_SIZE);

    // 3. Generar las cartas (Idioma objetivo EN/FR/ZH + ES)
    const newCards: CardItem[] = nextBatch.flatMap(pair => {
      const foreignText = pair[langKey] || pair.fr || pair.zh || pair.en || pair.word || '';
      return [
        { id: `${pair.id}_en`, pairId: pair.id, text: foreignText, type: 'en', status: 'idle' },
        { id: `${pair.id}_es`, pairId: pair.id, text: pair.es, type: 'es', status: 'idle' }
      ];
    });

    // 4. Barajar y setear (con pequeño delay para que la animación de salida termine)
    setTimeout(() => {
        setActiveCards(newCards.sort(() => Math.random() - 0.5));
    }, 300);
  };

  // --- 2. MANEJO DE CLICS ---
  const handleCardClick = (card: CardItem) => {
    if (isProcessing || card.status === 'matched' || card.status === 'selected') return;

    // A. Primera Selección
    if (selectedCards.length === 0) {
      updateCardStatus(card.id, 'selected');
      setSelectedCards([card]);
      return;
    }

    // B. Segunda Selección
    if (selectedCards.length === 1) {
      const firstCard = selectedCards[0];
      
      // Evitar clic en la misma carta
      if (firstCard.id === card.id) return;

      updateCardStatus(card.id, 'selected');
      setSelectedCards([...selectedCards, card]);
      setIsProcessing(true);

      // Verificar Match
      if (firstCard.pairId === card.pairId) {
        handleMatchSuccess(firstCard.id, card.id, firstCard.pairId);
      } else {
        handleMatchError(firstCard.id, card.id);
      }
    }
  };

  const updateCardStatus = (cardId: string, status: CardItem['status']) => {
    setActiveCards(prev => prev.map(c => c.id === cardId ? { ...c, status } : c));
  };

  // --- 3. EXITO Y ERROR ---
  const handleMatchSuccess = (id1: string, id2: string, pairId: string) => {
    onCorrect();
    // Efecto visual
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.6 }, colors: ['#4ade80', '#3b82f6'] });

    // Esperar un poco antes de marcar como matched (para que se vea la selección)
    setTimeout(() => {
      setActiveCards(prev => prev.map(c => 
        (c.id === id1 || c.id === id2) ? { ...c, status: 'matched' } : c
      ));
      setSelectedCards([]);
      setIsProcessing(false);
      
      // IMPORTANTE: Separamos el side-effect del actualizador de estado para evitar advertencias de React
      setCompletedPairIds(prev => new Set(prev).add(pairId));
    }, 500);
  };

  // Disparamos el onProgressChange solo cuando cambia la cantidad de parejas completadas
  const lastCompletedSize = useRef(completedPairIds.size);
  
  useEffect(() => {
    if (onProgressChange && completedPairIds.size > lastCompletedSize.current) {
      lastCompletedSize.current = completedPairIds.size;
      onProgressChange(Array.from(completedPairIds));
    }
  }, [completedPairIds, onProgressChange]);

  const handleMatchError = (id1: string, id2: string) => {
    onError();
    updateCardStatus(id1, 'error');
    updateCardStatus(id2, 'error');

    setTimeout(() => {
      // Resetear a idle
      setActiveCards(prev => prev.map(c => 
        (c.id === id1 || c.id === id2) ? { ...c, status: 'idle' } : c
      ));
      setSelectedCards([]);
      setIsProcessing(false);
    }, 1000);
  };

  // --- 4. ESTILOS DINÁMICOS 3D EJECUTIVO (AZUL Y VERDE SATINADO) ---
  const getCardClasses = (card: CardItem) => {
    const isSelected = card.status === 'selected';
    const isError = card.status === 'error';
    const isEs = card.type === 'es';

    const base =
      'group relative flex flex-col items-center justify-center p-2.5 sm:p-3.5 h-[88px] sm:h-[102px] md:h-[112px] rounded-2xl border transition-all duration-150 cursor-pointer select-none overflow-hidden font-bold';

    if (isError) {
      return `${base} bg-gradient-to-b from-[#fee2e2] via-[#fecaca] to-[#fca5a5] border-[#f87171] text-rose-950 translate-y-[2px] shadow-[0_3px_0_0_#dc2626,0_8px_16px_-4px_rgba(220,38,38,0.32),inset_0_1.5px_0_rgba(255,255,255,0.8)] animate-shake`;
    }

    if (isSelected) {
      if (isEs) {
        return `${base} bg-gradient-to-b from-[#10b981] via-[#059669] to-[#065f46] border-[#047857] text-white translate-y-[3px] ring-2 ring-amber-400 shadow-[0_2px_0_0_#022c22,0_8px_20px_-2px_rgba(5,150,105,0.5),inset_0_1.5px_0_rgba(255,255,255,0.4)]`;
      }
      return `${base} bg-gradient-to-b from-[#3b82f6] via-[#2563eb] to-[#1e3a8a] border-[#1d4ed8] text-white translate-y-[3px] ring-2 ring-amber-400 shadow-[0_2px_0_0_#172554,0_8px_20px_-2px_rgba(37,99,235,0.5),inset_0_1.5px_0_rgba(255,255,255,0.4)]`;
    }

    if (isEs) {
      return `${base} bg-gradient-to-b from-[#d1fae5] via-[#a7f3d0] to-[#6ee7b7] border-[#34d399] text-[#022c22] shadow-[0_5px_0_0_#047857,0_10px_18px_-5px_rgba(4,120,87,0.32),inset_0_1.5px_0_rgba(255,255,255,0.9)] hover:-translate-y-0.5 hover:border-[#10b981] hover:shadow-[0_6px_0_0_#065f46,0_14px_22px_-5px_rgba(4,120,87,0.4),inset_0_1.5px_0_rgba(255,255,255,0.95)] active:translate-y-[3px] active:shadow-[0_2px_0_0_#065f46]`;
    }

    return `${base} bg-gradient-to-b from-[#dbeafe] via-[#bfdbfe] to-[#93c5fd] border-[#60a5fa] text-[#0f172a] shadow-[0_5px_0_0_#1d4ed8,0_10px_18px_-5px_rgba(29,78,216,0.32),inset_0_1.5px_0_rgba(255,255,255,0.9)] hover:-translate-y-0.5 hover:border-[#3b82f6] hover:shadow-[0_6px_0_0_#1e40af,0_14px_22px_-5px_rgba(29,78,216,0.4),inset_0_1.5px_0_rgba(255,255,255,0.95)] active:translate-y-[3px] active:shadow-[0_2px_0_0_#1e40af]`;
  };

  // --- RENDER ---
  const progressPercent = Math.round((completedPairIds.size / Math.max(pairs.length, 1)) * 100);
  const totalBatches = Math.max(1, Math.ceil(pairs.length / BATCH_SIZE));
  const currentBatch = Math.min(totalBatches, Math.floor(completedPairIds.size / BATCH_SIZE) + 1);

  return (
    <div className="max-w-4xl w-full mx-auto flex flex-col items-center">
      
      {/* HEADER HUD COMPACTO */}
      <div className="w-full flex items-center justify-between px-3.5 py-2 mb-2 rounded-xl bg-white/95 border border-slate-200/90 shadow-2xs gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#7A5908]">
              Ronda {currentBatch}/{totalBatches}
            </span>
            <span className="text-slate-300 text-[10px]">•</span>
            <span className="text-[9.5px] font-bold text-black truncate">
              {stage?.description || "Empareja los conceptos."}
            </span>
          </div>
          <h2 className="text-[15.5px] md:text-[18px] font-black text-slate-900 leading-tight truncate mt-0.5">
            {stage?.title || "Vocabulary Drill"}
          </h2>
        </div>
        
        {/* Barra de Progreso */}
        <div className="w-28 sm:w-44 shrink-0 flex flex-col items-end">
            <div className="flex items-center justify-between w-full text-[11px] font-black mb-1">
                <span className="text-black">{progressPercent}%</span>
                <span className="inline-flex items-center gap-1 text-blue-800 font-mono">
                  <Zap size={12} fill="currentColor" className="text-[#B4820C]" />
                  {completedPairIds.size}/{pairs.length}
                </span>
            </div>
            <div className="w-full h-1.5 bg-slate-200/90 rounded-full overflow-hidden shadow-inner">
                <motion.div 
                    className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(progressPercent, 3)}%` }}
                    transition={{ duration: 0.4 }}
                />
            </div>
        </div>
      </div>

      {/* BANDEJA EMPOTRADA PARA FICHAS 3D */}
      <div className="w-full rounded-2xl bg-slate-100/95 border border-slate-200/90 p-2 sm:p-3 shadow-[inset_0_2px_8px_rgba(15,23,42,0.08)]">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 w-full">
          <AnimatePresence mode='popLayout'>
              {activeCards.map((card) => {
                 if (card.status === 'matched') return null;

                 return (
                  <motion.button
                      key={card.id}
                      layout
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      onClick={() => handleCardClick(card)}
                      className={getCardClasses(card)}
                      disabled={isProcessing}
                  >
                      {/* Reflejo satinado superior 3D */}
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-white/55 to-transparent rounded-t-2xl" />

                      {/* Borde luminoso superior */}
                      <span className="pointer-events-none absolute inset-x-2.5 top-[1px] h-[2px] rounded-full bg-white/85" />

                      {/* Indicador de color lateral */}
                      <span
                        className={`absolute top-2.5 left-2.5 w-2 h-2 rounded-full ${
                          card.status === 'error'
                            ? 'bg-rose-600'
                            : card.status === 'selected'
                              ? 'bg-amber-300 shadow-[0_0_6px_rgba(252,211,77,0.9)]'
                              : card.type === 'en'
                                ? 'bg-blue-700'
                                : 'bg-emerald-700'
                        }`}
                      />

                      {/* Badge Idioma */}
                      <span className={`
                      absolute z-10 top-2 right-2 text-[10.5px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-md shadow-2xs
                      ${card.status === 'selected'
                          ? 'bg-white/25 text-white border border-white/40'
                          : card.type === 'en' 
                              ? 'bg-[#1e3a8a] text-white' 
                              : 'bg-[#065f46] text-white'
                      }
                      `}>
                      {card.type === 'en' ? targetLabel : spanishLabel}
                      </span>

                      <span className={`relative z-10 text-center font-extrabold tracking-tight leading-tight px-2 pt-2 text-[17.5px] sm:text-[18.5px] ${card.status === 'selected' ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]' : 'drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]'}`}>
                      {card.text}
                      </span>

                      {/* Feedback Icon (Solo error) */}
                      {card.status === 'error' && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-rose-600/15 backdrop-blur-[1px] text-rose-700">
                              <X size={36} strokeWidth={3.5} />
                          </div>
                      )}
                  </motion.button>
                 );
              })}
          </AnimatePresence>
          
          {/* Loading State cuando cambia de lote */}
          {activeCards.length === 0 && completedPairIds.size < pairs.length && (
              <div className="col-span-full flex items-center justify-center h-56 text-black font-bold text-sm animate-pulse">
                  Cargando siguiente ronda...
              </div>
          )}
        </div>
      </div>

    </div>
  );
}