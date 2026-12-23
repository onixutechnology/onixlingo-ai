'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Home, BookOpen, Crown, Briefcase, User, Smartphone, Monitor, Lock, X } from 'lucide-react';
import { checkAndFireScheduledReminders } from '@/lib/pwaNotifications';
import { getAuthToken } from '@/lib/apiClient';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Inicio', icon: Home, requiresAuth: false, match: (p: string) => p === '/' || p === '/dashboard' },
  { href: '/dashboard/vocabulary', label: 'Vocab', icon: BookOpen, requiresAuth: true, match: (p: string) => p.startsWith('/dashboard/vocabulary') || p.startsWith('/vocabulario') },
  { href: '/dashboard/chess', label: 'Ajedrez', icon: Crown, requiresAuth: true, match: (p: string) => p.startsWith('/dashboard/chess') },
  { href: '/dashboard/pro', label: 'Exec', icon: Briefcase, requiresAuth: true, match: (p: string) => p.startsWith('/dashboard/pro') || p.startsWith('/programa-ejecutivo') },
  { href: '/dashboard/profile', label: 'Perfil', icon: User, requiresAuth: false, match: (p: string) => p.startsWith('/dashboard/profile') || p.startsWith('/login') },
];

export default function PwaAppShell() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [mode, setMode] = useState<'web' | 'frame' | 'app'>('web');
  const [frameUrl, setFrameUrl] = useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  useEffect(() => {
    const syncAuth = () => {
      const authed = Boolean(getAuthToken());
      setIsAuthenticated(authed);
      if (authed) {
        setLockedNotice(null);
      }
    };

    syncAuth();
    window.addEventListener('focus', syncAuth);
    document.addEventListener('visibilitychange', syncAuth);
    return () => {
      window.removeEventListener('focus', syncAuth);
      document.removeEventListener('visibilitychange', syncAuth);
    };
  }, [pathname]);

  useEffect(() => {
    if (!lockedNotice) return;
    const timer = window.setTimeout(() => setLockedNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [lockedNotice]);

  useEffect(() => {
    const isPort2999 = window.location.port === '2999';
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    const isInIframe = window.self !== window.top;
    const isDesktop = window.innerWidth > 520;

    if (!isPort2999 && !isStandalone) {
      setMode('web');
      delete document.body.dataset.pwaApp;
      return;
    }

    if (isPort2999 && isDesktop && !isInIframe && !isStandalone) {
      setFrameUrl(`${window.location.pathname}${window.location.search}`);
      setMode('frame');
      document.body.style.overflow = 'hidden';
      delete document.body.dataset.pwaApp;
      return () => {
        document.body.style.overflow = '';
      };
    }

    setMode('app');
    document.documentElement.dataset.pwaApp = 'true';
    document.body.dataset.pwaApp = 'true';
    return () => {
      delete document.documentElement.dataset.pwaApp;
      delete document.body.dataset.pwaApp;
    };
  }, []);

  useEffect(() => {
    if (mode !== 'app') return;
    if (isAuthenticated && pathname === '/') {
      router.replace('/dashboard');
    }
  }, [mode, isAuthenticated, pathname, router]);

  useEffect(() => {
    if (mode !== 'app') return;
    checkAndFireScheduledReminders();
    const interval = window.setInterval(checkAndFireScheduledReminders, 30000);
    return () => window.clearInterval(interval);
  }, [mode]);

  if (mode === 'web') return null;

  if (mode === 'frame') {
    return (
      <div
        className="fixed inset-0 flex flex-col items-center justify-center p-4 gap-3"
        style={{
          zIndex: 9999,
          background: 'radial-gradient(circle at top, #1e293b 0%, #0f172a 70%, #020617 100%)',
        }}
      >
        {/* Barra superior de control del simulador móvil */}
        <div
          className="flex items-center gap-3 text-white px-4 py-1.5 rounded-full text-xs font-bold"
          style={{
            backgroundColor: 'rgba(30, 41, 59, 0.92)',
            border: '1px solid rgba(148, 163, 184, 0.3)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <span className="flex items-center gap-1.5" style={{ color: '#D4AF37' }}>
            <Smartphone size={14} /> OnixLingo App (PWA)
          </span>
          <span style={{ color: '#64748b' }}>|</span>
          <button
            type="button"
            onClick={() => {
              document.body.style.overflow = '';
              setMode('app');
              document.body.dataset.pwaApp = 'true';
            }}
            className="flex items-center gap-1 text-white hover:opacity-80 transition-opacity"
          >
            <Monitor size={13} /> Expandir
          </button>
        </div>

        {/* Marco real de celular (viewport real de 412px) */}
        <div
          className="relative"
          style={{
            width: '412px',
            height: 'min(902px, calc(100vh - 64px))',
            backgroundColor: '#09090b',
            borderRadius: '40px',
            padding: '8px',
            boxShadow: '0 0 0 2px #334155, 0 30px 90px rgba(0, 0, 0, 0.7)',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#ffffff',
              borderRadius: '32px',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <iframe
              src={frameUrl || '/'}
              title="OnixLingo PWA Mobile View"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                display: 'block',
                backgroundColor: '#ffffff',
              }}
              allow="microphone; camera; clipboard-write"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {lockedNotice && !isAuthenticated && (
        <div
          role="alert"
          className="fixed left-3 right-3 max-w-md mx-auto rounded-2xl px-3.5 py-3 flex items-center justify-between gap-3 shadow-xl border"
          style={{
            zIndex: 95,
            bottom: 'calc(5.25rem + env(safe-area-inset-bottom, 0px))',
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderColor: 'rgba(212, 175, 55, 0.55)',
            color: '#0f172a',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'rgba(212, 175, 55, 0.14)', color: '#b5952f' }}
            >
              <Lock size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold leading-tight text-slate-900">
                Inicia sesión primero
              </p>
              <p className="text-[11px] leading-snug text-slate-600 mt-0.5">
                Debes iniciar sesión para desbloquear e interactuar con {lockedNotice}.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href="/login"
              onClick={() => setLockedNotice(null)}
              className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#D4AF37', color: '#0f172a' }}
            >
              Ir a login
            </Link>
            <button
              type="button"
              onClick={() => setLockedNotice(null)}
              aria-label="Cerrar aviso"
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      <nav
        aria-label="Navegación de aplicación"
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200"
        style={{
          zIndex: 90,
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.08)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <div className="max-w-lg mx-auto h-[72px] px-2 flex items-center justify-around">
          {NAV_ITEMS.map(({ href, label, icon: Icon, requiresAuth, match }) => {
            const locked = requiresAuth && !isAuthenticated;
            const active = !locked && match(pathname);

            if (locked) {
              return (
                <button
                  key={href}
                  type="button"
                  aria-disabled="true"
                  title="Inicia sesión primero para desbloquear"
                  onClick={() => setLockedNotice(label)}
                  className="relative flex flex-col items-center justify-center gap-1 w-[72px] h-14 rounded-xl transition-all active:scale-95 cursor-not-allowed"
                  style={{
                    color: '#94a3b8',
                    backgroundColor: 'transparent',
                    fontWeight: 600,
                    opacity: 0.72,
                  }}
                >
                  <span className="relative inline-flex items-center justify-center">
                    <Icon size={24} strokeWidth={2} />
                    <span
                      className="absolute -top-1 -right-2.5 w-[17px] h-[17px] rounded-full flex items-center justify-center"
                      style={{ backgroundColor: '#f1f5f9', color: '#64748b', border: '1px solid #cbd5e1' }}
                    >
                      <Lock size={10} strokeWidth={2.5} />
                    </span>
                  </span>
                  <span className="text-[13px] leading-none tracking-tight">{label}</span>
                </button>
              );
            }

            const targetHref = href === '/dashboard' && !isAuthenticated ? '/' : href;

            return (
              <Link
                key={href}
                href={targetHref}
                className="flex flex-col items-center justify-center gap-1 w-[72px] h-14 rounded-xl transition-all active:scale-95"
                style={{
                  color: active ? '#b5952f' : '#000000',
                  backgroundColor: active ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                  fontWeight: active ? 800 : 600,
                }}
              >
                <Icon size={24} strokeWidth={active ? 2.5 : 2} />
                <span className="text-[13px] leading-none tracking-tight">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
