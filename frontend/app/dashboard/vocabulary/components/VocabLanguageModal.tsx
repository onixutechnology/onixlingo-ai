'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Languages, Check } from 'lucide-react';

interface VocabLanguageModalProps {
  activeLanguage: string;
  setLanguage: (lang: 'en' | 'fr' | 'zh') => void;
  onClose: () => void;
}

const VOCAB_LANGUAGES: Array<{ id: 'en' | 'fr' | 'zh'; label: string; native: string; code: string }> = [
  { id: 'en', label: 'Inglés', native: 'English · A1 → C2', code: 'EN' },
  { id: 'fr', label: 'Francés', native: 'Français · A1 → C2', code: 'FR' },
  { id: 'zh', label: 'Chino Mandarín', native: '中文 · A1 → C2', code: 'ZH' },
];

export const VocabLanguageModal = ({
  activeLanguage,
  setLanguage,
  onClose,
}: VocabLanguageModalProps) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <>
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: -6, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.97 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        role="dialog"
        aria-label="Cambiar idioma de vocabulario"
        className="absolute right-0 top-full mt-1.5 z-50 w-64 sm:w-72 bg-white border border-slate-200 rounded-xl shadow-2xl p-2.5 text-black origin-top-right"
      >
        <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100 px-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <Languages size={14} className="text-[#B45309] shrink-0" />
            <span className="text-[11px] font-black uppercase tracking-wider text-black truncate">
              Idioma de Vocabulario
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 text-black transition-colors shrink-0"
            aria-label="Cerrar selector de idioma"
          >
            <X size={14} />
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          {VOCAB_LANGUAGES.map((langOpt) => {
            const isCurrent = activeLanguage === langOpt.id;
            return (
              <button
                key={langOpt.id}
                type="button"
                onClick={() => {
                  setLanguage(langOpt.id);
                  try {
                    localStorage.setItem('vocab_lang_modal_seen', 'true');
                  } catch {}
                  onClose();
                }}
                className={`w-full px-2.5 py-2 border text-left flex items-center justify-between gap-2 transition-all rounded-lg ${
                  isCurrent
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-2xs'
                    : 'border-slate-200 bg-white hover:border-black hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0 border ${
                      isCurrent
                        ? 'bg-amber-400 border-amber-500 text-black'
                        : 'bg-slate-100 border-slate-200 text-black'
                    }`}
                  >
                    {langOpt.code}
                  </span>
                  <div className="min-w-0">
                    <p className="font-black text-black text-xs uppercase tracking-wide leading-tight truncate">
                      {langOpt.label}
                    </p>
                    <p className="text-[10px] font-bold text-black leading-tight truncate mt-0.5">
                      {langOpt.native}
                    </p>
                  </div>
                </div>
                {isCurrent && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-100 border border-emerald-300 text-emerald-900 text-[9px] font-black uppercase shrink-0">
                    <Check size={10} strokeWidth={3} />
                    Activo
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </motion.div>
    </>
  );
};
