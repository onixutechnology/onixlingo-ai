'use client';

import React from 'react';

export default function AnimatedMeshBackground({ className = "fixed inset-0 z-[-1]" }: { className?: string }) {
  const hexSvg = `<svg width="120" height="207.846" viewBox="0 0 120 207.846" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="rgba(147,51,234,0.55)" />
        <stop offset="50%" stop-color="rgba(14,165,233,0.45)" />
        <stop offset="100%" stop-color="rgba(212,175,55,0.45)" />
      </linearGradient>
    </defs>
    <path d="M60 0l51.96 30v60L60 120 8.04 90V30z M120 103.923l51.96 30v60L120 223.923 68.04 193.923v-60z M0 103.923l51.96 30v60L0 223.923 -51.96 193.923v-60z" fill="rgba(147,51,234,0.025)" stroke="url(#hexGrad)" stroke-width="1.8"/>
    <path d="M60 14l39.8 23v46L60 106 20.2 83V37z" fill="none" stroke="rgba(14,165,233,0.22)" stroke-width="0.9"/>
    <circle cx="60" cy="0" r="2.5" fill="rgba(147,51,234,0.45)"/>
    <circle cx="60" cy="120" r="2.5" fill="rgba(14,165,233,0.45)"/>
    <circle cx="8.04" cy="30" r="2" fill="rgba(212,175,55,0.45)"/>
    <circle cx="111.96" cy="90" r="2" fill="rgba(212,175,55,0.45)"/>
  </svg>`;

  const bgUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(hexSvg)}")`;

  const isoPrismSvg = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="32,4 58,19 32,34 6,19" fill="rgba(255,255,255,0.65)" stroke="rgba(147,51,234,0.35)" stroke-width="1.2"/>
    <polygon points="6,19 32,34 32,60 6,45" fill="rgba(14,165,233,0.08)" stroke="rgba(14,165,233,0.32)" stroke-width="1.2"/>
    <polygon points="58,19 32,34 32,60 58,45" fill="rgba(212,175,55,0.09)" stroke="rgba(212,175,55,0.35)" stroke-width="1.2"/>
  </svg>`;
  const prismUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(isoPrismSvg)}")`;

  return (
    <div className={`${className} pointer-events-none overflow-hidden bg-white flex items-center justify-center`}>
      {/* Capa 1: Iluminación volumétrica ambiental */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(147,51,234,0.09) 0%, transparent 45%), radial-gradient(circle at 82% 28%, rgba(14,165,233,0.09) 0%, transparent 48%), radial-gradient(circle at 50% 80%, rgba(212,175,55,0.08) 0%, transparent 50%)',
        }}
      />

      {/* Capa 2: Piso 3D en perspectiva con hexágonos detallados y nodos */}
      <div
        className="absolute inset-x-[-60vw] bottom-[-20vh] h-[140vh]"
        style={{ perspective: '900px' }}
      >
        <div
          className="w-full h-full opacity-40"
          style={{
            backgroundImage: bgUrl,
            backgroundSize: '120px 207.846px',
            transform: 'rotateX(66deg) scale(1.35)',
            transformOrigin: 'center bottom',
            animation: 'onixlingoGridMove 24s linear infinite',
          }}
        />
      </div>

      {/* Capa 3: Techo 3D sutil para profundidad arquitectónica */}
      <div
        className="absolute inset-x-[-60vw] top-[-35vh] h-[95vh]"
        style={{ perspective: '900px' }}
      >
        <div
          className="w-full h-full opacity-15"
          style={{
            backgroundImage: bgUrl,
            backgroundSize: '120px 207.846px',
            transform: 'rotateX(-66deg) scale(1.25)',
            transformOrigin: 'center top',
            animation: 'onixlingoGridMoveReverse 30s linear infinite',
          }}
        />
      </div>

      {/* Capa 4: Prismas isométricos 3D flotantes */}
      <div
        className="absolute top-[16%] left-[10%] w-14 h-14 opacity-55"
        style={{
          backgroundImage: prismUrl,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          animation: 'onixPrismFloat 8s ease-in-out infinite',
          filter: 'drop-shadow(0 12px 18px rgba(147,51,234,0.14))',
        }}
      />
      <div
        className="absolute top-[28%] right-[12%] w-11 h-11 opacity-50"
        style={{
          backgroundImage: prismUrl,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          animation: 'onixPrismFloat 10s ease-in-out infinite reverse',
          filter: 'drop-shadow(0 10px 16px rgba(14,165,233,0.16))',
        }}
      />
      <div
        className="absolute bottom-[22%] left-[18%] w-10 h-10 opacity-45"
        style={{
          backgroundImage: prismUrl,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          animation: 'onixPrismFloat 9s ease-in-out infinite 1.5s',
          filter: 'drop-shadow(0 10px 14px rgba(212,175,55,0.16))',
        }}
      />
      <div
        className="absolute bottom-[18%] right-[18%] w-16 h-16 opacity-40"
        style={{
          backgroundImage: prismUrl,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          animation: 'onixPrismFloat 11s ease-in-out infinite 0.7s',
          filter: 'drop-shadow(0 14px 20px rgba(147,51,234,0.12))',
        }}
      />

      {/* Viñeta de horizonte para integrar profundidad */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.08) 28%, rgba(255,255,255,0.05) 72%, rgba(255,255,255,0.92) 100%)',
        }}
      />

      <style>{`
        @keyframes onixlingoGridMove {
          0%   { transform: rotateX(66deg) scale(1.35) translate3d(0, 0, 0); }
          100% { transform: rotateX(66deg) scale(1.35) translate3d(0, 207.846px, 0); }
        }
        @keyframes onixlingoGridMoveReverse {
          0%   { transform: rotateX(-66deg) scale(1.25) translate3d(0, 207.846px, 0); }
          100% { transform: rotateX(-66deg) scale(1.25) translate3d(0, 0, 0); }
        }
        @keyframes onixPrismFloat {
          0%, 100% { transform: translate3d(0, 0px, 0) rotate(0deg) scale(1); }
          50% { transform: translate3d(0, -14px, 0) rotate(8deg) scale(1.06); }
        }
      `}</style>
    </div>
  );
}
