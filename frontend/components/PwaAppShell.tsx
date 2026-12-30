'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Home, BookOpen, Crown, Briefcase, User, Smartphone, Monitor, Lock, X, Play, ChevronRight, Clock, CheckCircle2 } from 'lucide-react';
import { checkAndFireScheduledReminders } from '@/lib/pwaNotifications';
import apiClient, { getAuthToken } from '@/lib/apiClient';
import {
  getPausedLessons,
  removePausedLesson,
  formatPausedRelativeTime,
  type PausedLessonItem,
} from '@/lib/resumeLessons';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Inicio', icon: Home, requiresAuth: false, match: (p: string) => p === '/' || p === '/dashboard' },
  { href: '/dashboard/vocabulary', label: 'Vocab', icon: BookOpen, requiresAuth: true, match: (p: string) => p.startsWith('/dashboard/vocabulary') || p.startsWith('/vocabulario') },
  { href: '/dashboard/chess', label: 'Ajedrez', icon: Crown, requiresAuth: true, match: (p: string) => p.startsWith('/dashboard/chess') },
  { href: '/dashboard/pro', label: 'Exec', icon: Briefcase, requiresAuth: true, match: (p: string) => p === '/dashboard/pro' || p.startsWith('/dashboard/pro/') || p.startsWith('/programa-ejecutivo') },
  { href: '/dashboard/profile', label: 'Perfil', icon: User, requiresAuth: false, match: (p: string) => p === '/dashboard/profile' || p.startsWith('/dashboard/profile/') || p.startsWith('/login') },
];

export default function PwaAppShell() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [mode, setMode] = useState<'web' | 'frame' | 'app'>('web');
  const [expandedFromFrame, setExpandedFromFrame] = useState(false);
  const [frameUrl, setFrameUrl] = useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [pausedLessons, setPausedLessons] = useState<PausedLessonItem[]>([]);
  const [desktopModeNotice, setDesktopModeNotice] = useState<boolean>(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [recentLessons, setRecentLessons] = useState<Array<{ id: string; section: string; href: string; score: number; updatedAt: string }>>([]);
  const [loadingRecent, setLoadingRecent] = useState(false);

  useEffect(() => {
    if (!resumeModalOpen || !isAuthenticated) return;
    let active = true;
    const loadRecent = async () => {
      setLoadingRecent(true);
      try {
        const [mapSettled, chessSettled] = await Promise.allSettled([
          apiClient.get('/progress/map'),
          apiClient.get('/chess/progress'),
        ]);
        const map = mapSettled.status === 'fulfilled' ? (mapSettled.value.data || {}) : {};
        const chessIds: string[] = chessSettled.status === 'fulfilled' ? (chessSettled.value.data?.completed_lessons || []) : [];

        const formatList = (arr: any[], section: string, makeHref: (id: string) => string) =>
          (arr || [])
            .filter((p: any) => p.status === 'completed')
            .map((p: any) => ({
              id: p.lesson_id,
              section,
              href: makeHref(p.lesson_id),
              score: p.score ?? 100,
              updatedAt: p.updated_at || '',
            }));
        const chessFormatted = chessIds.map((id: string) => ({
          id,
          section: 'Ajedrez',
          href: `/dashboard/chess/practice?lessonId=${id}`,
          score: 100,
          updatedAt: '',
        }));
        const merged = [
          ...formatList(map.standard, 'Inicio', (id) => `/lesson/${id}`),
          ...formatList(map.pro, 'Exec', (id) => `/lesson/${id}?type=pro`),
          ...formatList(map.vocab, 'Vocab', (id) => `/lesson/vocabulary/${id}`),
          ...chessFormatted,
        ].sort((a, b) => (b.updatedAt ? new Date(b.updatedAt).getTime() : 0) - (a.updatedAt ? new Date(a.updatedAt).getTime() : 0));
        if (active) setRecentLessons(merged.slice(0, 12));
      } catch {
        // silent fallback
      } finally {
        if (active) setLoadingRecent(false);
      }
    };
    loadRecent();
    return () => { active = false; };
  }, [resumeModalOpen, isAuthenticated]);

  useEffect(() => {
    const syncAuth = () => {
      const authed = Boolean(getAuthToken());
      setIsAuthenticated(authed);
      if (authed) {
        setLockedNotice(null);
      }
      try {
        setPausedLessons(getPausedLessons());
      } catch {
        setPausedLessons([]);
      }
    };

    syncAuth();
    window.addEventListener('focus', syncAuth);
    window.addEventListener('onix_login', syncAuth);
    window.addEventListener('onix_logout', syncAuth);
    window.addEventListener('onix_resume_updated', syncAuth);
    window.addEventListener('storage', syncAuth);
    document.addEventListener('visibilitychange', syncAuth);
    return () => {
      window.removeEventListener('focus', syncAuth);
      window.removeEventListener('onix_login', syncAuth);
      window.removeEventListener('onix_logout', syncAuth);
      window.removeEventListener('onix_resume_updated', syncAuth);
      window.removeEventListener('storage', syncAuth);
      document.removeEventListener('visibilitychange', syncAuth);
    };
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    if (process.env.NODE_ENV === 'development') {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((reg) => reg.unregister());
      }).catch(() => { });
      if ('caches' in window) {
        caches.keys().then((keys) => {
          keys.forEach((key) => caches.delete(key));
        }).catch(() => { });
      }
      return;
    }

    let hadController = Boolean(navigator.serviceWorker.controller);
    const onControllerChange = () => {
      if (hadController) {
        window.location.reload();
      }
      hadController = true;
    };
    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    navigator.serviceWorker.getRegistration().then((reg) => reg?.update()).catch(() => { });

    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
    };
  }, []);

  useEffect(() => {
    if (!lockedNotice) return;
    const timer = window.setTimeout(() => setLockedNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [lockedNotice]);

  useEffect(() => {
    const isPort2999 = window.location.port === '2999';
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    const isInIframe = window.self !== window.top;
    const isDesktop = window.innerWidth > 520;

    if (!isPort2999 && !isStandalone) {
      setMode('web');
      delete document.body.dataset.pwaApp;
      return;
    }

    if (isPort2999 && isDesktop && !isInIframe && !isStandalone) {
      let initialFrameUrl = `${window.location.pathname}${window.location.search}`;
      if (window.location.pathname === '/' && Boolean(getAuthToken())) {
        try {
          const lastRoute = localStorage.getItem('onix_pwa_last_route');
          if (lastRoute && lastRoute.startsWith('/')) {
            initialFrameUrl = lastRoute;
          }
        } catch { }
      }
      setFrameUrl(initialFrameUrl);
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
      return;
    }
    if (
      isAuthenticated &&
      pathname &&
      pathname !== '/' &&
      !pathname.startsWith('/login') &&
      !pathname.startsWith('/register')
    ) {
      try {
        localStorage.setItem('onix_pwa_last_route', `${window.location.pathname}${window.location.search}`);
      } catch { }
    }
  }, [mode, isAuthenticated, pathname, router]);

  useEffect(() => {
    if (mode !== 'app' || !isAuthenticated) return;
    const timer = window.setTimeout(() => {
      router.prefetch('/dashboard');
      router.prefetch('/dashboard/vocabulary');
      router.prefetch('/dashboard/chess');
      router.prefetch('/dashboard/pro');
      router.prefetch('/dashboard/profile');
    }, 350);
    return () => window.clearTimeout(timer);
  }, [mode, isAuthenticated, router]);

  useEffect(() => {
    if (mode !== 'app') return;
    checkAndFireScheduledReminders();
    const interval = window.setInterval(checkAndFireScheduledReminders, 30000);
    return () => window.clearInterval(interval);
  }, [mode]);

  useEffect(() => {
    if (mode === 'frame') {
      setDesktopModeNotice(false);
      return;
    }

    const DISMISS_KEY = 'onix_desktop_mode_notice_dismissed_at';
    const COOLDOWN_MS = 20 * 60 * 1000;
    let reappearTimer: number | undefined;

    const evaluateDesktopOnMobile = () => {
      const isCoarseTouch =
        window.matchMedia('(pointer: coarse)').matches &&
        window.matchMedia('(any-hover: none)').matches;
      const uaMobileHint = /Android|iPhone|iPod|Mobile/i.test(navigator.userAgent);
      const wideViewport = window.innerWidth >= 768;
      const smallPhysicalScreen = Math.min(window.screen.width, window.screen.height) < 600;
      const zoomedDesktopLayout = window.innerWidth > window.screen.width * 1.15;
      const androidDesktopSpoof =
        window.innerWidth === 980 ||
        (window.devicePixelRatio >= 2.25 && window.innerWidth >= 900 && isCoarseTouch);

      const isPhoneInDesktopMode =
        (isCoarseTouch || uaMobileHint) &&
        wideViewport &&
        (smallPhysicalScreen || zoomedDesktopLayout || androidDesktopSpoof);

      if (!isPhoneInDesktopMode) {
        setDesktopModeNotice(false);
        return;
      }

      try {
        const dismissedRaw = sessionStorage.getItem(DISMISS_KEY);
        if (dismissedRaw) {
          const elapsed = Date.now() - Number(dismissedRaw);
          if (!Number.isNaN(elapsed) && elapsed < COOLDOWN_MS) {
            setDesktopModeNotice(false);
            if (reappearTimer) window.clearTimeout(reappearTimer);
            reappearTimer = window.setTimeout(evaluateDesktopOnMobile, COOLDOWN_MS - elapsed + 100);
            return;
          }
        }
      } catch { }

      setDesktopModeNotice(true);
    };

    evaluateDesktopOnMobile();
    window.addEventListener('resize', evaluateDesktopOnMobile);
    document.addEventListener('visibilitychange', evaluateDesktopOnMobile);
    const interval = window.setInterval(evaluateDesktopOnMobile, 60000);

    return () => {
      if (reappearTimer) window.clearTimeout(reappearTimer);
      window.clearInterval(interval);
      window.removeEventListener('resize', evaluateDesktopOnMobile);
      document.removeEventListener('visibilitychange', evaluateDesktopOnMobile);
    };
  }, [mode, pathname]);

  const dismissDesktopModeNotice = () => {
    try {
      sessionStorage.setItem('onix_desktop_mode_notice_dismissed_at', String(Date.now()));
    } catch { }
    setDesktopModeNotice(false);
  };

  const desktopModeBanner = desktopModeNotice ? (
    <div
      role="status"
      className="fixed top-3 left-3 right-3 max-w-xl mx-auto rounded-xl px-4 py-3 flex items-center justify-between gap-3 shadow-xl border-2 border-amber-400 bg-white text-slate-900"
      style={{ zIndex: 98 }}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
          <Smartphone size={17} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-wide text-black">
            Vista de escritorio detectada en celular
          </p>
          <p className="text-xs font-medium text-slate-800 leading-snug mt-0.5">
            Desactiva <strong>&quot;Sitio para computadora&quot;</strong> en el menú (⋮) de tu navegador y recarga para ver OnixLingo en tamaño móvil.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={dismissDesktopModeNotice}
        aria-label="Cerrar aviso de vista de escritorio"
        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-black text-[11px] font-black uppercase shrink-0 flex items-center gap-1 transition-colors"
      >
        <X size={13} /> Cerrar
      </button>
    </div>
  ) : null;

  if (mode === 'web') return desktopModeBanner;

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
              setExpandedFromFrame(true);
              setMode('app');
              document.documentElement.dataset.pwaApp = 'true';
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
      {desktopModeBanner}
      {expandedFromFrame && mode === 'app' && (
        <button
          type="button"
          onClick={() => {
            setFrameUrl(`${window.location.pathname}${window.location.search}`);
            setExpandedFromFrame(false);
            setMode('frame');
            document.body.style.overflow = 'hidden';
            delete document.documentElement.dataset.pwaApp;
            delete document.body.dataset.pwaApp;
          }}
          className="fixed left-4 px-3.5 py-2.5 rounded-full border bg-white hover:bg-slate-50 text-black text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-2 transition-transform active:scale-95"
          style={{
            zIndex: 92,
            bottom: 'calc(96px + env(safe-area-inset-bottom, 0px))',
            borderColor: 'rgba(212, 175, 55, 0.65)',
          }}
        >
          <Smartphone size={15} className="text-[#78590b]" />
          Vista Móvil
        </button>
      )}

      {isAuthenticated &&
        !pathname.startsWith('/lesson') &&
        !pathname.startsWith('/dashboard/chess/practice') &&
        !lockedNotice && (
          <button
            type="button"
            aria-label={pausedLessons.length > 0 ? 'Ver lecciones en pausa' : 'Estado de práctica'}
            onClick={() => setResumeModalOpen(true)}
            className="fixed right-4 rounded-full border flex items-center justify-center transition-transform active:scale-95"
            style={{
              zIndex: 92,
              width: '54px',
              height: '54px',
              bottom: 'calc(96px + env(safe-area-inset-bottom, 0px))',
              background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
              borderColor: 'rgba(191, 219, 254, 0.55)',
              color: '#ffffff',
              boxShadow: '0 10px 26px rgba(30, 58, 138, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.28)',
            }}
          >
            <Play size={23} fill="currentColor" className="ml-0.5" />
            {pausedLessons.length > 0 ? (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-amber-400 border-2 border-white text-slate-950 text-[10px] font-black flex items-center justify-center">
                {pausedLessons.length}
              </span>
            ) : (
              <span className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
            )}
          </button>
        )}

      {resumeModalOpen && isAuthenticated && (
        <div
          className="fixed inset-0 flex items-center justify-center pt-10 pb-4 px-3.5"
          style={{ zIndex: 110, backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(6px)' }}
          onClick={() => setResumeModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-[96%] max-w-[440px] h-[78vh] sm:h-[78vh] max-h-[88vh] flex flex-col rounded-2xl bg-white border border-[#D4AF37]/60 shadow-2xl text-black overflow-hidden"
          >
            {/* Cabecera compacta */}
            <div className="bg-gradient-to-r from-blue-50/90 via-white to-amber-50/70 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-7 h-7 rounded-lg text-white flex items-center justify-center shrink-0 shadow-xs"
                  style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)' }}
                >
                  <Play size={13} fill="currentColor" className="ml-0.5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-black text-black leading-tight tracking-tight truncate">
                    Historial de Lecciones
                  </h3>
                  <p className="text-[10px] font-semibold text-slate-600 leading-tight">
                    Retoma tus prácticas pausadas o repasa las recientes
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Cerrar modal"
                onClick={() => setResumeModalOpen(false)}
                className="p-1.5 rounded-lg text-black/60 hover:text-black hover:bg-slate-100 transition-colors shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Cuerpo optimizado: espacio amplio para 3 recuadros en pausa arriba y completadas abajo */}
            <div className="flex-1 min-h-0 flex flex-col divide-y divide-slate-200">
              {/* Sección superior: Múltiples lecciones en pausa (hasta 3 visibles simultáneamente) */}
              <div className="shrink-0 px-3.5 py-2.5 bg-slate-50/50 flex flex-col">
                <div className="flex items-center justify-between mb-1.5 shrink-0">
                  <p className="text-[10.5px] font-black uppercase tracking-widest text-slate-800">
                    1. Lecciones en pausa
                  </p>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300/80">
                    {pausedLessons.length}
                  </span>
                </div>

                {pausedLessons.length > 0 ? (
                  <div className="max-h-[42vh] overflow-y-auto space-y-1.5 pr-0.5">
                    {pausedLessons.map((item) => (
                      <div
                        key={item.href}
                        className="rounded-xl bg-white border border-blue-200/90 border-l-4 border-l-blue-600 px-2.5 py-2 shadow-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200 leading-none">
                                {item.section}
                              </span>
                              {item.progressLabel && (
                                <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 leading-none">
                                  {item.progressLabel}
                                </span>
                              )}
                              <span className="text-[9.5px] font-semibold text-slate-500 inline-flex items-center gap-1">
                                <Clock size={9.5} />
                                {formatPausedRelativeTime(item.timestamp)}
                              </span>
                            </div>
                            <p className="text-[12.5px] font-black text-black leading-snug line-clamp-1 mt-0.5">
                              {item.title}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setResumeModalOpen(false);
                              router.push(item.href);
                            }}
                            className="flex-1 py-1 px-2.5 rounded-lg text-white text-[10.5px] font-black uppercase tracking-wider flex items-center justify-center gap-1 shadow-xs transition-opacity hover:opacity-95"
                            style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)' }}
                          >
                            Retomar <ChevronRight size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPausedLessons(removePausedLesson(item.href, true));
                            }}
                            className="py-1 px-2.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-black text-[10.5px] font-black uppercase tracking-wider transition-colors"
                          >
                            Descartar
                          </button>
                        </div>
                      </div>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - pausedLessons.length) }).map((_, slotIdx) => (
                      <div
                        key={`empty-paused-slot-${slotIdx}`}
                        className="rounded-xl border border-dashed border-slate-300/90 bg-white/65 px-3 py-2.5 flex items-center justify-between gap-2 text-slate-500"
                      >
                        <div className="min-w-0">
                          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                            Espacio disponible #{pausedLessons.length + slotIdx + 1}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500 leading-tight mt-0.5">
                            Si pausas otra lección (Inicio, Vocab, Ajedrez o Exec), se guardará aquí.
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-3 flex items-center justify-center text-center">
                      <p className="text-[11.5px] font-bold text-slate-700">
                        No tienes ninguna lección en pausa en este momento.
                      </p>
                    </div>
                    {[1, 2].map((n) => (
                      <div
                        key={`empty-paused-init-${n}`}
                        className="rounded-xl border border-dashed border-slate-300/85 bg-white/60 px-3 py-2 flex items-center justify-between text-slate-500"
                      >
                        <span className="text-[10.5px] font-semibold">
                          Espacio libre #{n + 1} para otra lección en pausa
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mitad inferior: Últimas lecciones completadas */}
              <div className="flex-1 min-h-0 px-4 py-3 flex flex-col">
                <div className="flex items-center justify-between mb-2 shrink-0">
                  <p className="text-[11px] font-black uppercase tracking-widest text-slate-800">
                    2. Últimas lecciones realizadas
                  </p>
                  <span className="text-[10.5px] font-black px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                    {recentLessons.length}
                  </span>
                </div>

                {loadingRecent && recentLessons.length === 0 ? (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex-1 flex items-center justify-center text-center text-xs font-bold text-black">
                    Cargando últimas lecciones...
                  </div>
                ) : recentLessons.length > 0 ? (
                  <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 flex-1 min-h-0 overflow-y-auto">
                    {recentLessons.map((item, idx) => (
                      <button
                        key={`${item.section}-${item.id}-${idx}`}
                        type="button"
                        onClick={() => {
                          setResumeModalOpen(false);
                          router.push(item.href);
                        }}
                        className="w-full px-3 py-2 bg-white hover:bg-blue-50/50 transition-colors flex items-center justify-between gap-2 text-left"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-black uppercase text-black truncate">
                              {item.section} • {item.id}
                            </p>
                            <p className="text-[10.5px] font-semibold text-slate-700 mt-0.5 flex items-center gap-2">
                              <span>Precisión: {item.score}%</span>
                              {item.updatedAt && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock size={10} />
                                  {new Date(item.updatedAt).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                        <span className="text-[10.5px] font-black uppercase text-blue-700 shrink-0 flex items-center gap-0.5">
                          Repasar <ChevronRight size={13} />
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex-1 flex items-center justify-center text-center text-xs font-bold text-black">
                    Aún no hay lecciones completadas registradas.
                  </div>
                )}
              </div>
            </div>

            {/* Pie de resumen */}
            <div className="px-4 py-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] font-black uppercase text-slate-800 shrink-0">
              <span>Completadas recientes: {recentLessons.length}</span>
              <span>{pausedLessons.length === 1 ? '1 pendiente' : `${pausedLessons.length} pendientes`}</span>
            </div>
          </div>
        </div>
      )}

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
