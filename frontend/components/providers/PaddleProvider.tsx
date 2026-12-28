'use client';

import { useEffect, useState } from 'react';
import type { Paddle } from '@paddle/paddle-js';

export function PaddleProvider({ children }: { children: React.ReactNode }) {
  const [paddleInfo, setPaddleInfo] = useState<Paddle | undefined>();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Evitamos inicializar dos veces o en el cascarón externo del simulador móvil
    if (paddleInfo) return;
    const isOuterPwaShell =
      typeof window !== 'undefined' &&
      window.location.port === '2999' &&
      window.innerWidth > 520 &&
      window.self === window.top &&
      !window.matchMedia('(display-mode: standalone)').matches;
    if (isOuterPwaShell) return;

    let cancelled = false;
    const init = async () => {
      try {
        const { initializePaddle } = await import('@paddle/paddle-js');
        if (cancelled) return;
        const paddleInstance = await initializePaddle({
          environment: (process.env.NEXT_PUBLIC_PADDLE_ENV as 'sandbox' | 'production') || 'sandbox',
          token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || '',
          checkout: {
            settings: {
              displayMode: 'overlay',
              theme: 'light',
              locale: 'es'
            }
          },
          eventCallback: (event) => {
            if (event.name === 'checkout.completed') {
              // Recarga la página automáticamente para que el frontend 
              // descargue el nuevo estado (PRO/EXECUTIVE) de la base de datos
              window.location.href = '/dashboard?payment=success';
            }
          }
        });

        if (paddleInstance) {
          setPaddleInfo(paddleInstance);
          (window as any).Paddle = paddleInstance;
        } else {
          throw new Error('Paddle instance is undefined');
        }
      } catch (err) {
        setError('No se pudo cargar el sistema de pagos. Por favor, desactiva tu AdBlocker e intenta de nuevo.');
      }
    };

    const timer = window.setTimeout(init, 900);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [paddleInfo]);

  // Si hay un error crítico (ej. AdBlocker bloqueando el script), podríamos mostrar una alerta sutil
  return (
    <>
      {error && (
        <div className="fixed bottom-4 right-4 z-[9999] bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-4 rounded-none shadow-2xl max-w-sm animate-in slide-in-from-right">
          <p className="text-[#D4AF37] text-sm font-medium">
            ⚠️ {error}
          </p>
        </div>
      )}
      {children}
    </>
  );
}
