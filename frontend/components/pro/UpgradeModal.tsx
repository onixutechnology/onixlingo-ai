'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation'; 
import { Check, ShieldCheck, Zap, ArrowLeft, Loader2, Crown, Info, X, CreditCard, Lock, Star as Sparkles } from 'lucide-react';
import apiClient from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/uiStore';

interface UpgradeModalProps {
  onClose?: () => void;
  isEmbedded?: boolean;
}

export const UpgradeModal = ({ onClose, isEmbedded = false }: UpgradeModalProps) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [userId, setUserId] = useState<string | null>(null);

  // Estados para cupón promocional
  const [couponCode, setCouponCode] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Estados para simulación de pago premium
  const [simulatedCheckoutTier, setSimulatedCheckoutTier] = useState<'pro' | 'executive' | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkoutProcessing, setCheckoutProcessing] = useState(false);
  const [checkoutStatusText, setCheckoutStatusText] = useState('Verificando detalles...');
  const [checkoutError, setCheckoutError] = useState('');
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { user, updateUser } = useAuthStore();
  const { userTier, setUserTier } = useUIStore();

  const resolveNormalizedTier = (raw?: string | null, isProFlag?: boolean): 'free' | 'pro' | 'executive' => {
    const val = (raw || '').toLowerCase();
    if (val === 'titanium' || val === 'executive') return 'executive';
    if (val === 'pro' || isProFlag) return 'pro';
    return 'free';
  };

  const storeTier = resolveNormalizedTier(
    (user as any)?.membership?.tier || user?.tier || userTier,
    Boolean(user?.is_pro || userTier !== 'free')
  );
  const [activeTier, setActiveTier] = useState<'free' | 'pro' | 'executive'>(storeTier);

  useEffect(() => {
    setActiveTier(storeTier);
  }, [storeTier]);

  useEffect(() => {
    if (user?.id) {
      setUserId(String(user.id));
    }
    apiClient.get('/users/me')
      .then(res => {
        const me = res.data;
        if (me?.id) setUserId(String(me.id));
        const rawTier = (me?.membership?.tier || me?.tier || 'free').toLowerCase();
        const normalized = resolveNormalizedTier(rawTier, Boolean(me?.is_pro));
        setActiveTier(normalized);
        setUserTier(normalized);
        updateUser({ tier: rawTier, is_pro: normalized !== 'free' });
      })
      .catch(() => {});
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [user?.id, setUserTier, updateUser]);

  const syncTierAndUnlock = async (targetTier?: 'pro' | 'executive'): Promise<boolean> => {
    try {
      const res = await apiClient.get('/users/me');
      const me = res.data;
      const rawTier = (me?.membership?.tier || me?.tier || 'free').toLowerCase();
      const normalized = rawTier === 'titanium' || rawTier === 'executive'
        ? 'executive'
        : rawTier === 'pro' || me?.is_pro
          ? 'pro'
          : 'free';

      updateUser({ tier: rawTier, is_pro: normalized !== 'free' });
      setUserTier(normalized);

      if (
        (targetTier === 'executive' && normalized === 'executive') ||
        (targetTier === 'pro' && (normalized === 'pro' || normalized === 'executive')) ||
        (!targetTier && normalized !== 'free')
      ) {
        if (pollRef.current) {
          clearInterval(pollRef.current);
          pollRef.current = null;
        }
        onClose?.();
        router.refresh();
        return true;
      }
    } catch {
      // Silenciar error transitorio durante polling
    }
    return false;
  };

  const handleCancel = () => {
    if (onClose) {
      onClose();
    } else if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/dashboard');
    }
  };

  const handleRedeemCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    try {
      setCouponLoading(true);
      setCouponError('');
      setCouponSuccess('');

      const response = await apiClient.post('/billing/redeem-coupon', {
        code: couponCode.trim()
      });

      setCouponSuccess(response.data.message || "¡Cupón canjeado con éxito!");
      setCouponCode('');

      await syncTierAndUnlock();
      setTimeout(() => {
        onClose?.();
        router.refresh();
      }, 900);

    } catch (error: any) {
      console.error("Error canjeando cupón:", error);
      const errMsg = error.response?.data?.detail || "El cupón no es válido o ya fue utilizado.";
      setCouponError(errMsg);
    } finally {
      setCouponLoading(false);
    }
  };

  const handleSelectPlan = async (tier: 'pro' | 'executive') => {
    // Si estamos en localhost, abrimos el formulario de simulación interactivo premium
    // COMENTADO PARA PERMITIR PRUEBAS DE PADDLE EN LOCALHOST
    // if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    //   setSimulatedCheckoutTier(tier);
    //   return;
    // }

    const paddle = (window as any).Paddle;
    if (!paddle) {
      alert("El sistema de pagos no está listo. Por favor, desactiva tu AdBlocker e intenta de nuevo.");
      return;
    }

    const priceId = tier === 'executive' 
      ? (billingPeriod === 'monthly' ? (process.env.NEXT_PUBLIC_PADDLE_PRICE_EXEC_MONTHLY || 'pri_exec_m') : (process.env.NEXT_PUBLIC_PADDLE_PRICE_EXEC_ANNUAL || 'pri_exec_a'))
      : (billingPeriod === 'monthly' ? (process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_MONTHLY || 'pri_pro_m') : (process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_ANNUAL || 'pri_pro_a'));

    try {
      setLoading(true);
      paddle.Checkout.open({
        items: [{ priceId: priceId, quantity: 1 }],
        customData: {
          internal_user_id: userId || user?.id,
          tier: tier
        }
      });

      // Verificar automáticamente cuando el webhook de Paddle habilite el plan
      if (pollRef.current) clearInterval(pollRef.current);
      let attempts = 0;
      pollRef.current = setInterval(async () => {
        attempts += 1;
        const unlocked = await syncTierAndUnlock(tier);
        if (unlocked || attempts >= 40) {
          if (pollRef.current) {
            clearInterval(pollRef.current);
            pollRef.current = null;
          }
        }
      }, 3000);
    } catch (checkoutErr) {
      console.error("Error during checkout invocation:", checkoutErr);
      alert("Ocurrió un error al abrir el portal de pagos seguro.");
    } finally {
      setLoading(false);
    }
  };

  const handleSimulatedSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCvv || !cardName) {
      setCheckoutError("Por favor completa todos los campos del formulario de pago.");
      return;
    }

    try {
      setCheckoutProcessing(true);
      setCheckoutError('');
      
      setCheckoutStatusText("Estableciendo túnel SSL seguro...");
      await new Promise(resolve => setTimeout(resolve, 600));
      
      setCheckoutStatusText("Transmitiendo token corporativo...");
      await new Promise(resolve => setTimeout(resolve, 600));
      
      setCheckoutStatusText("Registrando credenciales Alta Dirección...");
      await apiClient.post('/dev-activate-pro', { tier: simulatedCheckoutTier, billing_period: billingPeriod });
      
      setCheckoutSuccess(true);
    } catch (err: any) {
      console.error("Error en checkout simulado:", err);
      setCheckoutError("Ocurrió un error al autorizar el plan simulado.");
    } finally {
      setCheckoutProcessing(false);
    }
  };

  return (
    <div
      onClick={!isEmbedded ? handleCancel : undefined}
      className={isEmbedded ? "w-full my-4" : "fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-slate-900/50 backdrop-blur-sm"}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-white border border-amber-300/70 relative text-black rounded-2xl ${isEmbedded ? 'w-[94%] max-w-5xl shadow-sm mx-auto p-4 sm:p-5' : 'w-[82%] sm:w-[88%] max-w-2xl max-h-[78dvh] overflow-y-auto shadow-2xl px-3 py-3 sm:px-4 sm:py-4 -translate-y-[5dvh]'}`}
      >
        
        {/* Botón de cerrar */}
        {!isEmbedded && (
          <button 
            onClick={handleCancel}
            aria-label="Cerrar"
            className="absolute top-2.5 right-2.5 text-black hover:text-black bg-slate-100 hover:bg-slate-200 p-1 rounded-full transition-all z-20"
          >
            <X size={14} />
          </button>
        )}
        
        <div className="text-center mb-2.5 relative z-10 pr-5 sm:pr-0">
          <span className="bg-amber-50 text-[#78590b] text-[8.5px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border border-amber-300 inline-block">
            {activeTier === 'executive' ? 'Membresía Executive Activa' : activeTier === 'pro' ? 'Plan Pro Activo' : 'Membresía Comercial'}
          </span>
          <h2 className="text-sm sm:text-lg font-black text-black mt-1 tracking-tight">
            {activeTier === 'executive' ? (
              <>Tu membresía de <span className="text-[#78590b]">OnixLingo</span></>
            ) : (
              <>Elige tu plan de <span className="text-[#78590b]">OnixLingo</span></>
            )}
          </h2>
          {activeTier === 'executive' && (
            <p className="text-black text-[9.5px] sm:text-[11px] font-medium mt-0.5 max-w-md mx-auto leading-snug">
              Ya cuentas con el nivel más alto y acceso ilimitado a todo el sistema.
            </p>
          )}

          {/* Toggle Mensual/Anual (solo cuando hay upgrade disponible) */}
          {activeTier !== 'executive' && (
            <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 border border-slate-200 mt-2">
              <button
                type="button"
                onClick={() => setBillingPeriod('monthly')}
                className={`px-2.5 py-0.5 rounded-lg text-[9.5px] font-black uppercase tracking-wider transition-all ${
                  billingPeriod === 'monthly' ? 'bg-white text-black shadow-xs' : 'text-black hover:text-black'
                }`}
              >
                Mensual
              </button>
              <button
                type="button"
                onClick={() => setBillingPeriod('annual')}
                className={`px-2.5 py-0.5 rounded-lg text-[9.5px] font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
                  billingPeriod === 'annual' ? 'bg-amber-400 text-black shadow-xs' : 'text-black hover:text-black'
                }`}
              >
                Anual
                <span className="bg-emerald-100 text-emerald-800 text-[8.5px] px-1.5 py-0.5 rounded-full font-black">
                  -50%
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Rejilla de 3 Columnas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 relative z-10 items-stretch mb-3">
          
          {/* Tarjeta 1: FREE */}
          <div className={`rounded-xl p-2.5 sm:p-3 flex flex-col justify-between shadow-xs ${activeTier === 'free' ? 'bg-emerald-50/40 border-2 border-emerald-500 ring-2 ring-emerald-500/20' : 'bg-white border border-slate-200'}`}>
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-0.5">
                <span className="text-[9px] font-black text-black uppercase tracking-widest">Básico</span>
                {activeTier === 'free' && (
                  <span className="bg-emerald-600 text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full flex items-center gap-1">
                    <Check size={9} /> Plan Actual
                  </span>
                )}
              </div>
              <h3 className="text-sm font-black text-black mb-0.5">FREE</h3>
              <p className="text-[9.5px] text-black font-medium leading-snug mb-1.5">Para arrancar tus bases de forma guiada.</p>
              
              <div className="flex items-baseline gap-1 text-black mb-1.5">
                <span className="text-lg font-black">$0</span>
                <span className="text-black text-[9.5px] font-bold">MXN / mes</span>
              </div>
              
              <hr className="border-slate-100 mb-1.5" />
              
              <ul className="space-y-1 text-[9.5px] text-black font-medium">
                <li className="flex gap-1.5 items-start">
                  <Check className="text-blue-600 shrink-0 mt-0.5" size={11} />
                  <span>Lecciones generales del nivel A1 (Inglés)</span>
                </li>
                <li className="flex gap-1.5 items-start">
                  <Check className="text-blue-600 shrink-0 mt-0.5" size={11} />
                  <span>Vocabulario limitado a <strong>2 lecciones al día</strong></span>
                </li>
                <li className="flex gap-1.5 items-start">
                  <Check className="text-blue-600 shrink-0 mt-0.5" size={11} />
                  <span>Ajedrez limitado a <strong>2 puzzles al día</strong></span>
                </li>
                <li className="flex gap-1.5 items-start text-red-700">
                  <X className="shrink-0 mt-0.5" size={11} />
                  <span>Sin tutoría conversacional ni prácticas dinámicas.</span>
                </li>
              </ul>
            </div>
            
            <div className="mt-2.5">
              <button 
                disabled 
                className="w-full py-1.5 bg-slate-100 text-black border border-slate-200 text-[9.5px] font-black uppercase tracking-wider rounded-xl cursor-default"
              >
                {activeTier === 'free' ? 'Plan Actual' : 'Incluido'}
              </button>
            </div>
          </div>

          {/* Tarjeta 2: PRO */}
          <div className={`rounded-xl p-2.5 sm:p-3 flex flex-col justify-between shadow-xs ${activeTier === 'pro' ? 'bg-emerald-50/40 border-2 border-emerald-500 ring-2 ring-emerald-500/20' : 'bg-blue-50/40 border-2 border-blue-300'}`}>
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-0.5">
                <span className="text-[9px] font-black text-blue-800 uppercase tracking-widest">Estándar</span>
                {activeTier === 'pro' ? (
                  <span className="bg-emerald-600 text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full">
                    Plan Actual
                  </span>
                ) : activeTier === 'executive' ? (
                  <span className="bg-blue-100 text-blue-800 text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full border border-blue-200">
                    Incluido
                  </span>
                ) : (
                  <span className="bg-emerald-600 text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full">
                    7 Días Gratis
                  </span>
                )}
              </div>
              <h3 className="text-sm font-black text-black mb-0.5">PRO</h3>
              <p className="text-[9.5px] text-black font-medium leading-snug mb-1.5">Acceso completo a todos los niveles estándar del idioma.</p>
              
              <div className="flex items-baseline gap-1 text-black mb-1 flex-wrap">
                <span className="text-[9.5px] text-black line-through">{billingPeriod === 'monthly' ? '$199' : '$1,499'}</span>
                <span className="text-lg font-black text-blue-800">{billingPeriod === 'monthly' ? '$129' : '$799'}</span>
                <span className="text-black font-bold text-[9.5px]">MXN / {billingPeriod === 'monthly' ? 'mes' : 'año'}</span>
                {billingPeriod === 'annual' && (
                  <span className="text-[9px] text-[#78590b] font-black">($66/mes)</span>
                )}
              </div>
              {activeTier === 'free' && (
                <p className="text-[8.5px] font-bold text-emerald-700 mb-1.5 leading-snug">$0 MXN hoy · Sin cobro hasta después de 7 días.</p>
              )}
              
              <hr className="border-blue-200/70 mb-1.5" />
              
              <ul className="space-y-1 text-[9.5px] text-black font-medium">
                <li className="flex gap-1.5 items-start">
                  <Check className="text-blue-600 shrink-0 mt-0.5" size={11} />
                  <span><strong>Acceso ilimitado a 900 lecciones</strong> (A1 a C1).</span>
                </li>
                <li className="flex gap-1.5 items-start">
                  <Check className="text-blue-600 shrink-0 mt-0.5" size={11} />
                  <span><strong>Sin anuncios</strong> en el dashboard.</span>
                </li>
                <li className="flex gap-1.5 items-start">
                  <Check className="text-blue-600 shrink-0 mt-0.5" size={11} />
                  <span>Vocabulario y Ajedrez ilimitados.</span>
                </li>
                <li className="flex gap-1.5 items-start">
                  <Check className="text-blue-600 shrink-0 mt-0.5" size={11} />
                  <span>Idiomas: Español, Francés, Chino</span>
                </li>
              </ul>
            </div>
            
            <div className="mt-2.5">
              {activeTier === 'pro' ? (
                <button
                  disabled
                  className="w-full py-1.5 bg-blue-100 text-blue-900 border border-blue-300 font-black text-[9.5px] uppercase tracking-wider rounded-xl cursor-default flex items-center justify-center gap-1"
                >
                  <Check size={11} /> Plan PRO Activo
                </button>
              ) : activeTier === 'executive' ? (
                <button
                  disabled
                  className="w-full py-1.5 bg-slate-100 text-black border border-slate-200 font-black text-[9.5px] uppercase tracking-wider rounded-xl cursor-default flex items-center justify-center gap-1"
                >
                  <Check size={11} /> Incluido en Executive
                </button>
              ) : (
                <button 
                  onClick={() => handleSelectPlan('pro')}
                  disabled={loading || couponLoading}
                  className="w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-[9.5px] uppercase tracking-wider rounded-xl transition-all active:scale-95 flex items-center justify-center gap-1 shadow-sm"
                >
                  {loading ? <Loader2 size={11} className="animate-spin" /> : <Zap size={11} fill="currentColor" />}
                  Probar 7 Días Gratis
                </button>
              )}
            </div>
          </div>

          {/* Tarjeta 3: EXECUTIVE */}
          <div className={`rounded-xl p-2.5 sm:p-3 flex flex-col justify-between shadow-xs ${activeTier === 'executive' ? 'bg-emerald-50/40 border-2 border-emerald-500 ring-2 ring-emerald-500/20' : 'bg-amber-50/50 border-2 border-[#D4AF37]'}`}>
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-0.5">
                <span className="text-[9px] font-black text-[#78590b] uppercase tracking-widest">Titanium</span>
                {activeTier === 'executive' ? (
                  <span className="bg-emerald-600 text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full flex items-center gap-1">
                    <Check size={9} /> Plan Activo
                  </span>
                ) : (
                  <span className="bg-amber-400 text-black border border-amber-500 text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full flex items-center gap-1">
                    <Crown size={8.5} /> {activeTier === 'pro' ? 'Upgrade' : '7 Días Gratis'}
                  </span>
                )}
              </div>
              <h3 className="text-sm font-black text-black mb-0.5">EXECUTIVE</h3>
              <p className="text-[9.5px] text-black font-medium leading-snug mb-1.5">Desbloqueo definitivo. Inglés de negocios y tutoría avanzada.</p>
              
              <div className="flex items-baseline gap-1 text-black mb-1 flex-wrap">
                <span className="text-[9.5px] text-black line-through">
                  {billingPeriod === 'monthly' ? '$399' : '$2,999'}
                </span>
                <span className="text-lg font-black text-black">
                  {billingPeriod === 'monthly' ? '$249' : '$1,499'}
                </span>
                <span className="text-black font-bold text-[9.5px]">MXN / {billingPeriod === 'monthly' ? 'mes' : 'año'}</span>
                {billingPeriod === 'annual' && (
                  <span className="text-[9px] text-[#78590b] font-black">($125/mes)</span>
                )}
              </div>
              {activeTier !== 'executive' && (
                <p className="text-[8.5px] font-bold text-emerald-700 mb-1.5 leading-snug">$0 MXN hoy · Sin cobro hasta después de 7 días.</p>
              )}
              
              <hr className="border-amber-200 mb-1.5" />
              
              <ul className="space-y-1 text-[9.5px] text-black font-medium">
                <li className="flex gap-1.5 items-start">
                  <Check className="text-[#78590b] shrink-0 mt-0.5" size={11} />
                  <span><strong>Desbloqueo de TODO el sistema</strong> sin límites.</span>
                </li>
                <li className="flex gap-1.5 items-start">
                  <Check className="text-[#78590b] shrink-0 mt-0.5" size={11} />
                  <span><strong>Temario Executive completo</strong> (negociaciones, finanzas).</span>
                </li>
                <li className="flex gap-1.5 items-start">
                  <Check className="text-[#78590b] shrink-0 mt-0.5" size={11} />
                  <span><strong>Práctica conversacional dinámica ilimitada</strong>.</span>
                </li>
                <li className="flex gap-1.5 items-start">
                  <Check className="text-[#78590b] shrink-0 mt-0.5" size={11} />
                  <span><strong>Certificación oficial</strong> de OnixLingo.</span>
                </li>
              </ul>
            </div>
            
            <div className="mt-2.5">
              {activeTier === 'executive' ? (
                <button
                  disabled
                  className="w-full py-1.5 bg-emerald-50 text-emerald-900 border border-emerald-300 font-black text-[9.5px] uppercase tracking-wider rounded-xl cursor-default flex items-center justify-center gap-1"
                >
                  <ShieldCheck size={12} className="text-emerald-700" />
                  Membresía Executive Activa
                </button>
              ) : (
                <button 
                  onClick={() => handleSelectPlan('executive')}
                  disabled={loading || couponLoading}
                  className="w-full py-1.5 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 font-black text-[9.5px] uppercase tracking-wider rounded-xl transition-all active:scale-95 flex items-center justify-center gap-1 shadow-sm"
                >
                  {loading ? <Loader2 size={11} className="animate-spin" /> : <Crown size={11} fill="currentColor" />}
                  {activeTier === 'pro' ? 'Subir a Executive' : 'Probar 7 Días Gratis'}
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Formulario Cupón (solo si aún no tiene Executive) */}
        {activeTier !== 'executive' && (
          <div className="border-t border-slate-200 pt-2.5 max-w-sm mx-auto relative z-10">
            <p className="text-[9px] text-black font-black uppercase tracking-wider text-center mb-1">
              ¿Tienes un código promocional?
            </p>
            <form onSubmit={handleRedeemCoupon} className="flex flex-col sm:flex-row gap-1.5">
              <input
                type="text"
                placeholder="Escribe tu código..."
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                disabled={couponLoading || loading}
                className="flex-1 bg-slate-50 border border-slate-300 text-black rounded-xl px-2.5 py-1 text-[11px] placeholder:text-black focus:outline-none focus:border-blue-500 transition-colors uppercase font-bold tracking-wider"
              />
              <button
                type="submit"
                disabled={couponLoading || loading || !couponCode.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white font-black px-3 py-1 rounded-xl text-[11px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1 active:scale-95 uppercase"
              >
                {couponLoading ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  'Aplicar'
                )}
              </button>
            </form>
            {couponError && (
              <p className="text-center text-[11px] text-red-700 font-bold mt-1">⚠️ {couponError}</p>
            )}
            {couponSuccess && (
              <p className="text-center text-[11px] text-emerald-700 font-bold mt-1">🎉 {couponSuccess}</p>
            )}
          </div>
        )}

        <div className="mt-2.5 text-center border-t border-slate-200 pt-2 flex flex-col sm:flex-row items-center justify-between gap-1.5">
          <span className="text-[9.5px] text-black flex items-center gap-1 font-semibold">
            <ShieldCheck size={12} className="text-emerald-600" />
            {activeTier === 'executive'
              ? 'Membresía corporativa activa con acceso total.'
              : 'Solo registro ($0 hoy) · Sin cobro hasta después de 7 días.'}
          </span>
          {!isEmbedded && (
            <div className="flex items-center gap-3 shrink-0">
              {onClose ? (
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={loading || couponLoading}
                  className="text-[11px] text-blue-700 font-black hover:text-blue-900 uppercase tracking-wider transition-colors"
                >
                  Cerrar ventana
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={loading || couponLoading}
                    className="text-[11px] text-blue-700 font-black hover:text-blue-900 uppercase tracking-wider transition-colors"
                  >
                    ← Volver atrás
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push('/dashboard')}
                    disabled={loading || couponLoading}
                    className="text-[11px] text-black font-black hover:text-black uppercase tracking-wider transition-colors"
                  >
                    Ir a pantalla principal
                  </button>
                </>
              )}
            </div>
          )}
        </div>

      </div>

      {/* ─── PASARELA DE CHECKOUT DE SIMULACIÓN PREMIUM ─── */}
      {simulatedCheckoutTier && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-sky-950/70 backdrop-blur-md animate-fade-in">
          <div className="bg-sky-50 border border-sky-200 max-w-4xl w-full p-6 md:p-8 relative shadow-[0_20px_60px_rgba(14,165,233,0.2)] flex flex-col md:flex-row gap-8 rounded-none transform scale-[0.80] origin-center">
            
            {/* Botón de cerrar */}
            <button 
              onClick={() => {
                if (!checkoutProcessing && !checkoutSuccess) {
                  setSimulatedCheckoutTier(null);
                  setCardNumber('');
                  setCardExpiry('');
                  setCardCvv('');
                  setCardName('');
                  setCheckoutError('');
                }
              }}
              className="absolute top-4 right-4 text-sky-500 hover:text-sky-900 bg-sky-100 hover:bg-sky-200 p-2 transition-all rounded-full"
              disabled={checkoutProcessing || checkoutSuccess}
            >
              <X size={16} />
            </button>

            {checkoutSuccess ? (
              /* PANTALLA DE ÉXITO */
              <div className="w-full text-center py-10 flex flex-col items-center justify-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-amber-100 border border-amber-300 flex items-center justify-center rounded-full shadow-[0_0_40px_rgba(245,158,11,0.2)]">
                    <Crown className="text-[#D4AF37]" size={40} />
                  </div>
                  <div className="absolute -top-1 -right-1 text-sky-500 animate-pulse">
                    <Sparkles size={20} />
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-sky-950 tracking-tighter uppercase font-serif italic mb-3">
                  ¡Membresía Activada con Éxito!
                </h3>
                <p className="text-xs text-sky-700 max-w-md mx-auto leading-relaxed mb-8">
                  Tu cuenta ha sido promovida al rango <strong className="text-[#D4AF37] font-bold">{simulatedCheckoutTier.toUpperCase()}</strong> en nuestro entorno de desarrollo. Ahora tienes acceso ilimitado a todo el material académico y simuladores en tiempo real.
                </p>

                <button
                  onClick={() => window.location.reload()}
                  className="px-8 py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-900 font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-none shadow-sky-500/20 rounded-none"
                >
                  Comenzar Entrenamiento
                </button>
              </div>
            ) : (
              /* FORMULARIO DE PAGO SIMULADO */
              <>
                {/* Columna Izquierda */}
                <div className="flex-1 flex flex-col justify-between border-b md:border-b-0 md:border-r border-sky-200 pb-6 md:pb-0 md:pr-8">
                  <div>
                    <span className="text-sky-600 text-[8px] font-black uppercase tracking-widest bg-sky-100 border border-sky-200 px-2 py-0.5 rounded-full">
                      Resumen de la Orden
                    </span>
                    <h3 className="text-xl font-black text-sky-950 mt-2 uppercase tracking-tight">
                      Plan {simulatedCheckoutTier === 'executive' ? 'Executive Titanium' : 'Pro Standard'}
                    </h3>
                    <p className="text-[10px] text-sky-600 mt-1">
                      Membresía comercial {billingPeriod === 'annual' ? 'anual de pago único' : 'mensual recurrente'}.
                    </p>

                    <div className="mt-4 bg-white p-4 border border-sky-100 rounded-none shadow-none">
                      <div className="flex justify-between text-xs text-sky-700">
                        <span>Membresía base</span>
                        <span className="font-semibold text-sky-950">
                          {simulatedCheckoutTier === 'executive' ? (billingPeriod === 'monthly' ? '$249.00' : '$1,499.00') : (billingPeriod === 'monthly' ? '$129.00' : '$799.00')} MXN
                      </span>
                      </div>
                      <div className="flex justify-between text-xs text-sky-700 mt-2">
                        <span>Impuestos (IVA 16%)</span>
                        <span>$0.00 MXN</span>
                      </div>
                      <div className="border-t border-sky-200 mt-3 pt-3 flex justify-between text-sm text-sky-950 font-bold">
                        <span>Total a pagar</span>
                        <span className="text-sky-600 font-black">
                          {simulatedCheckoutTier === 'executive' ? (billingPeriod === 'monthly' ? '$249.00' : '$1,499.00') : (billingPeriod === 'monthly' ? '$129.00' : '$799.00')} MXN
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* MOCKUP INTERACTIVO DE TARJETA */}
                  <div className="mt-8 relative w-full aspect-[1.586/1] bg-gradient-to-br from-blue-800 to-sky-900 border border-blue-700/80 p-5 flex flex-col justify-between shadow-xl overflow-hidden rounded-none">
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-8 bg-gradient-to-br from-amber-200 via-amber-300 to-yellow-500 rounded-none border border-amber-100/50 shadow-inner p-1 flex flex-col justify-between">
                        <div className="border-b border-amber-800/10 h-1"></div>
                        <div className="border-b border-amber-800/10 h-1"></div>
                        <div className="border-b border-amber-800/10 h-1"></div>
                      </div>
                      <span className="text-slate-900 font-bold italic tracking-tighter text-sm uppercase drop-shadow-none">
                        {cardNumber.startsWith('4') ? 'Visa Pro' : cardNumber.startsWith('5') ? 'Mastercard' : 'Bank Card'}
                      </span>
                    </div>

                    <div className="text-lg md:text-xl font-mono text-slate-900 tracking-widest text-center my-4 font-black drop-shadow-none">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="text-left drop-shadow-none">
                        <p className="text-[7px] text-sky-200 uppercase tracking-wider font-semibold">Titular</p>
                        <p className="text-[10px] text-slate-900 font-bold tracking-wide truncate max-w-[120px] uppercase font-mono">
                          {cardName || 'NOMBRE DEL TITULAR'}
                        </p>
                      </div>
                      <div className="text-right drop-shadow-none">
                        <p className="text-[7px] text-sky-200 uppercase tracking-wider font-semibold">Vence</p>
                        <p className="text-[10px] text-slate-900 font-bold font-mono">
                          {cardExpiry || 'MM/YY'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Columna Derecha */}
                <div className="flex-1 flex flex-col justify-between">
                  <form onSubmit={handleSimulatedSubmit} className="space-y-4">
                    <div>
                      <h4 className="text-xs font-black text-sky-950 uppercase tracking-wider mb-3">Detalles de la Tarjeta</h4>
                      <div className="space-y-3.5">
                        <div>
                          <label className="block text-[8px] text-sky-700 font-bold uppercase tracking-wider mb-1">Nombre en la Tarjeta</label>
                          <input
                            type="text"
                            required
                            placeholder="EJ. JOHN SMITH"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value.toUpperCase())}
                            disabled={checkoutProcessing}
                            className="w-full bg-white border border-sky-200 text-sky-950 px-3 py-2 text-xs rounded-none shadow-none focus:outline-none focus:border-sky-500 transition-colors uppercase font-mono tracking-wider"
                          />
                        </div>

                        <div>
                          <label className="block text-[8px] text-sky-700 font-bold uppercase tracking-wider mb-1">Número de Tarjeta</label>
                          <div className="relative">
                            <input
                              type="text"
                              required
                              maxLength={19}
                              placeholder="4111 2222 3333 4444"
                              value={cardNumber}
                              onChange={(e) => {
                                let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                                let matches = val.match(/\d{4,16}/g);
                                let match = matches && matches[0] || '';
                                let parts = [];
                                for (let i=0, len=match.length; i<len; i+=4) {
                                  parts.push(match.substring(i, i+4));
                                }
                                if (parts.length > 0) {
                                  setCardNumber(parts.join(' '));
                                } else {
                                  setCardNumber(val);
                                }
                              }}
                              disabled={checkoutProcessing}
                              className="w-full bg-white border border-sky-200 text-sky-950 px-3 py-2 text-xs rounded-none shadow-none focus:outline-none focus:border-sky-500 transition-colors font-mono tracking-widest pl-8"
                            />
                            <CreditCard size={14} className="absolute left-2.5 top-2.5 text-sky-400" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[8px] text-sky-700 font-bold uppercase tracking-wider mb-1">Vencimiento</label>
                            <input
                              type="text"
                              required
                              maxLength={5}
                              placeholder="MM/YY"
                              value={cardExpiry}
                              onChange={(e) => {
                                let val = e.target.value.replace(/[^0-9]/g, '');
                                if (val.length >= 2) {
                                  setCardExpiry(val.substring(0,2) + '/' + val.substring(2,4));
                                } else {
                                  setCardExpiry(val);
                                }
                              }}
                              disabled={checkoutProcessing}
                              className="w-full bg-white border border-sky-200 text-sky-950 px-3 py-2 text-xs rounded-none shadow-none focus:outline-none focus:border-sky-500 transition-colors font-mono text-center tracking-widest"
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] text-sky-700 font-bold uppercase tracking-wider mb-1">CVC / CVV</label>
                            <input
                              type="password"
                              required
                              maxLength={4}
                              placeholder="•••"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                              disabled={checkoutProcessing}
                              className="w-full bg-white border border-sky-200 text-sky-950 px-3 py-2 text-xs rounded-none shadow-none focus:outline-none focus:border-sky-500 transition-colors font-mono text-center tracking-widest"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {checkoutError && (
                      <p className="text-[10px] text-rose-500 font-semibold animate-pulse">⚠️ {checkoutError}</p>
                    )}

                    {checkoutProcessing ? (
                      <div className="w-full py-3 bg-sky-50 border border-sky-200 rounded-none flex flex-col items-center justify-center gap-2">
                        <Loader2 size={16} className="animate-spin text-sky-500" />
                        <span className="text-[9px] font-black text-sky-600 uppercase tracking-widest animate-pulse">
                          {checkoutStatusText}
                        </span>
                      </div>
                    ) : (
                      <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-900 font-black text-[10px] uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-none shadow-sky-500/20 rounded-none"
                      >
                        <Lock size={12} />
                        Simular Pago Autorizado
                      </button>
                    )}
                  </form>

                  <div className="mt-6 text-center border-t border-sky-200 pt-4">
                    <span className="text-[8px] text-sky-600 flex items-center justify-center gap-1 font-semibold uppercase tracking-wider">
                      <ShieldCheck size={11} className="text-[#D4AF37]" />
                      Conexión Simulada Segura SSL de Grado Bancario.
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};