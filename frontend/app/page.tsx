'use client';
import { API_ORIGIN } from '@/lib/apiClient';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  CheckCircle2, 
  Star as Sparkles,
  Crown,
  Languages,
  Building2,
  Mic,
  ChevronRight,
  Globe
} from 'lucide-react';

const LandingNavbar = dynamic(() => import('@/components/LandingNavbar'), { ssr: true });
const LandingFooter = dynamic(() => import('@/components/LandingFooter'), { ssr: true });
const FloatingParticles = dynamic(() => import('@/components/FloatingParticles'), { 
  ssr: false, 
});

const API_URL = API_ORIGIN;

export default function Home() {
  const [prices, setPrices] = useState({ pro: 129, exec: 249 });

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/v1/billing/public/pricing`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setPrices({
          pro: data.display_price_pro_monthly || 129,
          exec: data.display_price_exec_monthly || 249,
        });
      })
      .catch(() => {
        // Fallback silencioso a los precios por defecto si la API no está disponible aún
      });

    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black selection:bg-[#D4AF37]/30 selection:text-black font-sans overflow-x-hidden relative">
      
      {/* VORTEX ENTRANCE ANIMATION (3D Gyroscope Edition) */}
      <motion.div 
        initial={{ opacity: 1 }}
        animate={{ opacity: 0, display: "none" }}
        transition={{ duration: 0.5, delay: 1.3, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] bg-white flex items-center justify-center overflow-hidden pointer-events-none"
        style={{ perspective: '1200px' }}
      >
        {/* Core 3D Glowing Sphere */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1, 20], opacity: [0, 1, 0] }}
          transition={{ duration: 0.9, times: [0, 0.2, 1], ease: [0.4, 0, 0.2, 1] }}
          className="absolute w-5 h-5 rounded-full bg-gradient-to-tr from-[#D4AF37] via-white to-[#F3E5AB] shadow-[0_0_80px_30px_rgba(212,175,55,0.9)]"
          style={{ transformStyle: 'preserve-3d' }}
        />

        {/* 3D Ring 1 - Gold Neon */}
        <motion.div
          initial={{ scale: 0, rotateX: 60, rotateY: 20, rotateZ: -180, opacity: 0 }}
          animate={{ scale: 40, rotateZ: 360, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.1, delay: 0.02, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute w-10 h-10 rounded-full border-t-[4px] border-l-[4px] border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.8),inset_0_0_30px_rgba(212,175,55,0.8)]"
          style={{ transformStyle: 'preserve-3d' }}
        />
        
        {/* 3D Ring 2 - Teal/Slate - Opposing Axis */}
        <motion.div
          initial={{ scale: 0, rotateX: -45, rotateY: -30, rotateZ: 180, opacity: 0 }}
          animate={{ scale: 55, rotateZ: -360, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.2, delay: 0.07, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute w-8 h-8 rounded-full border-b-[3px] border-r-[3px] border-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.6),inset_0_0_20px_rgba(45,212,191,0.6)]"
          style={{ transformStyle: 'preserve-3d' }}
        />
        
        {/* 3D Ring 3 - Horizontal Disc */}
        <motion.div
          initial={{ scale: 0, rotateX: 75, rotateY: 0, rotateZ: 0, opacity: 0 }}
          animate={{ scale: 70, rotateZ: 720, opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: 1.3, delay: 0.12, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute w-8 h-8 rounded-full border-[2px] border-slate-300 shadow-[0_0_35px_rgba(0,0,0,0.1),inset_0_0_35px_rgba(0,0,0,0.1)]"
          style={{ transformStyle: 'preserve-3d' }}
        />

        {/* 3D Ring 4 - Dashed Gold */}
        <motion.div
          initial={{ scale: 0, rotateX: -60, rotateY: 45, rotateZ: 720, opacity: 0 }}
          animate={{ scale: 90, rotateZ: 0, opacity: [0, 0.7, 0.7, 0] }}
          transition={{ duration: 1.4, delay: 0.17, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute w-6 h-6 rounded-full border-[3px] border-dashed border-[#D4AF37]"
          style={{ transformStyle: 'preserve-3d' }}
        />

        {/* Expansión de Fondo 3D */}
        <motion.div
          initial={{ scale: 0, rotateX: 0, rotateY: 0, rotateZ: -90, opacity: 0 }}
          animate={{ scale: 120, rotateZ: 180, opacity: [0, 0.6, 0.6, 0] }}
          transition={{ duration: 1.5, delay: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute w-6 h-6 rounded-full bg-white/70 backdrop-blur-3xl border border-slate-200 shadow-[0_0_100px_rgba(212,175,55,0.2)]"
          style={{ transformStyle: 'preserve-3d' }}
        />
      </motion.div>

      {/* Glow y movimiento de partículas fijo en toda la página */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <FloatingParticles />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, filter: "blur(15px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.5, delay: 1.0, ease: "easeOut" }}
        className="relative z-10"
      >
        <LandingNavbar />

        {/* --- FASE 1: HERO --- */}
        <main className="relative pt-12 md:pt-20 pb-6 md:pb-12 px-3 md:px-6 lg:px-8 min-h-[auto] md:min-h-[52vh] flex flex-col justify-center items-center bg-transparent border-b border-gray-100/80">
        
        <div className="w-full max-w-[1720px] mx-auto text-center space-y-2.5 md:space-y-4 relative z-10 mt-5 md:mt-0">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full bg-gradient-to-br from-white via-slate-50 to-slate-100 border border-slate-200 text-black text-[10px] md:text-[11px] font-medium uppercase tracking-[0.16em] shadow-sm"
          >
            <Sparkles size={10} className="text-[#D4AF37]" />
            El Sistema Ejecutivo Definitivo
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1] text-slate-900"
          >
            DOMINA <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] to-[#b5952f]">IDIOMAS</span> Y<br className="hidden md:block"/> ESTRATEGIA
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs md:text-[15px] text-black max-w-2xl mx-auto leading-relaxed font-light px-2"
          >
            Infraestructura cognitiva para Alta Dirección. Desarrolla fluidez, confianza y cálculo bajo presión en un ecosistema impulsado por IA de próxima generación.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-2 md:gap-2.5 justify-center pt-2.5 md:pt-4 w-full px-4 sm:px-0"
          >
            <Link href="/register" className="w-full sm:w-auto group">
              <button className="w-full sm:w-auto relative overflow-hidden bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-black text-[11px] md:text-xs font-bold py-2 md:py-2.5 px-4 md:px-5 rounded-full shadow-[0_4px_14px_0_rgba(212,175,55,0.39)] transition-all flex items-center justify-center gap-1.5 hover:shadow-[0_6px_20px_rgba(212,175,55,0.23)] hover:scale-105 uppercase tracking-widest border border-transparent">
                <span className="relative z-10 flex items-center gap-1.5">Explorar Ecosistema <ArrowRight size={13} /></span>
              </button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-white border border-slate-300 text-slate-900 hover:bg-gradient-to-br from-white via-slate-50 to-slate-100 text-[11px] md:text-xs font-bold py-2 md:py-2.5 px-4 md:px-5 rounded-full transition-all uppercase tracking-widest hover:border-slate-400 shadow-sm">
                Portal de Clientes
              </button>
            </Link>
          </motion.div>
        </div>
      </main>

      {/* --- FASE 2: ECOSISTEMA --- */}
      <section id="features" className="py-6 md:py-11 relative z-10 bg-slate-50/35">
        <div className="w-full max-w-[1820px] mx-auto px-3 md:px-6 lg:px-8">
          
          <div className="text-center mb-5 md:mb-8 space-y-1">
            <h2 className="text-xl md:text-[33px] font-bold tracking-tight uppercase text-slate-900">Arquitectura <span className="text-[#D4AF37]">Premium</span></h2>
            <p className="text-black max-w-2xl mx-auto font-light text-xs md:text-[15px] px-2">Tecnología de clase mundial diseñada para acelerar tu crecimiento intelectual.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            
            {/* Box 1: Idiomas (Largo) */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="lg:col-span-2 relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm p-3.5 md:p-5 flex flex-col justify-start group hover:border-[#D4AF37]/50 hover:shadow-md transition-all"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-3xl -mr-12 -mt-12 transition-opacity group-hover:opacity-100 opacity-0" />
              <div className="mb-2 md:mb-3 p-1.5 md:p-2.5 bg-gradient-to-br from-white via-slate-50 to-slate-100 rounded-lg border border-slate-100 w-fit">
                <Languages size={16} className="text-[#D4AF37]" />
              </div>
              <h3 className="text-base md:text-xl font-bold text-slate-900 mb-1 md:mb-1.5 uppercase tracking-wider">Soberanía Multilingüe</h3>
              <p className="text-black font-light leading-relaxed text-xs md:text-[13px]">Instrucción rigurosa de Inglés, Francés y Chino adaptada al MCER. Interacción acústica con avatares nativos y retroalimentación de pronunciación instantánea con latencia ultra baja.</p>
            </motion.div>

            {/* Box 2: Ajedrez */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm p-3.5 md:p-5 flex flex-col justify-start group hover:border-[#D4AF37]/50 hover:shadow-md transition-all"
            >
              <div className="mb-2 md:mb-3 p-1.5 md:p-2.5 bg-gradient-to-br from-white via-slate-50 to-slate-100 rounded-lg border border-slate-100 w-fit">
                <Crown size={16} className="text-[#D4AF37]" />
              </div>
              <h3 className="text-sm md:text-lg font-bold text-slate-900 mb-1 md:mb-1.5 uppercase tracking-wider">Ajedrez Táctico</h3>
              <p className="text-black text-[11px] md:text-xs font-light leading-relaxed">Entrenamiento asistido por motor de cálculo. Analiza tus blunders y mejora tu toma de decisiones bajo presión extrema.</p>
            </motion.div>

            {/* Box 3: Simulación */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm p-3.5 md:p-5 flex flex-col justify-start group hover:border-[#D4AF37]/50 hover:shadow-md transition-all"
            >
              <div className="mb-2 md:mb-3 p-1.5 md:p-2.5 bg-gradient-to-br from-white via-slate-50 to-slate-100 rounded-lg border border-slate-100 w-fit">
                <Building2 size={16} className="text-[#D4AF37]" />
              </div>
              <h3 className="text-sm md:text-lg font-bold text-slate-900 mb-1 md:mb-1.5 uppercase tracking-wider">Alta Dirección</h3>
              <p className="text-black text-[11px] md:text-xs font-light leading-relaxed">Negociaciones de M&A y juntas de directorio simuladas para entrenar situaciones ejecutivas del mundo real.</p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* --- FASE 3: PRECIOS Y CTA --- */}
      <section className="py-6 md:py-11 relative z-10 bg-transparent overflow-hidden border-t border-slate-100/80">
        <div className="w-full max-w-[1820px] mx-auto px-3 md:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-5 md:mb-8 space-y-1">
            <h2 className="text-xl md:text-[33px] font-extrabold tracking-tight uppercase text-slate-900">Invierte en tu <br className="md:hidden"/><span className="text-[#D4AF37]">Capital Intelectual</span></h2>
            <p className="text-black max-w-2xl mx-auto font-light text-xs md:text-[15px] px-2">Selecciona el tier que mejor se adapte a tus ambiciones corporativas.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
            {/* Free */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-3.5 md:p-5 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <h3 className="font-bold text-sm md:text-lg uppercase tracking-widest text-slate-900 mb-0.5">Free</h3>
                <p className="text-black text-[11px] md:text-xs mb-2.5 md:mb-3.5">Exploración inicial.</p>
                <div className="text-2xl md:text-[33px] font-black text-slate-900 font-mono mb-2.5 md:mb-3.5">$0 <span className="text-[10px] md:text-xs font-medium text-black uppercase tracking-widest">/ mes</span></div>
                <ul className="space-y-1 md:space-y-1.5 mb-3.5 md:mb-5 text-[11px] md:text-xs text-black">
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-black"/> <span>Lecciones estándar A1</span></li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-black"/> <span>2 puzzles diarios</span></li>
                </ul>
              </div>
              <Link href="/register">
                <button className="w-full bg-gradient-to-br from-white via-slate-50 to-slate-100 border border-slate-200 text-black font-bold py-2 md:py-2.5 rounded-lg hover:bg-slate-100 transition-colors text-[10px] md:text-[11px] uppercase tracking-widest">
                  Empezar Gratis
                </button>
              </Link>
            </div>

            {/* Pro */}
            <div className="rounded-xl border-2 border-[#D4AF37] bg-white p-3.5 md:p-5 flex flex-col justify-between relative shadow-[0_8px_30px_rgba(212,175,55,0.12)] hover:shadow-[0_12px_40px_rgba(212,175,55,0.2)] transition-all transform md:-translate-y-1">
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black text-[8px] md:text-[9px] font-bold px-2.5 md:px-3.5 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                Recomendado
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-lg uppercase tracking-widest text-slate-900 mb-0.5">Pro</h3>
                <p className="text-black text-[11px] md:text-xs mb-2.5 md:mb-3.5">Profesionales independientes.</p>
                <div className="text-2xl md:text-[33px] font-black text-slate-900 font-mono mb-1">${prices.pro} <span className="text-[10px] md:text-xs font-medium text-black uppercase tracking-widest">/ mes</span></div>
                <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-2.5">7 días gratis · No se cobra nada hasta después del día 7</p>
                <ul className="space-y-1 md:space-y-1.5 mb-3.5 md:mb-5 text-[11px] md:text-xs text-black font-medium">
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-[#D4AF37]"/> <span>Acceso ilimitado A1-C2</span></li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-[#D4AF37]"/> <span>Ajedrez táctico ilimitado</span></li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-[#D4AF37]"/> <span>Certificaciones Oficiales</span></li>
                </ul>
              </div>
              <Link href="/planes">
                <button className="w-full bg-gradient-to-r from-[#D4AF37] to-[#b5952f] text-black font-bold py-2 md:py-2.5 rounded-lg hover:scale-[1.02] transition-transform text-[10px] md:text-[11px] uppercase tracking-widest shadow-md">
                  Ver Detalles Pro
                </button>
              </Link>
            </div>

            {/* Executive */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-3.5 md:p-5 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <h3 className="font-bold text-sm md:text-lg uppercase tracking-widest text-slate-900 mb-0.5">Executive</h3>
                <p className="text-black text-[11px] md:text-xs mb-2.5 md:mb-3.5">Membresía Alta Dirección.</p>
                <div className="text-2xl md:text-[33px] font-black text-slate-900 font-mono mb-1">${prices.exec} <span className="text-[10px] md:text-xs font-medium text-black uppercase tracking-widest">/ mes</span></div>
                <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-2.5">7 días gratis · No se cobra nada hasta después del día 7</p>
                <ul className="space-y-1 md:space-y-1.5 mb-3.5 md:mb-5 text-[11px] md:text-xs text-black">
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-[#D4AF37]"/> <span>Simulador Corporativo IA</span></li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-[#D4AF37]"/> <span>Speech Analytics Avanzado</span></li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-slate-900"/> <span>Soporte Prioritario</span></li>
                </ul>
              </div>
              <Link href="/planes">
                <button className="w-full bg-slate-900 text-white font-bold py-2 md:py-2.5 rounded-lg hover:bg-slate-800 transition-colors text-[10px] md:text-[11px] uppercase tracking-widest flex items-center justify-center gap-1.5">
                  Probar Executive 7 Días <ChevronRight size={11} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <LandingFooter />
      </motion.div>
    </div>
  );
}
