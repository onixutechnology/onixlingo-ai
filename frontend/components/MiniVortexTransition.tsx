'use client';
import { motion } from 'framer-motion';

export default function MiniVortexTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.94 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.09, ease: 'easeOut' }}
      className="w-full relative z-10"
    >
      {children}
    </motion.div>
  );
}
