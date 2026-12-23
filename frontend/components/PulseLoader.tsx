'use client';

import React from 'react';

export function PulseLoader({ text = 'Cargando...' }: { text?: string }) {
  void text;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-transparent relative w-full h-full overflow-hidden">
      {/* Fondo atmosférico 3D detrás de la esfera */}
      <div
        className="absolute w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.22) 0%, rgba(56,189,248,0.14) 38%, rgba(212,175,55,0.08) 62%, transparent 75%)',
          filter: 'blur(18px)',
        }}
      />

      <div
        className="relative flex items-center justify-center w-56 h-56 mb-6"
        style={{ perspective: '950px', transformStyle: 'preserve-3d' }}
      >
        {/* Explosión de rayos volumétricos 3D */}
        <div
          className="absolute w-44 h-44 rounded-full pointer-events-none animate-spin opacity-55"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(168,85,247,0.28) 20deg, transparent 45deg, rgba(56,189,248,0.28) 120deg, transparent 150deg, rgba(212,175,55,0.25) 230deg, transparent 265deg, rgba(168,85,247,0.25) 320deg, transparent 360deg)',
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 18%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 18%, transparent 72%)',
            animationDuration: '7s',
          }}
        />

        {/* Ondas expansivas / explosión 3D en el plano del suelo */}
        <div
          className="absolute w-48 h-48 flex items-center justify-center pointer-events-none"
          style={{
            transform: 'translateY(52px) rotateX(74deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="absolute w-full h-full rounded-full border-[3px] border-purple-500/70 shadow-[0_0_24px_rgba(168,85,247,0.55)] animate-ping"
            style={{ animationDuration: '2.2s' }}
          />
          <div
            className="absolute w-4/5 h-4/5 rounded-full border-[2.5px] border-sky-400/75 shadow-[0_0_20px_rgba(56,189,248,0.55)] animate-ping"
            style={{ animationDuration: '2.2s', animationDelay: '0.55s' }}
          />
          <div
            className="absolute w-3/5 h-3/5 rounded-full border-2 border-amber-400/65 shadow-[0_0_16px_rgba(251,191,36,0.5)] animate-ping"
            style={{ animationDuration: '2.2s', animationDelay: '1.1s' }}
          />
          {/* Sombra 3D proyectada en el piso */}
          <div className="w-16 h-16 rounded-full bg-purple-950/30 blur-md animate-pulse" />
        </div>

        {/* Explosión secundaria en plano diagonal 3D */}
        <div
          className="absolute w-40 h-40 flex items-center justify-center pointer-events-none"
          style={{
            transform: 'rotateX(52deg) rotateY(35deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="w-full h-full rounded-full border-2 border-purple-400/50 animate-ping"
            style={{ animationDuration: '2.4s', animationDelay: '0.3s' }}
          />
        </div>

        {/* Anillo orbital 3D 1 - Morado */}
        <div
          className="absolute w-36 h-36 pointer-events-none"
          style={{
            transform: 'rotateX(66deg) rotateY(22deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="w-full h-full rounded-full border-[3px] border-purple-500/85 border-t-purple-200 shadow-[0_0_24px_rgba(168,85,247,0.65),inset_0_0_14px_rgba(168,85,247,0.4)] animate-spin"
            style={{ animationDuration: '2.6s' }}
          >
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-white to-purple-400 shadow-[0_0_14px_#c084fc] -mt-1.5 mx-auto" />
          </div>
        </div>

        {/* Anillo orbital 3D 2 - Azul cielo */}
        <div
          className="absolute w-32 h-32 pointer-events-none"
          style={{
            transform: 'rotateX(64deg) rotateY(-38deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="w-full h-full rounded-full border-[2.5px] border-sky-400/85 border-b-sky-100 shadow-[0_0_20px_rgba(56,189,248,0.6),inset_0_0_12px_rgba(56,189,248,0.35)] animate-spin"
            style={{ animationDuration: '2.1s', animationDirection: 'reverse' }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-white to-sky-400 shadow-[0_0_12px_#38bdf8] mx-auto mt-[120px]" />
          </div>
        </div>

        {/* Anillo orbital 3D 3 - Dorado */}
        <div
          className="absolute w-28 h-28 pointer-events-none"
          style={{
            transform: 'rotateX(-58deg) rotateY(48deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="w-full h-full rounded-full border-2 border-dashed border-amber-400/80 shadow-[0_0_16px_rgba(212,175,55,0.45)] animate-spin"
            style={{ animationDuration: '3.4s' }}
          />
        </div>

        {/* Esfera central 3D volumétrica */}
        <div
          className="relative w-14 h-14 rounded-full animate-pulse"
          style={{
            background:
              'radial-gradient(circle at 30% 26%, #ffffff 0%, #f5d0fe 16%, #c084fc 38%, #7e22ce 72%, #3b0764 100%)',
            boxShadow:
              '0 14px 34px rgba(147, 51, 234, 0.65), 0 0 32px rgba(168, 85, 247, 0.75), inset -5px -7px 14px rgba(25, 5, 55, 0.65), inset 3px 3px 10px rgba(255, 255, 255, 0.7)',
          }}
        >
          <div
            className="absolute top-2 left-3 w-4 h-2.5 rounded-full bg-white/85 blur-[0.5px]"
            style={{ transform: 'rotate(-25deg)' }}
          />
        </div>
      </div>
    </div>
  );
}
