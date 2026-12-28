'use client';
import LandingNavbar from '@/components/LandingNavbar';
import MiniVortexTransition from '@/components/MiniVortexTransition';
import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { useRouter, useSearchParams } from 'next/navigation';
import { User, Mail, Lock, Loader2, AlertCircle, ArrowRight, CheckCircle2, ShieldPlus, Eye, EyeOff, Crown, CreditCard } from 'lucide-react';
import Cookies from 'js-cookie';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import apiClient, { API_ORIGIN, extractApiError } from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/uiStore';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const refCode = searchParams.get('ref');
  const rawTier = searchParams.get('tier')?.toLowerCase();
  const selectedTier: 'free' | 'pro' | 'executive' | null =
    rawTier === 'free' || rawTier === 'pro' || rawTier === 'executive' ? rawTier : null;
  const isPaidPlan = selectedTier === 'pro' || selectedTier === 'executive';

  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>(
    searchParams.get('billing') === 'yearly' ? 'yearly' : 'monthly'
  );
  const [dynamicPrices, setDynamicPrices] = useState({
    pro_monthly: 129,
    pro_yearly: 799,
    exec_monthly: 249,
    exec_yearly: 1499,
  });
  const [checkoutUserId, setCheckoutUserId] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    invitedByCode: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (refCode) {
      setFormData(prev => ({ ...prev, invitedByCode: refCode }));
    }
  }, [refCode]);

  useEffect(() => {
    if (!isPaidPlan) return;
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
      .catch(() => { });
  }, [isPaidPlan]);

  useEffect(() => {
    if (status === 'error') setStatus('idle');
  }, [formData]);

  const openPaddleCheckout = (userId: string | null) => {
    if (!isPaidPlan || !selectedTier) return;
    setCheckoutError('');

    const paddle = (window as any).Paddle;
    if (!paddle) {
      setCheckoutError('El portal de pagos Paddle aún está cargando. Haz clic en "Abrir pago con Paddle" o desactiva tu AdBlocker.');
      return;
    }

    const priceId =
      selectedTier === 'executive'
        ? billingPeriod === 'monthly'
          ? process.env.NEXT_PUBLIC_PADDLE_PRICE_EXEC_MONTHLY || 'pri_01kt63pzhr1qcbnxg3m3cvsrtj'
          : process.env.NEXT_PUBLIC_PADDLE_PRICE_EXEC_ANNUAL || 'pri_01kt63r7wm57d6exwdr47ptcb3'
        : billingPeriod === 'monthly'
          ? process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_MONTHLY || 'pri_01kt4v79575mjhkraf67bth9e2'
          : process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_ANNUAL || 'pri_01kt4vk3j3xkq5s9pb4x104pss';

    try {
      paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customData: {
          internal_user_id: userId,
          tier: selectedTier,
        },
      });
    } catch {
      setCheckoutError('No se pudo abrir el portal de pagos. Intenta nuevamente con el botón inferior.');
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const { data } = await apiClient.post('/auth/google', {
        token: credentialResponse.credential
      });

      if (data.access_token) {
        const rawTier = (data.tier || 'free').toLowerCase();
        const normalizedTier = rawTier === 'titanium' || rawTier === 'executive' ? 'executive' : rawTier === 'pro' ? 'pro' : 'free';
        useUIStore.getState().setUserTier(normalizedTier);
        useAuthStore.getState().login(
          {
            id: String(data.user_id || data.id || ''),
            username: data.username,
            role: data.role || 'student',
            tier: rawTier,
            is_pro: normalizedTier !== 'free',
            chess_elo: 1200,
          },
          data.access_token
        );
        Cookies.set('access_token', data.access_token, {
          expires: 30,
          secure: typeof window !== 'undefined' && window.location.protocol === 'https:',
          sameSite: 'lax',
          path: '/'
        });
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', data.access_token);
        }
      }
      Cookies.set('username', data.username, { expires: 30, path: '/' });

      if (isPaidPlan) {
        let resolvedUserId: string | null = null;
        try {
          const meRes = await apiClient.get('/users/me');
          resolvedUserId = String(meRes.data.id);
        } catch { }
        setCheckoutUserId(resolvedUserId);
        setStatus('success');
        openPaddleCheckout(resolvedUserId);
        return;
      }

      if (typeof window !== 'undefined') {
        try {
          sessionStorage.removeItem('onix_chess_cache');
        } catch {}
        window.dispatchEvent(new Event('onix_login'));
        try {
          window.top?.dispatchEvent(new Event('onix_login'));
        } catch {}
      }

      setStatus('success');
      if (typeof window !== 'undefined') {
        window.location.replace('/dashboard');
      } else {
        router.replace('/dashboard');
      }
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(extractApiError(error, 'Fallo de autenticación con Google.'));
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Discrepancia en contraseñas.');
      setStatus('error');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMessage('Seguridad insuficiente (Min 6).');
      setStatus('error');
      return;
    }

    setStatus('loading');
    try {
      await apiClient.post('/auth/register', {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        invited_by_code: formData.invitedByCode.trim()
      });

      if (isPaidPlan) {
        let resolvedUserId: string | null = null;
        try {
          const loginRes = await apiClient.post('/auth/login', {
            username: formData.username,
            password: formData.password,
          });
          if (loginRes.data?.access_token) {
            Cookies.set('access_token', loginRes.data.access_token, {
              expires: 30,
              secure: typeof window !== 'undefined' && window.location.protocol === 'https:',
              sameSite: 'lax',
              path: '/',
            });
            if (typeof window !== 'undefined') {
              localStorage.setItem('token', loginRes.data.access_token);
            }
            Cookies.set('username', loginRes.data.username || formData.username, { expires: 30, path: '/' });
            const meRes = await apiClient.get('/users/me');
            resolvedUserId = String(meRes.data.id);
          }
        } catch { }

        setCheckoutUserId(resolvedUserId);
        setStatus('success');
        openPaddleCheckout(resolvedUserId);
        return;
      }

      setStatus('success');
      setTimeout(() => router.push('/login'), 2500);
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(extractApiError(error, 'Fallo en el registro.'));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectedPlanPrice =
    selectedTier === 'executive'
      ? billingPeriod === 'monthly'
        ? dynamicPrices.exec_monthly
        : dynamicPrices.exec_yearly
      : selectedTier === 'pro'
        ? billingPeriod === 'monthly'
          ? dynamicPrices.pro_monthly
          : dynamicPrices.pro_yearly
        : 0;

  if (status === 'success') {
    return (
      <div className="text-center space-y-5 py-8">
        <div className="mx-auto h-12 w-12 bg-white rounded-none flex items-center justify-center border border-[#D4AF37]">
          <CheckCircle2 className="text-[#D4AF37]" size={24} />
        </div>
        <h3 className="text-lg font-black text-slate-900 uppercase font-serif italic tracking-tighter">
          {isPaidPlan ? 'Cuenta Creada · Paso 2: Pago' : 'Proceso Completado'}
        </h3>
        {isPaidPlan ? (
          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-700">
              Estás contratando el plan <strong className="uppercase">{selectedTier}</strong> con <strong>7 días de prueba gratis ($0 hoy)</strong>. Solo se hará el registro de tu método de pago; <strong>no se te cobrará nada hasta después de los 7 días</strong> (${selectedPlanPrice} MXN / {billingPeriod === 'monthly' ? 'mes' : 'año'}).
            </p>
            {checkoutError && (
              <p className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 p-2">
                {checkoutError}
              </p>
            )}
            <button
              type="button"
              onClick={() => openPaddleCheckout(checkoutUserId)}
              className="w-full flex justify-center items-center gap-2 py-3 px-4 text-xs font-black uppercase tracking-widest text-black bg-[#D4AF37] hover:bg-[#b5952f] transition-all"
            >
              <CreditCard size={15} /> Abrir pago con Paddle
            </button>
            <Link
              href="/dashboard"
              className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 pt-1"
            >
              Ir al Dashboard
            </Link>
          </div>
        ) : (
          <p className="text-[8px] font-black text-black uppercase tracking-[0.3em]">Redirección automática en curso...</p>
        )}
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleRegister}>
      {selectedTier && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          {isPaidPlan && (
            <div className="bg-slate-50 border-b border-slate-200 px-3.5 py-2 flex items-center justify-between text-[10px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-black">
                <span className="w-4 h-4 rounded-full bg-[#D4AF37] text-black inline-flex items-center justify-center text-[9px] font-black">
                  1
                </span>
                Crea tu cuenta
              </span>
              <span className="text-black">→</span>
              <span className="inline-flex items-center gap-1.5 text-black">
                <span className="w-4 h-4 rounded-full bg-slate-200 text-black inline-flex items-center justify-center text-[9px] font-black">
                  2
                </span>
                Pago seguro
              </span>
            </div>
          )}

          <div className="p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  {isPaidPlan ? 'Membresía elegida' : 'Cuenta seleccionada'}
                </p>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <Crown size={15} className="text-[#D4AF37] shrink-0" />
                  <span className="text-sm font-black uppercase tracking-tight text-black whitespace-nowrap">
                    Plan {selectedTier}
                  </span>
                  <Link
                    href="/planes"
                    className="text-[10px] font-bold text-[#D97706] hover:text-[#B45309] underline whitespace-nowrap"
                  >
                    Cambiar
                  </Link>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-lg font-black text-black leading-none font-mono whitespace-nowrap">
                  ${selectedPlanPrice}
                  <span className="text-[10px] font-bold text-black ml-1">MXN</span>
                </p>
                <p className="text-[10px] font-semibold text-slate-600 mt-1 whitespace-nowrap">
                  {selectedTier === 'free' ? 'Gratis para siempre' : billingPeriod === 'monthly' ? 'por mes después' : 'por año después'}
                </p>
              </div>
            </div>

            {isPaidPlan && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 text-left">
                <p className="text-[11px] font-black text-emerald-800 uppercase tracking-wide">
                  7 días de prueba gratis · $0 MXN hoy
                </p>
                <p className="text-[11px] font-medium text-emerald-900 leading-snug mt-0.5">
                  Solo se realizará el registro de tu método de pago; no se te cobrará nada hasta después de los 7 días.
                </p>
              </div>
            )}

            {isPaidPlan && (
              <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setBillingPeriod('monthly')}
                  className={`py-1.5 px-2 rounded-md text-[10px] font-bold transition-all text-black ${billingPeriod === 'monthly'
                      ? 'bg-white shadow-sm'
                      : 'hover:bg-white/60'
                    }`}
                >
                  Mensual (${selectedTier === 'executive' ? dynamicPrices.exec_monthly : dynamicPrices.pro_monthly})
                </button>
                <button
                  type="button"
                  onClick={() => setBillingPeriod('yearly')}
                  className={`py-1.5 px-2 rounded-md text-[10px] font-bold transition-all text-black ${billingPeriod === 'yearly'
                      ? 'bg-white shadow-sm'
                      : 'hover:bg-white/60'
                    }`}
                >
                  Anual (${selectedTier === 'executive' ? dynamicPrices.exec_yearly : dynamicPrices.pro_yearly} · Ahorra)
                </button>
              </div>
            )}

            <p className="text-[11px] text-slate-700 leading-snug">
              {isPaidPlan
                ? 'Completa tus datos abajo para crear tu cuenta y registrar tu prueba de 7 días en Paddle.'
                : 'Completa tus datos abajo para activar tu acceso gratuito.'}
            </p>
          </div>
        </div>
      )}

      {refCode && (
        <div className="bg-[#D4AF37]/20 border border-[#D4AF37]/30 text-[#D4AF37] px-4 py-2 rounded-none text-[8px] font-black uppercase tracking-widest flex items-center gap-2">
          <ShieldPlus size={14} />
          <span>Vínculo de Referencia Activado</span>
        </div>
      )}

      <div>
        <label className="block text-[9px] font-black text-black uppercase tracking-widest mb-1.5 text-center">Identificador de Usuario</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-4 w-4 text-black" />
          </div>
          <input
            type="text"
            name="username"
            required
            disabled={status === 'loading'}
            value={formData.username}
            className="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-none bg-white text-slate-900 placeholder-gray-600 focus:outline-none focus:border-[#D4AF37] transition-all text-xs font-bold disabled:opacity-50"
            onChange={handleInputChange}
          />
        </div>
      </div>

      <div>
        <label className="block text-[9px] font-black text-black uppercase tracking-widest mb-1.5 text-center">Correo Electrónico</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-4 w-4 text-black" />
          </div>
          <input
            type="email"
            name="email"
            required
            disabled={status === 'loading'}
            value={formData.email}
            className="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-none bg-white text-slate-900 placeholder-gray-600 focus:outline-none focus:border-[#D4AF37] transition-all text-xs font-bold disabled:opacity-50"
            onChange={handleInputChange}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[9px] font-black text-black uppercase tracking-widest mb-1.5 text-center">Contraseña</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-4 w-4 text-black" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              disabled={status === 'loading'}
              value={formData.password}
              className="block w-full pl-10 pr-10 py-3 border border-slate-200 rounded-none bg-white text-slate-900 placeholder-gray-600 focus:outline-none focus:border-[#D4AF37] transition-all text-xs font-bold disabled:opacity-50"
              onChange={handleInputChange}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={status === 'loading'}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-black hover:text-slate-900 transition-colors"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        <div>
          <label className="block text-[9px] font-black text-black uppercase tracking-widest mb-1.5 text-center">Verificación</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-4 w-4 text-black" />
            </div>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              required
              disabled={status === 'loading'}
              value={formData.confirmPassword}
              className="block w-full pl-10 pr-10 py-3 border border-slate-200 rounded-none bg-white text-slate-900 placeholder-gray-600 focus:outline-none focus:border-[#D4AF37] transition-all text-xs font-bold disabled:opacity-50"
              onChange={handleInputChange}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              disabled={status === 'loading'}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-black hover:text-slate-900 transition-colors"
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-[9px] font-black text-black uppercase tracking-widest mb-1.5 text-center">Código PRO o Executive (1 Mes · Opcional)</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <ShieldPlus className="h-4 w-4 text-[#D4AF37]" />
          </div>
          <input
            type="text"
            name="invitedByCode"
            disabled={status === 'loading'}
            className="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-none bg-white text-slate-900 placeholder-gray-600 focus:outline-none focus:border-[#D4AF37] transition-all text-xs font-bold disabled:opacity-50"
            value={formData.invitedByCode}
            onChange={handleInputChange}
          />
        </div>
        <p className="mt-1.5 text-[8px] font-black text-black uppercase tracking-[0.15em] leading-normal text-center">
          Si tienes un código de membresía PRO o Executive (1 mes), ingrésalo aquí para activarla al registrarte.
        </p>
      </div>

      {status === 'error' && (
        <div role="alert" className="flex items-center gap-2.5 text-red-700 bg-red-50 p-3 rounded-xl border border-red-300 text-xs font-bold leading-snug shadow-xs">
          <AlertCircle size={16} className="shrink-0 text-red-600" />
          <p>{errorMessage || 'Error en el registro.'}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex justify-center items-center gap-2 py-3.5 px-4 rounded-none text-[9px] font-black uppercase tracking-[0.2em] text-black bg-[#D4AF37] hover:bg-[#b5952f] active:scale-95 shadow-none shadow-[#D4AF37]/10 transition-all disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <Loader2 className="animate-spin h-4 w-4" />
        ) : (
          <>
            {isPaidPlan ? 'CREAR CUENTA Y CONTINUAR AL PAGO' : 'REGISTRAR NUEVO USUARIO'}{' '}
            <ArrowRight size={14} />
          </>
        )}
      </button>

      {/* Divisor Google */}
      <div className="relative my-6 flex items-center justify-center">
        <div className="border-t border-slate-200 w-full"></div>
        <span className="bg-transparent px-3 text-[9px] text-black font-bold uppercase tracking-wider absolute">o inscríbete con</span>
      </div>

      {/* Botón de Google */}
      <div className="flex justify-center w-full max-w-full overflow-hidden">
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => {
            setStatus('error');
            setErrorMessage('Error al conectar con Google.');
          }}
          theme="outline"
          shape="square"
          text="signup_with"
          width="290"
        />
      </div>
    </form>
  );
}

export default function RegisterPage() {
  const router = useRouter();

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}>
      <MiniVortexTransition>
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100 flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-slate-900">
          <LandingNavbar />

          {/* CENTERED FORM */}
          <div className="w-full flex-1 flex flex-col justify-center items-center py-6 sm:py-8 pt-20 md:pt-24 px-3 sm:px-4">
            <div className="max-w-[420px] w-full mx-auto space-y-5 sm:space-y-6 animate-fade-in-up bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100 border border-slate-200 p-5 sm:p-8 shadow-2xl">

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
                  className="flex items-center gap-1.5 text-black hover:text-[#D4AF37] transition-colors text-[10px] font-black uppercase tracking-widest mb-4 group cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  Regresar
                </button>
                <Link href="/" className="flex items-center gap-2.5 mb-2">
                  <BrandLogo className="w-11 h-11" />
                  <span className="font-extrabold text-slate-900 tracking-tight text-xl">OnixLingo</span>
                </Link>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-4">
                  Nos alegra que estés aquí.
                </h2>
                <p className="text-xs text-black mt-1 font-medium leading-relaxed">
                  Crea tu cuenta para comenzar tu formación estratégica multilingüe y cognitiva.
                </p>
              </div>

              {/* FORM */}
              <Suspense fallback={<div className="flex justify-center py-8"><Loader2 className="animate-spin text-[#D4AF37] h-6 w-6" /></div>}>
                <RegisterForm />
              </Suspense>

              {/* Footer links */}
              <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                <p className="text-[10px] font-bold text-black uppercase tracking-widest">
                  ¿Registro previo completado?{' '}
                  <Link href="/login" className="text-[#D4AF37] hover:text-[#b5952f] transition-colors">
                    Iniciar Sesión
                  </Link>
                </p>
              </div>
            </div>
          </div>

        </div>
      </MiniVortexTransition>
    </GoogleOAuthProvider>
  );
}