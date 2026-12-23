'use client';
import { motion } from 'framer-motion';

export default function MiniVortexTransition({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 0, display: 'none' }}
        transition={{ duration: 0.22, delay: 0.04, ease: 'easeOut' }}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none"
        style={{
          perspective: '900px',
          willChange: 'opacity',
          background:
            'radial-gradient(circle at center, rgba(255,255,255,0.96) 0%, rgba(248,250,252,0.9) 60%, transparent 100%)',
        }}
      >
        {/* Rayos volumétricos ligeros */}
        <motion.div
          initial={{ scale: 0.3, rotate: 0, opacity: 0.75 }}
          animate={{ scale: 2.2, rotate: 45, opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="absolute w-56 h-56 rounded-full pointer-events-none"
          style={{
            willChange: 'transform, opacity',
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(212,175,55,0.3) 20deg, transparent 45deg, rgba(147,51,234,0.22) 120deg, transparent 150deg, rgba(14,165,233,0.25) 230deg, transparent 265deg, rgba(212,175,55,0.25) 320deg, transparent 360deg)',
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 15%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 15%, transparent 70%)',
          }}
        />

        {/* Núcleo 3D rápido */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0.9 }}
          animate={{ scale: 7, opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="absolute w-5 h-5 rounded-full"
          style={{
            willChange: 'transform, opacity',
            background: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #f3e5ab 40%, #d4af37 100%)',
          }}
        />

        {/* Anillo 3D dorado */}
        <motion.div
          initial={{ scale: 0.4, rotateX: 65, rotateZ: -90, opacity: 0.85 }}
          animate={{ scale: 10, rotateZ: 90, opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="absolute w-10 h-10 rounded-full border-t-[3px] border-l-[3px] border-[#D4AF37]"
          style={{ willChange: 'transform, opacity' }}
        />

        {/* Anillo 3D azul */}
        <motion.div
          initial={{ scale: 0.4, rotateX: -50, rotateZ: 90, opacity: 0.75 }}
          animate={{ scale: 12, rotateZ: -90, opacity: 0 }}
          transition={{ duration: 0.26, ease: 'easeOut' }}
          className="absolute w-8 h-8 rounded-full border-b-[2px] border-r-[2px] border-sky-400"
          style={{ willChange: 'transform, opacity' }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0.85 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.14, ease: 'easeOut' }}
        className="w-full relative z-10"
      >
        {children}
      </motion.div>
    </>
  );
}
