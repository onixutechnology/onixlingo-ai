'use client';

import React from 'react';

export default function AnimatedMeshBackground({ className = "fixed inset-0 z-[-1]" }: { className?: string }) {
  // Panel de hexágonos teselado continuo, difuminado y sutil para no competir con el contenido
  const hexSvg = `<svg width="69.282" height="120" viewBox="0 0 69.282 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="rgba(147,51,234,0.20)" />
        <stop offset="50%" stop-color="rgba(14,165,233,0.18)" />
        <stop offset="100%" stop-color="rgba(212,175,55,0.20)" />
      </linearGradient>
    </defs>
    <path d="M34.641 0L69.282 20V60L34.641 80L0 60V20ZM34.641 80V120" fill="rgba(14,165,233,0.015)" stroke="url(#hexGrad)" stroke-width="1.25"/>
    <path d="M34.641 9L61.487 24.5V55.5L34.641 71L7.794 55.5V24.5Z" fill="none" stroke="rgba(14,165,233,0.09)" stroke-width="0.75"/>
    <path d="M0 69L26.847 84.5V115.5L0 131M69.282 69L42.435 84.5V115.5L69.282 131M0 -51L26.847 -35.5V-4.5L0 11M69.282 -51L42.435 -35.5V-4.5L69.282 11" fill="none" stroke="rgba(147,51,234,0.08)" stroke-width="0.75"/>
    <circle cx="34.641" cy="0" r="1.6" fill="rgba(147,51,234,0.18)"/>
    <circle cx="34.641" cy="80" r="1.6" fill="rgba(14,165,233,0.18)"/>
    <circle cx="0" cy="60" r="1.4" fill="rgba(212,175,55,0.18)"/>
    <circle cx="69.282" cy="60" r="1.4" fill="rgba(212,175,55,0.18)"/>
  </svg>`;

  const bgUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(hexSvg)}")`;

  return (
    <div className={`${className} pointer-events-none overflow-hidden bg-white`}>
      {/* Capa 1: Iluminación volumétrica ambiental suave */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 18%, rgba(147,51,234,0.045) 0%, transparent 48%), radial-gradient(circle at 82% 28%, rgba(14,165,233,0.045) 0%, transparent 50%), radial-gradient(circle at 50% 82%, rgba(212,175,55,0.04) 0%, transparent 52%)',
        }}
      />

      {/* Capa 2: Panel de hexágonos difuminado y de baja saturación */}
      <div
        className="absolute inset-0 opacity-35 blur-[2.5px] scale-[1.03]"
        style={{
          backgroundImage: bgUrl,
          backgroundRepeat: 'repeat',
          backgroundSize: '86px 149px',
          backgroundPosition: 'center top',
        }}
      />

      {/* Velo esmerilado suave para atenuar color y mejorar legibilidad */}
      <div
        className="absolute inset-0 pointer-events-none backdrop-blur-[2px]"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.62) 100%)',
        }}
      />
    </div>
  );
}
