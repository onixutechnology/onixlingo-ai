'use client';
import LandingFooter from '@/components/LandingFooter';
import LandingNavbar from '@/components/LandingNavbar';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ShieldCheck, Check } from 'lucide-react';

const FloatingParticles = dynamic(() => import('@/components/FloatingParticles'), { ssr: false });

export default function VentasPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-[#D4AF37]/20 selection:text-black overflow-x-hidden relative">
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <FloatingParticles />

      <div className="relative z-10">
      <LandingNavbar />

      <main className="w-full max-w-[1820px] mx-auto px-3 md:px-6 lg:px-8 pt-16 md:pt-22 pb-10 bg-transparent">
        
        {/* HERO SQUARE */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 bg-white text-[#D4AF37] px-3 py-1 border border-black mb-3">
            <ShieldCheck size={11} />
            <span className="text-[8px] font-black uppercase tracking-[0.25em]">Catálogo de Licencias Individuales</span>
          </div>
          
          <h1 className="text-3xl md:text-[42px] font-black text-black tracking-tighter mb-2 uppercase leading-none font-serif italic">
            Inversión en <span className="text-[#D4AF37]">tu Aprendizaje.</span>
          </h1>
          <p className="text-[11px] text-black max-w-2xl mx-auto font-bold uppercase tracking-widest opacity-80 leading-relaxed">
            Sistemas de aprendizaje de alto rendimiento diseñados con licencias normales para usuarios individuales.
          </p>
        </div>

        {/* PRICING GRID RIGID SQUARE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-black bg-white/95">
          
          {/* FREE */}
          <div className="p-5 md:p-6 border-r border-b md:border-b-0 border-black hover:bg-white transition-colors flex flex-col justify-between">
            <div>
              <div className="mb-4">
                <h3 className="text-[8px] font-black text-black uppercase tracking-widest mb-0.5">Básico</h3>
                <p className="text-base font-black text-black uppercase font-serif italic">Free</p>
              </div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-2xl font-black text-black">$0</span>
                <span className="text-black font-bold uppercase text-[8px] tracking-widest">MXN / mes</span>
              </div>
              <ul className="space-y-2.5 mb-6 border-t border-black/10 pt-4">
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Lecciones A1 (Inglés)</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Vocabulario: 1 lección al día (Inglés)</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Ajedrez: 2 puzzles al día (Inglés)</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Idiomas: Español, Francés, Chino</span>
                </li>
              </ul>
            </div>
            <Link href="/register" className="block w-full py-2.5 bg-white border border-black text-black text-center font-black rounded-none text-[9px] uppercase tracking-widest hover:bg-slate-50 hover:text-slate-900 transition-colors">
              Iniciar Registro
            </Link>
          </div>
 
          {/* PRO */}
          <div className="p-5 md:p-6 border-r border-b md:border-b-0 border-black bg-white/95 relative flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-1 bg-white"></div>
            <div>
              <div className="mb-4">
                <h3 className="text-[8px] font-black text-black uppercase tracking-widest mb-0.5">Estándar</h3>
                <p className="text-base font-black text-black uppercase font-serif italic">Pro</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-xs text-black line-through mr-1">$199</span><span className="text-2xl font-black text-black">$129</span>
                <span className="text-black font-bold uppercase text-[8px] tracking-widest">MXN / mes</span>
              </div>
              <p className="text-[7px] text-black font-black uppercase mb-4 tracking-[0.2em]">Suscripción con Garantía Onixu</p>
              <ul className="space-y-2.5 mb-6 border-t border-black/10 pt-4">
                <li className="flex items-start gap-3 text-[10px] font-black text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" /> <span>Acceso ilimitado a 900 lecciones (A1-C1)</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-black text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" /> <span>Sin anuncios publicitarios</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-black text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" /> <span>Vocabulario y ajedrez ilimitados</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-black text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" /> <span>Idiomas: Español, Francés, Chino</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-black text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" /> <span>Seguimiento de XP, rachas y trofeos</span>
                </li>
              </ul>
            </div>
            <Link href="/register?tier=pro" className="block w-full py-2.5 bg-white border border-[#D4AF37] text-[#D4AF37] text-center font-black rounded-none text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all shadow-none active:scale-95">
              Contratar Plan Pro
            </Link>
          </div>
 
          {/* EXECUTIVE */}
          <div className="p-5 md:p-6 bg-[#D4AF37]/20 transition-colors flex flex-col justify-between relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37]"></div>
            <div>
              <div className="mb-4">
                <h3 className="text-[8px] font-black text-black uppercase tracking-widest mb-0.5">Titanium</h3>
                <p className="text-base font-black text-black uppercase font-serif italic">Executive</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-xs text-black line-through mr-1">$399</span><span className="text-2xl font-black text-black">$249</span>
                <span className="text-black font-bold uppercase text-[8px] tracking-widest">MXN / mes</span>
              </div>
              <p className="text-[7px] text-black font-black uppercase mb-4 tracking-[0.2em]">Acceso Titanium Completo</p>
              <ul className="space-y-2.5 mb-6 border-t border-black/10 pt-4">
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Desbloqueo completo del sistema</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Temario Executive de Negocios</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Tutoría conversacional interactiva</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Idiomas: Español, Francés, Chino</span>
                </li>
                <li className="flex items-start gap-3 text-[10px] font-bold text-black uppercase tracking-tight leading-relaxed">
                  <Check size={14} className="text-black shrink-0 mt-0.5" /> <span>Experiencia ilimitada en todos los módulos</span>
                </li>
              </ul>
            </div>
            <Link href="/register?tier=executive" className="block w-full py-2.5 bg-[#D4AF37] text-black border border-[#D4AF37] text-center font-black rounded-none text-[9px] uppercase tracking-widest hover:bg-[#b5952f] transition-colors">
              Adquirir Executive
            </Link>
          </div>
        </div>

      </main>

      {/* FOOTER SQUARE */}
      <LandingFooter />
      </div>
    </div>
  );
}
