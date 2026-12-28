'use client';
import LandingFooter from '@/components/LandingFooter';
import LandingNavbar from '@/components/LandingNavbar';

import React, { useState } from 'react';
import Link from 'next/link';
import MiniVortexTransition from '@/components/MiniVortexTransition';
import {
  BrainCircuit, Mic, Globe, CheckCircle2, Star as Sparkles, Gem, Crown, BookOpen,
  Languages, Building2, Zap, Clock, Trophy, ArrowRight, ChevronRight,
  Shield, Activity, BarChart3, Target, Users, Layers, Radio, Star,
  MessageSquare, Award, TrendingUp, Cpu, Volume2, PieChart, X, AlertTriangle
} from 'lucide-react';
import dynamic from 'next/dynamic';

const InteractiveModal = dynamic(() => import('./InteractiveModal'), { ssr: false });
const FloatingParticles = dynamic(() => import('@/components/FloatingParticles'), { ssr: false });

const features = [
  {
    icon: BrainCircuit,
    color: 'indigo',
    tag: 'Sistema Adaptativa',
    title: 'Motor Neuronal de Cero Latencia',
    description: 'Nuestro núcleo de procesamiento cognitivo procesa cada respuesta en milisegundos. El sistema analiza tu nivel en tiempo real y recalibra la dificultad de cada ejercicio de forma automática, garantizando que siempre estés en tu zona óptima de aprendizaje.',
    bullets: [
      'Ajuste de dificultad en tiempo real por sesión',
      'Modelos de lenguaje alineados con el estándar MCER',
      'Memoria de sesión: recuerda tus errores previos',
      'Análisis de patrones de aprendizaje individual',
    ],
    stat: '< 80ms', statLabel: 'Latencia de respuesta',
    extraDetails: 'El motor neuronal utiliza arquitecturas Transformers optimizadas localmente en los nodos Edge de OnixLingo. Mediante técnicas de cuantización de parámetros a 4 bits, logramos tiempos de inferencia sub-80ms sobre flujos de audio continuos WebRTC.',
    interactiveMetric: 'density'
  },
  {
    icon: Mic,
    color: 'emerald',
    tag: 'Speech Analytics',
    title: 'Análisis Fonético con el sistema en Tiempo Real',
    description: 'Pronuncia, recibe feedback inmediato y corrige. Nuestro sistema de Speech Analytics descompone tu voz en métricas de precisión, fluidez, entonación, ritmo, ritmo y confianza. No solo te dice si es correcto — te dice exactamente qué ajustar.',
    bullets: [
      'Detección de 8 dimensiones fonéticas simultáneas',
      'Benchmark CEFR (B1/B2/C1/C2) por sesión',
      'Comparativa con hablantes nativos certificados',
      'Historial de progreso con gráficas de evolución',
    ],
    stat: '98%', statLabel: 'Precisión de detección',
    extraDetails: 'Compara tu voz contra miles de horas de registros acústicos de hablantes nativos corporativos de Reino Unido, EE. UU. y Singapur. El sistema proporciona un mapa tridimensional de formantes para la alineación silábica exacta.',
    interactiveMetric: 'speech'
  },
  {
    icon: Globe,
    color: 'blue',
    tag: 'Multilingüe',
    title: 'Ecosistema de 3 Idiomas Globales',
    description: 'Inglés, Francés y Chino Mandarín en un solo ecosistema integrado. Cada idioma cuenta con currículum completo desde A1 hasta C2, avatares nativos para conversación, y currícula especializadas para contextos de negocios internacionales.',
    bullets: [
      'Inglés: 1,000+ lecciones con acento americano y británico',
      'Francés: Currículum DELF/DALF alineado con 2,000+ lecciones',
      'Chino Mandarín: Sistema Pinyin + 600+ lecciones HSK',
      'Traducción contextual y gramática comparativa',
    ],
    stat: '3', statLabel: 'Idiomas Globales',
    extraDetails: 'Currícula desarrollada en conjunto por directores académicos de OnixLingo y el British Council. El motor de traducción contextual y gramática comparativa resalta las diferencias sintácticas clave para evitar calcos lingüísticos.',
    interactiveMetric: 'languages'
  },
  {
    icon: Crown,
    color: 'amber',
    tag: 'Ajedrez Cognitivo',
    title: 'Entrenamiento de Pensamiento Estratégico',
    description: 'El ajedrez no es un juego — es una herramienta de desarrollo cognitivo. La misma arquitectura mental que usa un jugador de alto nivel para anticipar movimientos es la que usas para estructurar argumentos en negociaciones ejecutivas.',
    bullets: [
      'Puzzles tácticos adaptados a tu Elo estimado',
      'Aperturas clásicas: Ruy López, Siciliana, Caro-Kann',
      '3,000+ retos dinámicos y lecciones en la biblioteca',
      'Tutor automatizado que explica cada decisión táctica',
    ],
    stat: '3,000+', statLabel: 'Puzzles y Retos',
    extraDetails: 'Puzzles indexados dinámicamente según la teoría del flujo cognitivo. El motor evalúa el árbol de decisiones estratégico y te entrena para justificar cada jugada en inglés, fomentando el pensamiento racional bajo presión extrema.',
    interactiveMetric: 'chess'
  },
  {
    icon: BookOpen,
    color: 'pink',
    tag: 'Vocabulario Inteligente',
    title: 'Sistema de Expansión Léxica Acelerada',
    description: 'Bloques de 50 palabras organizados por tema, nivel y frecuencia de uso real. El sistema utiliza repetición espaciada inteligente (SRS) para maximizar la retención a largo plazo, con ejercicios de producción activa — no solo reconocimiento pasivo.',
    bullets: [
      '60 bloques × 50 palabras = 3,000 términos por idioma',
      'Niveles A1 a C2 sin repetición de vocabulario',
      'Modo Fácil (sin tiempo), Medio (5 min), Pro (2 min)',
      'Otorga +100 XP al completar cada bloque con repetición SRS',
    ],
    stat: '9,000+', statLabel: 'Palabras en sistema',
    extraDetails: 'Utiliza el algoritmo neuronal modificado SuperMemo2 (SRS). A través de la tasa de decaimiento calculada individualmente, cada palabra se programa en intervalos precisos justo antes del umbral estimado de olvido.',
    interactiveMetric: 'vocab'
  },
  {
    icon: Building2,
    color: 'violet',
    tag: 'Executive Program',
    title: 'Corporativo Simulator & Negociación Corporativa',
    description: 'El módulo más avanzado de OnixLingo. Simulaciones en tiempo real de escenarios corporativos de alto nivel: presentaciones ante inversores, fusiones y adquisiciones, negociaciones de contrato internacional y oratoria para Alta Dirección.',
    bullets: [
      '60 unidades de especialización ejecutiva',
      'Simulación de juntas directivas, pitch de VC y IPO',
      'Oratoria para CEOs, diplomacia y gestión de crisis',
      'Certification badge: Executive Speech Standard',
    ],
    stat: '60', statLabel: 'Unidades Executive',
    extraDetails: 'Nuestra gema de la corona. Simulaciones realistas que evalúan factores como la densidad de Alta Dirección Jargon, el índice de diplomacia y la velocidad de respuesta, otorgando credenciales validadas en la red de OnixLingo.',
    interactiveMetric: 'executive'
  },
];

const techStack = [
  { icon: Cpu, label: 'Motor de Sistema propio', sub: 'Alineado con el estándar MCER' },
  { icon: Radio, label: 'Streaming de audio real', sub: 'WebRTC + análisis fonético' },
  { icon: Shield, label: 'Datos cifrados E2E', sub: 'SOC2 compliant infrastructure' },
  { icon: Activity, label: 'Uptime 99.9%', sub: 'Infraestructura multi-región' },
  { icon: BarChart3, label: 'Analytics en tiempo real', sub: 'Dashboard de progreso vivo' },
  { icon: Users, label: 'Multi-tenant B2B', sub: 'Licencias corporativas disponibles' },
];

const colorMap: Record<string, { bg: string; text: string; border: string; icon: string; tag: string; btn: string }> = {
  indigo: { bg: 'bg-indigo-50/50', text: 'text-black', border: 'border-indigo-200', icon: 'bg-indigo-100 text-black', tag: 'bg-indigo-100 text-gray-900', btn: 'bg-white hover:bg-slate-50' },
  emerald: { bg: 'bg-white/50', text: 'text-[#D4AF37]', border: 'border-[#D4AF37]/30', icon: 'bg-gray-200 text-[#D4AF37]', tag: 'bg-gray-200 text-[#D4AF37]', btn: 'bg-emerald-600 hover:bg-emerald-700' },
  blue: { bg: 'bg-blue-50/50', text: 'text-[#D4AF37]', border: 'border-blue-200', icon: 'bg-blue-100 text-[#D4AF37]', tag: 'bg-blue-100 text-blue-700', btn: 'bg-[#D4AF37]/20 hover:bg-blue-700' },
  amber: { bg: 'bg-[#D4AF37]/10/50', text: 'text-[#D4AF37]', border: 'border-[#D4AF37]/30', icon: 'bg-amber-100 text-[#D4AF37]', tag: 'bg-amber-100 text-[#D4AF37]', btn: 'bg-[#D4AF37]/20 hover:bg-amber-700' },
  pink: { bg: 'bg-pink-50/50', text: 'text-pink-600', border: 'border-pink-200', icon: 'bg-pink-100 text-pink-600', tag: 'bg-pink-100 text-pink-700', btn: 'bg-pink-600 hover:bg-pink-700' },
  violet: { bg: 'bg-violet-50/50', text: 'text-violet-600', border: 'border-violet-200', icon: 'bg-violet-100 text-violet-600', tag: 'bg-violet-100 text-violet-700', btn: 'bg-violet-600 hover:bg-violet-700' },
};

export default function CaracteristicasPage() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeFeatureDetail = features[activeFeature];
  const activeColor = colorMap[activeFeatureDetail.color];

  const handleOpenDetails = (idx: number) => {
    setActiveFeature(idx);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-[#D4AF37]/30 selection:text-black overflow-x-hidden relative">
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <FloatingParticles />

      <MiniVortexTransition>
      <div className="min-h-screen bg-transparent">

      {/* NAVBAR */}
      <LandingNavbar />

      {/* HERO */}
      <section className="pt-14 md:pt-20 pb-6 md:pb-8 px-3 md:px-6 lg:px-8 relative overflow-hidden bg-slate-50/35">
        <div className="w-full max-w-[1720px] mx-auto text-center relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 md:px-3 md:py-1 bg-white border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] md:text-[11px] font-bold uppercase tracking-widest shadow-none">
            <Sparkles size={10} className="text-[#D4AF37] animate-pulse" />
            Ecosistema Tecnológico de Vanguardia
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-[46px] font-extrabold text-slate-900 tracking-tight leading-tight">
            Tecnología Avanzada para un <span className="text-slate-900">Aprendizaje sin Fricciones.</span>
          </h1>
          <p className="text-xs md:text-[15px] text-black max-w-3xl mx-auto leading-relaxed font-light">
            OnixLingo integra tecnología cognitiva, motores de análisis fonométrico en tiempo real y dinámicas de ajedrez estratégico para asegurar un desarrollo cognitivo premium.
          </p>
          <div className="flex justify-center gap-2.5 pt-1.5">
            <Link href="/register">
              <button className="bg-[#D4AF37] hover:bg-[#b5952f] text-black font-bold py-2 md:py-2.5 px-5 text-[10px] md:text-xs uppercase tracking-wider transition-all shadow-none flex items-center gap-1.5 hover:-translate-y-0.5">
                Comenzar Demo <ArrowRight size={14} />
              </button>
            </Link>
            <Link href="/planes">
              <button className="bg-white/80 border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-slate-900 font-semibold py-2 md:py-2.5 px-5 text-[10px] md:text-xs uppercase tracking-wider transition-all">
                Explorar Planes
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* DETAILED STATS GRID */}
      <section className="py-3.5 md:py-5 px-3 md:px-6 lg:px-8 border-y border-gray-200/80 bg-white/60 backdrop-blur-[2px]">
        <div className="w-full max-w-[1820px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 text-center">
          {[
            { val: '3,000+', label: 'Lecciones de Idiomas', color: 'text-black' },
            { val: '3,000+', label: 'Retos de Ajedrez', color: 'text-[#D4AF37]' },
            { val: '1,400+', label: 'Temas y Contextos', color: 'text-black' },
            { val: '< 80ms', label: 'Latencia de Sistema', color: 'text-black' },
          ].map((s, i) => (
            <div key={i} className="p-2.5 md:p-3.5 bg-white/95 border border-gray-200 shadow-none flex flex-col justify-center rounded-lg">
              <p className={`text-2xl md:text-[26px] font-black ${s.color}`}>{s.val}</p>
              <p className="text-[10px] text-black font-bold uppercase tracking-wider mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE MODULE TABS */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 border-t border-gray-200/80 bg-slate-50/35">
        <div className="w-full max-w-[1820px] mx-auto">
          <div className="text-center mb-4 md:mb-6 space-y-1">
            <h2 className="text-xl md:text-[26px] font-bold text-black tracking-tight">Estructura Modular del Ecosistema</h2>
            <p className="text-black text-xs md:text-[13px] max-w-2xl mx-auto font-medium">Seis pilares estratégicos diseñados con tecnología propietaria para maximizar el rendimiento.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-5">
            {features.map((f, i) => {
              const c = colorMap[f.color];
              const Icon = f.icon;
              return (
                <button
                  key={i}
                  onClick={() => setActiveFeature(i)}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2 text-[11px] md:text-xs font-bold transition-all border rounded-lg ${activeFeature === i ? `${c.icon} ${c.border} bg-white shadow-none ring-1 ring-black/5` : 'bg-white/90 border-slate-200 text-black hover:border-slate-300 hover:text-black'}`}
                >
                  <Icon size={12} />
                  {f.tag}
                </button>
              );
            })}
          </div>

          {/* Active Card */}
          <div className="w-full">
            {features.map((f, i) => {
              if (i !== activeFeature) return null;
              const c = colorMap[f.color];
              const Icon = f.icon;
              return (
                <div key={i} className={`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center border border-gray-200 bg-white/95 p-4 md:px-8 md:py-6 shadow-sm rounded-xl relative overflow-hidden`}>
                  <div className="md:col-span-9 space-y-2.5">
                    <span className={`inline-block px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${c.tag}`}>{f.tag}</span>
                    <h3 className="text-xl md:text-2xl font-extrabold text-black leading-tight">{f.title}</h3>
                    <p className="text-black leading-relaxed text-[13px] max-w-4xl">{f.description}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-1">
                      {f.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2 text-xs text-black font-medium">
                          <CheckCircle2 size={13} className={`${c.text} mt-0.5 shrink-0`} />
                          {b}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex gap-2.5 pt-2">
                      <button 
                        onClick={() => handleOpenDetails(i)}
                        className={`flex items-center gap-1 px-4 py-2 font-bold text-[10px] md:text-[11px] uppercase tracking-widest text-slate-900 border border-slate-200 shadow-none bg-white hover:bg-slate-50`}
                      >
                        Panel de Simulación <ChevronRight size={12} />
                      </button>
                      <Link href="/register">
                        <button className="border border-black bg-white hover:bg-slate-50 text-black font-semibold px-4 py-2 text-[10px] md:text-[11px] uppercase tracking-widest">
                          Iniciar Demo
                        </button>
                      </Link>
                    </div>
                  </div>
                  
                  <div className="md:col-span-3 flex flex-col items-center justify-center gap-2 py-2 md:border-l md:border-slate-200/60">
                    <div className={`w-16 h-16 md:w-20 md:h-20 ${c.icon} flex items-center justify-center shadow-none rounded-lg border border-white/20`}>
                      <Icon size={34} />
                    </div>
                    <div className="text-center">
                      <p className={`text-2xl md:text-3xl font-black ${c.text}`}>{f.stat}</p>
                      <p className="text-[8px] md:text-[9px] text-black font-bold uppercase tracking-wider mt-0.5">{f.statLabel}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAPABILITIES GRID */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 bg-transparent border-t border-gray-200/80">
        <div className="w-full max-w-[1820px] mx-auto">
          <div className="text-center mb-5 md:mb-6 space-y-1">
            <h2 className="text-xl md:text-[26px] font-bold text-slate-900">Tecnologías Integradas</h2>
            <p className="text-black text-xs md:text-[13px] max-w-2xl mx-auto">Capas de infraestructura optimizadas para una experiencia sin interrupciones.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} onClick={() => handleOpenDetails(i)} className={`group p-3.5 md:p-4 rounded-xl border border-slate-200 bg-white/95 hover:border-[#D4AF37] transition-all cursor-pointer shadow-sm flex flex-col justify-between min-h-[155px]`}>
                  <div>
                    <div className={`w-8 h-8 rounded-lg bg-slate-50 text-[#D4AF37] border border-slate-200 flex items-center justify-center mb-2.5`}>
                      <Icon size={16} />
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-widest text-[#D4AF37] block mb-0.5`}>{f.tag}</span>
                    <h4 className="text-sm md:text-[15px] font-bold text-slate-900 leading-tight mb-1.5">{f.title}</h4>
                    <p className="text-black text-xs leading-relaxed">{f.description.substring(0, 105)}...</p>
                  </div>
                  <div className={`flex items-center gap-1 mt-3 text-[9px] font-bold uppercase tracking-wider text-slate-900 group-hover:text-[#D4AF37]`}>
                    Diagnóstico <ChevronRight size={10} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECH ARCHITECTURE */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 bg-slate-50/35 border-t border-gray-200/80">
        <div className="w-full max-w-[1820px] mx-auto">
          <div className="text-center mb-5 md:mb-6 space-y-1">
            <span className="text-[9px] md:text-[10px] font-black text-black uppercase tracking-widest">Infraestructura Directa</span>
            <h2 className="text-xl md:text-[26px] font-bold text-black">Construido para Escala e Inferencia</h2>
            <p className="text-black text-xs md:text-[13px] max-w-2xl mx-auto">Optimización fonométrica y WebRTC redundante a nivel global.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 md:gap-3">
            {techStack.map((t, i) => {
              const Icon = t.icon;
              return (
                <div key={i} className="p-3 md:p-3.5 border border-gray-200 rounded-xl bg-white/95 hover:border-[#D4AF37] transition-all group flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-900 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-colors shrink-0">
                    <Icon size={15} />
                  </div>
                  <div>
                    <h4 className="text-black text-[13px] font-bold">{t.label}</h4>
                    <p className="text-black text-[11px] mt-0.5 leading-normal">{t.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE MODAL */}
      {isModalOpen && (
        <InteractiveModal
          activeFeatureDetail={activeFeatureDetail}
          activeColor={activeColor}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {/* CTA */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 bg-transparent border-t border-gray-200/80 text-center">
        <div className="w-full max-w-[1820px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 bg-white/85 border border-slate-200 rounded-xl p-5 md:px-8 md:py-5 text-center md:text-left">
          <div className="space-y-1">
            <h2 className="text-lg md:text-xl font-bold text-black">¿Listo para comenzar?</h2>
            <p className="text-black text-xs font-medium">Crea tu cuenta gratis hoy mismo y accede al simulador interactivo de lecciones.</p>
          </div>
          <Link href="/register" className="inline-block shrink-0">
            <button className="bg-white hover:bg-slate-50 text-[#D4AF37] font-bold py-2.5 px-7 text-[11px] md:text-xs uppercase tracking-widest transition-all shadow-sm hover:scale-105 border border-[#D4AF37]">
              Comenzar Ahora
            </button>
          </Link>
        </div>
      </section>

      <LandingFooter />
      </div>
      </MiniVortexTransition>
    </div>
  );
}
