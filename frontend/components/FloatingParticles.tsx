"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

export default function FloatingParticles({
  className = "fixed inset-0 overflow-hidden pointer-events-none z-0",
}: {
  className?: string;
}) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      size: Math.random() * 9 + 4, // 4px a 13px
      x: Math.random() * 100, // % ancho
      y: Math.random() * 100, // % alto del viewport
      duration: Math.random() * 40 + 30, // 30s a 70s
      delay: Math.random() * 5,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className={className}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: "#000000",
            boxShadow: "0 0 15px 5px rgba(212, 175, 55, 0.4)",
            left: `${p.x}%`,
            top: `${p.y}%`,
            willChange: "transform, opacity",
          }}
          animate={{
            y: [0, -50, 0, 50, 0],
            x: [0, 30, 0, -30, 0],
            opacity: [0.25, 0.75, 0.25],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
