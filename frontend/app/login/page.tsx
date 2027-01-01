'use client';
import React, { useState, useEffect } from 'react';
import LandingNavbar from '@/components/LandingNavbar';
import MiniVortexTransition from '@/components/MiniVortexTransition';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { User, Lock, Loader2, AlertCircle, ArrowRight, Eye, EyeOff, Check, Shield } from 'lucide-react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

import apiClient, { API_ORIGIN, extractApiError } from '@/lib/apiClient';
import { clearDashboardCache } from '@/lib/dashboardCache';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/uiStore';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [paddleReady, setPaddleReady] = useState(false);
  const [dynamicPrices, setDynamicPrices] = useState({
    pro_monthly: 129,
    pro_yearly: 799,
    exec_monthly: 249,
    exec_yearly: 1499,
  });

  useEffect(() => {
    if (status === 'error') setStatus('idle');
  }, [username, password]);

  useEffect(() => {
    router.prefetch('/register');
    router.prefetch('/forgot-password');
    router.prefetch('/planes');

    fetch(`${API_ORIGIN}/api/v1/billing/public/pricing`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setDynamicPrices({
          pro_monthly: data.display_price_pro_monthly || 129,
          pro_yearly: data.display_price_pro_yearly || 799,
          exec_monthly: data.display_price_exec_monthly || 249,
          exec_yearly: data.display_price_exec_yearly || 1499,
        });
      })
      .catch(() => {});

    const checkPaddle = () => setPaddleReady(Boolean((window as any).Paddle));
    checkPaddle();
    const timer = window.setTimeout(checkPaddle, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSelectPlan = async (tier: 'free' | 'pro' | 'executive') => {
    if (tier === 'free') {
      router.push('/register?tier=free');
      return;
    }

    const token = Cookies.get('access_token');
    const paddle = (window as any).Paddle;
    if (!token || !paddle) {
      router.push(`/register?tier=${tier}&billing=${billingPeriod}`);
      return;
    }

    const priceId =
      tier === 'executive'
        ? billingPeriod === 'monthly'
          ? process.env.NEXT_PUBLIC_PADDLE_PRICE_EXEC_MONTHLY || 'pri_01kt63pzhr1qcbnxg3m3cvsrtj'
          : process.env.NEXT_PUBLIC_PADDLE_PRICE_EXEC_ANNUAL || 'pri_01kt63r7wm57d6exwdr47ptcb3'
        : billingPeriod === 'monthly'
          ? process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_MONTHLY || 'pri_01kt4v79575mjhkraf67bth9e2'
          : process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_ANNUAL || 'pri_01kt4vk3j3xkq5s9pb4x104pss';

    try {
      const userRes = await apiClient.get('/users/me');
      paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customData: {
          internal_user_id: String(userRes.data.id),
          tier,
        },
      });
    } catch {
      router.push(`/register?tier=${tier}&billing=${billingPeriod}`);
    }
  };

  const completeSession = async (data: any, fallbackUsername: string) => {
    clearDashboardCache();
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem('onix_chess_cache');
      } catch {}
    }

    if (data.access_token) {
      Cookies.set('access_token', data.access_token, {
        expires: 30,
        secure: typeof window !== 'undefined' && window.location.protocol === 'https:',
        sameSite: 'lax',
        path: '/',
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', data.access_token);
      }
    }
    const prevUsername = Cookies.get('username');
    const resolvedUsername = data.username || fallbackUsername;
    if (prevUsername && prevUsername !== resolvedUsername) {
      useUIStore.getState().resetUI();
    }
    Cookies.set('username', resolvedUsername, { expires: 30, path: '/' });

    if (data.access_token) {
      const normalizedTier =
        data.tier === 'executive' || data.tier === 'titanium'
          ? 'executive'
          : data.tier === 'pro' || data.is_pro
            ? 'pro'
            : 'free';
      useUIStore.getState().setUserTier(normalizedTier);
      useAuthStore.getState().login(
        {
          id: String(data.user_id || data.id || ''),
          username: resolvedUsername,
          role: data.role || 'student',
          tier: data.tier || normalizedTier,
          is_pro: Boolean(data.is_pro || normalizedTier !== 'free'),
          chess_elo: 1200,
        },
        data.access_token
      );
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('onix_login'));
        try {
          window.top?.dispatchEvent(new Event('onix_login'));
        } catch {}
      }
    }

    const targetRoute = data.role === 'admin' ? '/admin' : '/dashboard';
    if (typeof window !== 'undefined') {
      window.location.replace(targetRoute);
    } else {
      router.replace(targetRoute);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const { data } = await apiClient.post('/auth/google', {
        token: credentialResponse.credential,
      });

      setStatus('success');
      await completeSession(data, data.username || '');
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(extractApiError(error, 'Fallo de autenticación con Google.'));
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const { data } = await apiClient.post('/auth/login', { username, password });
      setStatus('success');
      await completeSession(data, username);
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(extractApiError(error, 'Error desconocido al intentar iniciar sesión.'));
    }
  };

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}>
      <MiniVortexTransition>
      <div className="min-h-screen bg-transparent flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-slate-900">
        <LandingNavbar />
        
        {/* BOTTOM PANEL - FORM */}
        <div className="w-full flex-1 flex flex-col justify-center py-12 pt-12 md:pt-32 px-4 sm:px-12 lg:px-24 relative z-10">
          <div className="max-w-[360px] w-full mx-auto space-y-6 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100 border border-slate-200 rounded-2xl md:rounded-none p-6 md:p-8 shadow-2xl animate-scale-in opacity-0">
            
            {/* Logo and Header */}
            <div className="flex flex-col items-center text-center mb-2">
              <button
                type="button"
                onClick={() => {
                  if (window.history.length > 1) {
                    router.back();
                  } else {
                    router.push('/');
                  }
                }}
                className="flex items-center gap-1.5 text-black hover:text-[#D4AF37] transition-colors text-[11px] font-black uppercase tracking-widest mb-4 group cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                Regresar
              </button>
              <Link href="/" className="flex items-center gap-2 mb-2">
                <BrandLogo className="w-11 h-11" />
                <span className="font-extrabold text-slate-900 tracking-tight text-[22px]">OnixLingo</span>
              </Link>
              <h2 className="text-[26px] font-extrabold text-slate-900 tracking-tight mt-4">
                Nos alegra que estés aquí.
              </h2>
              <p className="text-[13px] text-black mt-1 font-medium leading-relaxed">
                Introduce tu identificador para acceder a los simuladores de la plataforma.
              </p>
            </div>

            {/* FORM */}
            <form className="space-y-4" onSubmit={handleLogin}>
              <div>
                <label htmlFor="username" className="block text-[10px] font-black text-black uppercase tracking-widest mb-1.5 text-center">
                  Usuario o Correo
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-slate-300" />
                  </div>
                  <input
                    id="username"
                    type="text"
                    required
                    disabled={status === 'loading' || status === 'success'}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-none bg-white text-slate-900 placeholder-gray-600 focus:outline-none focus:border-[#D4AF37]/30 transition-all text-[13px] font-bold disabled:opacity-50"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-center gap-2 mb-1.5">
                  <label htmlFor="password" className="block text-[10px] font-black text-black uppercase tracking-widest">
                    Contraseña de Acceso
                  </label>
                  <span className="text-slate-300 text-[9px] font-black">·</span>
                  <Link
                    href="/forgot-password"
                    className="text-[9px] font-black text-[#D97706] hover:text-[#B45309] transition-colors uppercase tracking-widest"
                  >
                    Recuperar
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-300" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    disabled={status === 'loading' || status === 'success'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-10 py-3 border border-slate-200 rounded-none bg-white text-slate-900 placeholder-gray-600 focus:outline-none focus:border-[#D4AF37]/30 transition-all text-[13px] font-bold disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={status === 'loading' || status === 'success'}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-black hover:text-black transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {status === 'error' && (
                <div role="alert" className="flex items-center gap-2.5 text-red-700 bg-red-50 p-3 rounded-xl border border-red-300 text-xs font-bold leading-snug shadow-xs">
                  <AlertCircle size={16} className="shrink-0 text-red-600" />
                  <p>{errorMessage || 'Usuario o contraseña incorrectos.'}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className={`w-full flex justify-center items-center gap-2 py-3 px-4 rounded-none text-xs font-black uppercase tracking-[0.12em] text-black transition-all disabled:cursor-not-allowed
                  ${status === 'success' ? 'bg-[#D4AF37]' : 'bg-[#D4AF37] hover:bg-[#b5952f] active:scale-95 shadow-lg shadow-[#D4AF37]/30'}
                `}
              >
                {status === 'loading' ? (
                  <Loader2 className="animate-spin h-4 w-4" />
                ) : status === 'success' ? (
                  <>ACCESO AUTORIZADO</>
                ) : (
                  <>VALIDAR CREDENCIALES <ArrowRight size={15} /></>
                )}
              </button>
            </form>

            {/* Botón de Google */}
            <div className="mt-4 flex justify-center w-full max-w-full overflow-hidden">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => {
                  setStatus('error');
                  setErrorMessage('Error al conectar con Google.');
                }}
                theme="outline"
                shape="square"
                text="signin_with"
                width="290"
              />
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 text-center">
              <p className="text-[11px] font-bold text-black uppercase tracking-widest">
                ¿Nueva incorporación?{' '}
                <Link
                  href="/register"
                  className="text-[#D97706] hover:text-[#B45309] transition-colors font-black"
                >
                  Registro de Usuario
                </Link>
              </p>
            </div>
          </div>

          {/* PLANES ONIXLINGO */}
          <section className="max-w-4xl w-full mx-auto mt-8 pb-24 space-y-4">
            <div className="text-center space-y-1 bg-white/90 border border-slate-200 rounded-xl p-3 max-w-md mx-auto shadow-md">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#D4AF37]/15 text-[#B45309] text-[8px] font-black uppercase tracking-widest rounded-full">
                <Shield size={9} />
                {paddleReady ? 'Paddle Pagos Conectado' : 'Planes OnixLingo'}
              </div>
              <h3 className="text-[13px] font-extrabold text-slate-900 tracking-tight">
                Elige tu Plan de Membresía
              </h3>
              <p className="text-[9px] text-black font-medium">
                7 días de prueba gratis en Pro y Executive ($0 hoy) · Garantía Paddle de 14 días.
              </p>

              <div className="flex items-center justify-center gap-2 pt-0.5">
                <span className={`text-[9px] font-bold uppercase tracking-wider ${billingPeriod === 'monthly' ? 'text-slate-900' : 'text-black'}`}>
                  Mensual
                </span>
                <button
                  type="button"
                  onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
                  aria-label="Cambiar periodo de facturación"
                  className="w-7 h-3.5 bg-white border border-slate-400 p-0.5 flex items-center cursor-pointer"
                >
                  <div className={`w-2.5 h-2.5 bg-[#D4AF37] transition-all ${billingPeriod === 'yearly' ? 'translate-x-3' : 'translate-x-0'}`} />
                </button>
                <div className="flex items-center gap-1">
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${billingPeriod === 'yearly' ? 'text-slate-900' : 'text-black'}`}>
                    Anual
                  </span>
                  <span className="px-1 py-0 bg-[#D4AF37]/20 text-[#B45309] text-[8px] font-black uppercase tracking-widest">
                    Ahorra {Math.max(0, Math.round((1 - dynamicPrices.exec_yearly / Math.max(1, dynamicPrices.exec_monthly * 12)) * 100))}%
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  id: 'free' as const,
                  name: 'Free',
                  desc: 'Acceso inicial para explorar el ecosistema.',
                  price: 0,
                  equiv: 0,
                  cta: 'Empezar Gratis',
                  highlighted: false,
                  features: [
                    'Lecciones estándar (Inglés, Francés, Chino)',
                    '2 puzzles diarios de Ajedrez Cognitivo',
                    'Modo Fácil en vocabulario',
                  ],
                },
                {
                  id: 'pro' as const,
                  name: 'Pro',
                  desc: 'Ideal para profesionales y entusiastas.',
                  price: billingPeriod === 'monthly' ? dynamicPrices.pro_monthly : dynamicPrices.pro_yearly,
                  equiv: Math.round(dynamicPrices.pro_yearly / 12),
                  cta: 'Probar 7 Días Gratis',
                  highlighted: false,
                  features: [
                    'Currículum completo A1-C2 ilimitado',
                    'Ajedrez Cognitivo ilimitado',
                    'Vocabulario Pro con retos contrarreloj y XP',
                  ],
                },
                {
                  id: 'executive' as const,
                  name: 'Executive',
                  desc: 'Membresía Alta Dirección con simuladores élite.',
                  price: billingPeriod === 'monthly' ? dynamicPrices.exec_monthly : dynamicPrices.exec_yearly,
                  equiv: Math.round(dynamicPrices.exec_yearly / 12),
                  cta: 'Probar 7 Días Gratis',
                  highlighted: true,
                  features: [
                    'Todos los idiomas + Coach ejecutivo',
                    'Simulador Corporativo (M&A, VC Pitch)',
                    'Speech Analytics Avanzado (8 dimensiones)',
                  ],
                },
              ].map((plan) => (
                <div
                  key={plan.id}
                  className={`bg-white/95 rounded-2xl p-5 flex flex-col justify-between relative shadow-lg ${
                    plan.highlighted ? 'border-2 border-[#D4AF37]' : 'border border-slate-200'
                  }`}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black text-[9px] font-black px-3 py-0.5 rounded-full uppercase tracking-widest">
                      Recomendado
                    </span>
                  )}

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-black text-base text-slate-900 uppercase tracking-tight">{plan.name}</h4>
                      <p className="text-[11px] text-black mt-0.5 leading-snug">{plan.desc}</p>
                    </div>

                    <div className="border-y border-slate-200 py-2.5">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xs font-bold text-slate-900">$</span>
                        <span className="text-2xl font-black text-slate-900 font-mono">{plan.price}</span>
                        <span className="text-[10px] font-bold text-black uppercase">
                          MXN / {billingPeriod === 'monthly' ? 'mes' : 'año'}
                        </span>
                      </div>
                      {billingPeriod === 'yearly' && plan.equiv > 0 && (
                        <p className="text-[10px] font-bold text-black mt-0.5">
                          Equivale a ${plan.equiv} MXN/mes
                        </p>
                      )}
                    </div>

                    <ul className="space-y-1.5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-[11px] text-black font-medium">
                          <Check size={13} className={`shrink-0 mt-0.5 ${plan.highlighted ? 'text-[#D4AF37]' : 'text-slate-900'}`} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`mt-4 w-full py-2.5 px-3 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all ${
                      plan.highlighted
                        ? 'bg-[#D4AF37] hover:bg-[#b5952f] text-black'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/planes"
                className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-widest text-[#D97706] hover:text-[#B45309]"
              >
                Ver detalles completos y calculadora B2B <ArrowRight size={13} />
              </Link>
            </div>
          </section>
        </div>

      </div>
      </MiniVortexTransition>
    </GoogleOAuthProvider>
  );
}