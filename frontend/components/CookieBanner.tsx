"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Verificar si el usuario ya aceptó las cookies
    const cookieConsent = localStorage.getItem('onixlingo_cookie_consent');
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('onixlingo_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem('onixlingo_cookie_consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="onix-cookie-banner fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.12)] p-2.5 md:p-4 animate-fade-in-up">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        
        <div className="flex-1 w-full">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-bold text-black uppercase tracking-widest text-[11px] md:text-xs">Política de Cookies</span>
            <button
              onClick={declineCookies}
              aria-label="Cerrar aviso de cookies"
              className="text-black hover:opacity-70 transition-opacity md:hidden p-0.5"
            >
              <X size={14} />
            </button>
          </div>
          <p className="text-black text-[10px] md:text-xs leading-snug">
            Utilizamos cookies propias y de terceros, incluyendo Google AdSense, para analizar el tráfico, personalizar contenido y mostrar anuncios relevantes. Al hacer clic en "Aceptar", consientes el uso de todas las cookies. Consulta nuestra{' '}
            <Link href="/legal/cookies" className="text-[#D4AF37] hover:underline font-bold">
              Política de Cookies
            </Link>{' '}
            para más información.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full md:w-auto mt-0.5 md:mt-0">
          <button 
            onClick={declineCookies}
            className="flex-1 md:flex-none border border-slate-300 bg-white text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 hover:bg-gray-50 transition-colors"
          >
            Rechazar
          </button>
          <button 
            onClick={acceptCookies}
            className="flex-1 md:flex-none bg-[#D4AF37] border border-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 hover:bg-[#b5952f] transition-colors shadow-sm"
          >
            Aceptar
          </button>
          <button 
            onClick={declineCookies}
            aria-label="Cerrar aviso de cookies"
            className="text-black hover:opacity-70 transition-opacity hidden md:block ml-1"
          >
            <X size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
