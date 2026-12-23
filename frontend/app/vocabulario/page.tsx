'use client';
import LandingFooter from '@/components/LandingFooter';
import LandingNavbar from '@/components/LandingNavbar';
import MiniVortexTransition from '@/components/MiniVortexTransition';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  BookOpen, ChevronRight, Play
} from 'lucide-react';

const FloatingParticles = dynamic(() => import('@/components/FloatingParticles'), { ssr: false });

const languages = [
  { id: 'en', flag: '🇺🇸', name: 'Inglés', count: '3,000+ palabras' },
  { id: 'fr', flag: '🇫🇷', name: 'Francés', count: '3,000+ palabras' },
  { id: 'zh', flag: '🇨🇳', name: 'Chino Mandarín', count: '3,000+ palabras' },
];

const categories = [
  { id: 'basics', title: 'Fundamentos Cotidianos', desc: 'Interacciones básicas cotidianas y cortesía.' },
  { id: 'lifestyle', title: 'Estilo de Vida', desc: 'Bienestar, pasatiempos y salud diaria.' },
  { id: 'travel', title: 'Viajes y Exploración', desc: 'Vocabulario esencial para turismo y aeropuertos.' },
  { id: 'business', title: 'Negocios y Corporativo', desc: 'Términos estándar del trabajo y reuniones.' },
  { id: 'marketing', title: 'Marketing y Ventas', desc: 'Campañas, métricas, publicidad y branding.' },
  { id: 'negotiation', title: 'Negociación', desc: 'Resolución de conflictos y tratos.' },
  { id: 'networking', title: 'Networking y Sociales', desc: 'Relaciones profesionales y contactos.' },
  { id: 'finance', title: 'Finanzas e Inversiones', desc: 'Mercados bursátiles, presupuestos y activos.' },
  { id: 'leadership', title: 'Liderazgo Ejecutivo', desc: 'Gestión de equipos, visión y oratoria.' },
  { id: 'innovation', title: 'Innovación', desc: 'Investigación, desarrollo y futuro.' },
  { id: 'tech', title: 'Tecnología y Datos', desc: 'Software, hardware, internet y seguridad.' }
];

const levels = [
  { id: 1, name: 'A1', desc: 'Principiante', color: 'text-[#D4AF37] bg-gray-200' },
  { id: 2, name: 'A2', desc: 'Elemental', color: 'text-[#D4AF37] bg-emerald-200' },
  { id: 3, name: 'B1', desc: 'Intermedio', color: 'text-gray-900 bg-indigo-100' },
  { id: 4, name: 'B2', desc: 'Avanzado', color: 'text-indigo-800 bg-indigo-200' },
  { id: 5, name: 'C1', desc: 'Fluidez', color: 'text-pink-700 bg-pink-100' },
  { id: 6, name: 'C2', desc: 'Maestría', color: 'text-pink-800 bg-pink-200' },
];

const categoryMap = Object.fromEntries(categories.map(c => [c.id, c]));
const levelMap = Object.fromEntries(levels.map(l => [l.id, l]));

export default function VocabularioPage() {
  const router = useRouter();
  const [selectedLang, setSelectedLang] = useState('en');
  const [selectedCategory, setSelectedCategory] = useState('business');
  const [selectedLevel, setSelectedLevel] = useState(4); // Default to B2

  const handleStartDrill = () => {
    // Navigate directly to the actual interactive drill
    const lessonId = `${selectedCategory}_mod_${selectedLevel}`;
    router.push(`/lesson/vocabulary/${lessonId}?lang=${selectedLang}`);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#D4AF37]/30 selection:text-black overflow-x-hidden relative">
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <FloatingParticles />

      <MiniVortexTransition>
      <div className="min-h-screen bg-transparent">
      
      {/* NAVBAR */}
      <LandingNavbar />

      {/* HERO SECTION */}
      <header className="pt-14 md:pt-20 pb-6 md:pb-8 px-3 md:px-6 lg:px-8 relative overflow-hidden bg-slate-50/35">
        <div className="w-full max-w-[1720px] mx-auto text-center relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 md:px-3 md:py-1 bg-white border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] md:text-[11px] font-bold uppercase tracking-widest shadow-none">
            <BookOpen size={10} className="text-[#D4AF37] animate-pulse" />
            Estructuración Léxica Avanzada (SRS)
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-[46px] font-extrabold text-slate-900 tracking-tight leading-tight">
            Expansión de Vocabulario <span className="text-[#D4AF37]">Permanente y Científica.</span>
          </h1>
          <p className="text-xs md:text-[15px] text-black max-w-3xl mx-auto leading-relaxed font-light">
            Domina 3,000+ términos clave por idioma mediante algoritmos de repetición espaciada y simuladores interactivos diseñados para retención activa bajo estrés.
          </p>
        </div>
      </header>

      {/* LANGUAGE SELECTOR */}
      <section className="py-3.5 px-3 md:px-6 lg:px-8 bg-white/75 backdrop-blur-sm border-y border-gray-200/80 shadow-sm">
        <div className="w-full max-w-[1820px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3.5">
          <div className="text-center md:text-left">
            <h3 className="font-bold text-sm md:text-base text-black">1. Vector de Aprendizaje</h3>
            <p className="text-black text-xs mt-0.5">Selecciona el idioma objetivo alineado con la currícula del MCER.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            {languages.map((l) => (
              <button
                key={l.id}
                onClick={() => setSelectedLang(l.id)}
                className={`flex-1 md:flex-none flex items-center justify-center md:justify-start gap-2 px-2.5 md:px-3.5 py-2 border font-bold transition-all rounded-lg ${selectedLang === l.id ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-slate-900' : 'border-gray-200 bg-white hover:border-gray-400 text-black'}`}
              >
                <span className="text-base">{l.flag}</span>
                <div className="text-left">
                  <p className="text-xs font-black">{l.name}</p>
                  <p className={`text-[9px] font-semibold ${selectedLang === l.id ? 'text-black' : 'text-black'}`}>{l.count}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY & LEVEL SELECTOR */}
      <section className="py-6 md:py-8 px-3 md:px-6 lg:px-8 bg-slate-50/35 border-b border-gray-200/80">
        <div className="w-full max-w-[1820px] mx-auto space-y-6">
          
          {/* CATEGORIES */}
          <div>
            <div className="mb-3 text-center md:text-left">
              <h3 className="font-bold text-base md:text-lg text-black">2. Módulos Temáticos</h3>
              <p className="text-black text-xs mt-0.5 font-medium">Selecciona el área de enfoque léxico.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 md:gap-3">
              {categories.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`p-3 border transition-all cursor-pointer relative flex flex-col justify-between rounded-lg ${selectedCategory === c.id ? 'border-[#D4AF37] bg-white text-slate-900 ring-1 ring-[#D4AF37]/20 shadow-sm' : 'border-gray-200 bg-white/95 hover:border-gray-300'}`}
                >
                  <h4 className={`font-bold text-[13px] mb-0.5 ${selectedCategory === c.id ? 'text-slate-900' : 'text-black'}`}>{c.title}</h4>
                  <p className={`text-[11px] font-medium leading-snug ${selectedCategory === c.id ? 'text-black' : 'text-black'}`}>{c.desc}</p>
                  <div className={`mt-2 flex items-center gap-1 text-[10px] font-bold ${selectedCategory === c.id ? 'text-[#D4AF37]' : 'text-black/50'}`}>
                    {selectedCategory === c.id ? 'Seleccionado' : 'Elegir'} <ChevronRight size={10} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LEVELS */}
          <div>
            <div className="mb-3.5 text-center md:text-left">
              <h3 className="font-bold text-base md:text-lg text-black">3. Nivel de Fluidez (MCER)</h3>
              <p className="text-black text-xs mt-0.5 font-medium">Selecciona la dificultad de las palabras.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {levels.map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLevel(lvl.id)}
                  className={`px-3 md:px-4 py-2 border font-bold transition-all flex flex-col items-center flex-1 min-w-[68px] rounded-lg ${selectedLevel === lvl.id ? 'border-[#D4AF37] bg-white text-slate-900 ring-1 ring-[#D4AF37]/20' : 'border-gray-200 bg-white/95 hover:bg-slate-50'}`}
                >
                  <span className={`text-xs px-1.5 py-0.5 mb-0.5 rounded ${selectedLevel === lvl.id ? 'text-black bg-[#D4AF37]' : 'text-black bg-gray-200'}`}>{lvl.name}</span>
                  <span className={`text-[9px] uppercase tracking-wider ${selectedLevel === lvl.id ? 'text-black' : 'text-black'}`}>{lvl.desc}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* START DRILL CTA */}
      <section className="py-6 md:py-8 px-3 md:px-6 lg:px-8 bg-transparent text-slate-900">
        <div className="w-full max-w-[1820px] mx-auto bg-white/90 border border-gray-200 rounded-xl p-4 md:px-8 md:py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#D4AF37] flex items-center justify-center shrink-0 shadow-inner rounded-lg">
              <Play size={18} className="ml-0.5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-base md:text-lg font-bold text-slate-900">Iniciar Simulador Interactivo</h4>
              <p className="text-black text-[13px]">
                Módulo: <span className="font-bold text-[#D4AF37]">{categoryMap[selectedCategory]?.title}</span> — Nivel: <span className="font-bold text-[#D4AF37]">{levelMap[selectedLevel]?.name}</span>
              </p>
            </div>
          </div>
          <button
            onClick={handleStartDrill}
            className="w-full md:w-auto shrink-0 bg-[#D4AF37] hover:bg-[#b5952f] text-black font-bold py-2.5 px-7 text-[11px] md:text-xs tracking-wider uppercase transition-all shadow-sm hover:scale-105 active:scale-95 border border-[#D4AF37]"
          >
            Comenzar Entrenamiento
          </button>
        </div>
      </section>

      <LandingFooter />
      </div>
      </MiniVortexTransition>
    </div>
  );
}
