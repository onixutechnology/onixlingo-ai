'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'w-10 h-10 sm:w-11 sm:h-11' }: BrandLogoProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const modal = open && mounted ? createPortal(
    <div
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
      }}
      className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-amber-300 rounded-2xl p-5 sm:p-7 max-w-[320px] sm:max-w-sm w-full max-h-[85vh] overflow-y-auto shadow-2xl relative flex flex-col items-center text-center"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-black transition-colors"
          aria-label="Cerrar"
        >
          <X size={16} />
        </button>

        <img
          src="/onixlingo-logo.png?v=2"
          alt="OnixLingo Emblema"
          className="w-44 h-44 sm:w-56 sm:h-56 object-contain mb-3 drop-shadow-md mt-2"
        />
        <h3 className="text-base sm:text-lg font-black uppercase tracking-widest text-black">
          ONIX<span className="text-amber-700">LINGO</span>
        </h3>
        <p className="text-xs font-semibold text-slate-600 mt-1">
          Idiomas, Estrategia y Alta Dirección
        </p>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        title="Ver emblema OnixLingo"
        aria-label="Ver emblema OnixLingo"
        className="shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform focus:outline-none"
      >
        <img
          src="/onixlingo-logo.png?v=2"
          alt="OnixLingo"
          className={`${className} object-contain`}
        />
      </button>

      {modal}
    </>
  );
}
