"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function LandingNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed top-0 left-0 w-full flex justify-center z-50">
        <nav 
          className="w-full md:w-[97%] lg:w-[96%] bg-gradient-to-r from-slate-50 via-[#D4AF37] to-slate-50 shadow-2xl transition-all"
          style={{ clipPath: "polygon(0 0, 100% 0, 98% 100%, 2% 100%)" }}
        >
          <div className="w-full px-4 lg:px-8 h-12 md:h-14 flex items-center justify-between">
            {/* LOGO (Izquierda) */}
            <div className="flex-1 flex justify-start">
              <Link href="/" className="flex items-center gap-2 md:gap-2.5 hover:opacity-90 transition-opacity">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-white rounded-none flex items-center justify-center text-black font-bold shadow-none shadow-white/20">
                  <span className="mt-0.5 text-[11px] md:text-xs">O</span>
                </div>
                <span className="font-bold text-slate-900 tracking-[0.16em] text-sm md:text-lg uppercase whitespace-nowrap">OnixLingo</span>
              </Link>
            </div>
            
            {/* ENLACES (Centro) */}
            <div className="hidden lg:flex flex-none justify-center gap-4 xl:gap-7 items-center text-[11px] xl:text-xs font-bold text-slate-900/90 uppercase tracking-[0.16em] whitespace-nowrap">
              <Link href="/caracteristicas" className="hover:text-slate-900 transition-colors">Características</Link>
              <Link href="/vocabulario" className="hover:text-slate-900 transition-colors">Vocabulario</Link>
              <Link href="/programa-ejecutivo" className="hover:text-slate-900 transition-colors">Ejecutivo</Link>
              <Link href="/planes" className="hover:text-slate-900 transition-colors">Planes</Link>
            </div>

            {/* BOTONES (Derecha) */}
            <div className="flex-1 flex justify-end items-center gap-2 xl:gap-4">
              <Link href="/login" className="hidden lg:block text-[11px] xl:text-xs font-bold text-slate-900 hover:text-black uppercase tracking-[0.16em] whitespace-nowrap transition-colors">
                Iniciar Sesión
              </Link>
              <Link href="/register" className="hidden sm:block">
                <button className="bg-white hover:bg-white text-black border border-white text-[10px] md:text-xs font-bold py-1 md:py-1.5 px-3 md:px-4 rounded-none transition-all shadow-none hover:shadow-none hover:scale-105 active:scale-95 uppercase tracking-[0.16em] whitespace-nowrap">
                  Crear Cuenta
                </button>
              </Link>
              {/* Botón menú móvil */}
              <button className="lg:hidden p-1.5 text-slate-900 ml-1" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={20} className="md:w-5 md:h-5" /> : <Menu size={20} className="md:w-5 md:h-5" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Menú Móvil Desplegable */}
        {isMenuOpen && (
          <div className="w-full absolute top-[48px] md:top-[56px] lg:hidden bg-white border-b border-gray-200 shadow-none px-5 py-3.5 flex flex-col gap-2.5 text-[11px] font-bold text-gray-800 uppercase tracking-[0.16em]">
            <Link href="/caracteristicas" className="hover:text-[#D4AF37] transition-colors" onClick={() => setIsMenuOpen(false)}>Características</Link>
            <Link href="/vocabulario" className="hover:text-[#D4AF37] transition-colors" onClick={() => setIsMenuOpen(false)}>Vocabulario</Link>
            <Link href="/programa-ejecutivo" className="hover:text-[#D4AF37] transition-colors" onClick={() => setIsMenuOpen(false)}>Ejecutivo</Link>
            <Link href="/planes" className="hover:text-[#D4AF37] transition-colors" onClick={() => setIsMenuOpen(false)}>Planes</Link>
            <div className="h-px bg-gray-200 my-2"></div>
            <Link href="/login" className="hover:text-[#D4AF37] transition-colors" onClick={() => setIsMenuOpen(false)}>Iniciar Sesión</Link>
            <Link href="/register" className="sm:hidden hover:text-[#D4AF37] transition-colors" onClick={() => setIsMenuOpen(false)}>Crear Cuenta</Link>
          </div>
        )}
      </div>
    </>
  );
}
