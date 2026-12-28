'use client';
import { API_ORIGIN } from '@/lib/apiClient';
import LandingFooter from '@/components/LandingFooter';
import LandingNavbar from '@/components/LandingNavbar';
import MiniVortexTransition from '@/components/MiniVortexTransition';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  Check, Shield, Zap, HelpCircle, ArrowRight, Percent, Calculator, Menu, X
} from 'lucide-react';

const FloatingParticles = dynamic(() => import('@/components/FloatingParticles'), { ssr: false });

const plans = [
  {
    name: 'Free',
    desc: 'Acceso inicial para exploración del ecosistema de idiomas.',
    priceMonthly: 0,
    priceYearly: 0,
    equivalentMonthly: 0,
    features: [
      'Acceso a lecciones estándar (Inglés, Francés, Chino)',
      '2 puzzles diarios de Ajedrez Cognitivo',
      'Modo Fácil en bloques de vocabulario',
      'Feedback básico de voz Sistema',
      'Acceso al dashboard global'
    ],
    cta: 'Empezar Gratis',
    popular: false,
    color: 'slate'
  },
  {
    name: 'Pro',
    desc: 'El plan idóneo para profesionales independientes y entusiastas.',
    priceMonthly: 129,
    priceYearly: 799,
    equivalentMonthly: 66,
    features: [
      'Acceso ilimitado a currículum completo A1-C2',
      'Puzzles de Ajedrez Cognitivo ILIMITADOS',
      'Modo Pro de Vocabulario (Fácil, Medio y Rápido con +100 XP)',
      'Análisis de voz fonético estándar',
      'Seguimiento de experiencia (XP), rachas y 100 trofeos',
      'Soporte prioritario por correo'
    ],
    cta: 'Probar 7 Días Gratis',
    popular: false,
    color: 'indigo'
  },
  {
    name: 'Executive',
    desc: 'Membresía Alta Dirección definitiva con simulación de juntas de nivel de élite.',
    priceMonthly: 249,
    priceYearly: 1499,
    equivalentMonthly: 125,
    features: [
      'Acceso COMPLETO a todos los idiomas e Sistema Coach',
      'Corporativo Simulator interactivo (Escenarios M&A, VC Pitch, etc.)',
      'Módulo de Speech Analytics Avanzado (8 dimensiones fonéticas)',
      'Acreditación oficial "Executive Speech Standard"',
      'Reportes ejecutivos de rendimiento detallados',
      'Descuentos en licencias corporativas adicionales',
      'Soporte prioritario 24/7 de OnixLingo'
    ],
    cta: 'Probar 7 Días Gratis',
    popular: true,
    color: 'amber'
  }
];

const faqs = [
  { q: '¿Cómo funciona la garantía de reembolso de 14 días de Paddle?', a: 'En cumplimiento con los Buyer Terms de nuestro Merchant of Record (Paddle.com), cuentas con una garantía incondicional de reembolso mínimo de 14 días calendario desde el momento del pago. Si decides cancelar dentro de este periodo, recibirás la devolución total del 100% de tu dinero de inmediato.' },
  { q: '¿Puedo cambiar de plan o cancelar en cualquier momento?', a: 'Sí, puedes subir de nivel, bajar o cancelar tu suscripción directamente desde tu panel de facturación en el dashboard con un solo clic. Si cancelas, seguirás teniendo acceso completo hasta que termine el periodo facturado.' },
  { q: '¿Cómo se calcula la experiencia (XP) en la plataforma?', a: 'Cada lección completada de idiomas o vocabulario otorga experiencia (hasta +100 XP según tu desempeño) y en Ajedrez sumas +25 XP por ejercicio resuelto en la academia y de +10 XP a +250 XP al vencer al Simulador según la dificultad.' },
  { q: '¿Ofrecen descuentos corporativos para equipos enteros?', a: 'Sí, contamos con una calculadora B2B interactiva para compras por volumen a partir de 5 licencias. Esto incluye acceso multi-tenant de analíticas e integraciones seguras con SSO.' }
];

const API_URL = API_ORIGIN;

export default function PlanesPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [employeeCount, setEmployeeCount] = useState(15);
  const [b2bPlanType, setB2bPlanType] = useState<'pro' | 'executive'>('executive');
  const [dynamicPrices, setDynamicPrices] = useState({
    pro_monthly: 129,
    pro_yearly: 799,
    exec_monthly: 249,
    exec_yearly: 1499
  });

  React.useEffect(() => {
    fetch(`${API_URL}/api/v1/billing/public/pricing`)
      .then(res => res.json())
      .then(data => {
        setDynamicPrices({
          pro_monthly: data.display_price_pro_monthly || 129,
          pro_yearly: data.display_price_pro_yearly || 799,
          exec_monthly: data.display_price_exec_monthly || 249,
          exec_yearly: data.display_price_exec_yearly || 1499
        });
      })
      .catch(err => console.error("Error fetching pricing:", err));
  }, []);
  
  const getB2bDiscount = (count: number) => {
    if (count < 5) return 0;
    if (count <= 10) return 10;
    if (count <= 50) return 20;
    return 30;
  };

  const annualSavingsPercent = Math.max(
    0,
    Math.round((1 - dynamicPrices.exec_yearly / Math.max(1, dynamicPrices.exec_monthly * 12)) * 100)
  );

  const calculateB2bCost = () => {
    const annualUnit = b2bPlanType === 'pro' ? dynamicPrices.pro_yearly : dynamicPrices.exec_yearly;
    const rawAnnual = Math.round(annualUnit * employeeCount);
    const discount = getB2bDiscount(employeeCount);
    const finalAnnual = Math.round(rawAnnual * (1 - discount / 100));
    const savedAnnual = rawAnnual - finalAnnual;
    return {
      rawAnnual,
      discountPercent: discount,
      savedAnnual,
      finalAnnual,
      finalMonthly: Math.round(finalAnnual / 12),
    };
  };

  const b2bResults = calculateB2bCost();

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-[#D4AF37]/30 selection:text-black overflow-x-hidden relative">
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <FloatingParticles />

      <MiniVortexTransition>
      <div className="min-h-screen bg-transparent">
      
      {/* NAVBAR */}
      <LandingNavbar />

      {/* HERO */}
      <header className="pt-14 md:pt-20 pb-6 md:pb-8 px-3 md:px-6 lg:px-8 text-center relative overflow-hidden bg-slate-50/35">
        <div className="w-full max-w-[1720px] mx-auto relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 md:px-3 md:py-1 bg-white border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] md:text-[11px] font-bold uppercase tracking-widest shadow-none">
            <Zap size={10} className="text-[#D4AF37] animate-pulse" />
            Tarifas Claras y Flexibles
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-[46px] font-extrabold text-slate-900 tracking-tight leading-tight">
            Planes de Membresía para tu <span className="text-[#D4AF37]">Aceleración Profesional.</span>
          </h1>
          <p className="text-xs md:text-[15px] text-black max-w-3xl mx-auto leading-relaxed font-light">
            Selecciona el plan adecuado para tus metas académicas. Todos nuestros pagos cuentan con la protección incondicional de Paddle.
          </p>

          {/* Toggle Period */}
          <div className="flex items-center justify-center gap-3 pt-1.5">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${billingPeriod === 'monthly' ? 'text-slate-900' : 'text-black'}`}>Mensual</span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="w-10 h-5 bg-white border border-gray-500 p-0.5 flex items-center relative cursor-pointer"
            >
              <div className={`w-3.5 h-3.5 bg-[#D4AF37] transition-all ${billingPeriod === 'yearly' ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-[11px] font-bold uppercase tracking-wider ${billingPeriod === 'yearly' ? 'text-slate-900' : 'text-black'}`}>Anual</span>
              <span className="px-1.5 py-0.5 bg-[#D4AF37]/20 text-[#D4AF37] text-[8px] font-black uppercase tracking-widest">Ahorra hasta {annualSavingsPercent}%</span>
            </div>
          </div>
        </div>
      </header>

      {/* PADDLE COMPLIANCE BADGE */}
      <section className="py-2.5 px-3 md:px-6 lg:px-8 bg-white/75 backdrop-blur-sm border-y border-gray-200/80">
        <div className="w-full max-w-[1820px] mx-auto bg-white/95 border border-slate-200 rounded-xl p-3 md:px-5 md:py-3 flex flex-col sm:flex-row items-center gap-3 shadow-none">
          <div className="w-8 h-8 bg-slate-50 rounded-lg text-[#D4AF37] flex items-center justify-center shrink-0">
            <Shield size={18} />
          </div>
          <div className="space-y-0.5 text-center sm:text-left">
            <h4 className="font-bold text-black text-xs flex items-center justify-center sm:justify-start gap-1.5">
              Garantía de Reembolso Total de 14 Días
              <span className="px-1.5 py-0.5 bg-white border border-slate-300 text-black text-[8px] font-bold">Paddle Verified</span>
            </h4>
            <p className="text-[11px] text-black leading-relaxed font-light">
              Procesado por <strong>Paddle</strong> como Merchant of Record. Cuentas con un periodo mínimo incondicional de 14 días para solicitar el reembolso total si no estás satisfecho.
            </p>
          </div>
        </div>
      </section>

      {/* PRICING GRID */}
      <section className="py-6 md:py-9 px-3 md:px-6 lg:px-8 bg-slate-50/35 border-b border-gray-200/80">
        <div className="w-full max-w-[1820px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {plans.map((p) => {
            const isExecutive = p.name === 'Executive';
            const isPro = p.name === 'Pro';
            
            let priceMonthly = p.priceMonthly;
            let priceYearly = p.priceYearly;
            
            if (isPro) {
              priceMonthly = dynamicPrices.pro_monthly;
              priceYearly = dynamicPrices.pro_yearly;
            } else if (isExecutive) {
              priceMonthly = dynamicPrices.exec_monthly;
              priceYearly = dynamicPrices.exec_yearly;
            }
            
            const isPaid = isPro || isExecutive;
            const price = billingPeriod === 'monthly' ? priceMonthly : priceYearly;
            const equivalentMonthly = Math.round(priceYearly / 12);
            
            return (
              <div
                key={p.name}
                className={`bg-white/95 p-4 md:p-6 flex flex-col justify-between relative transition-all group rounded-xl ${isExecutive ? 'border-2 border-[#D4AF37] shadow-lg ring-1 ring-[#D4AF37]/10' : 'border border-gray-200 shadow-sm hover:border-gray-300'}`}
              >
                {isExecutive && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black text-[8px] md:text-[9px] font-bold px-2.5 md:px-3.5 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                    Recomendado
                  </div>
                )}

                <div className="space-y-3.5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-black text-lg md:text-xl text-black uppercase tracking-tight">{p.name}</h3>
                      {isPaid && (
                        <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[9px] font-black uppercase tracking-wider rounded-full">
                          7 días gratis
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-black mt-1 font-medium leading-relaxed">{p.desc}</p>
                  </div>

                  <div className="border-t border-b border-black/10 py-3 flex flex-col gap-0.5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs font-bold text-black">$</span>
                      <span className="text-3xl md:text-[34px] font-black text-slate-900 tracking-tight font-mono">{price}</span>
                      <span className="text-[10px] text-black font-bold uppercase">MXN / {billingPeriod === 'monthly' ? 'mes' : 'año'}</span>
                    </div>
                    {billingPeriod === 'yearly' && equivalentMonthly > 0 && (
                      <span className="text-[9px] font-bold text-black/70">
                        (Equivale a ${equivalentMonthly} MXN/mes)
                      </span>
                    )}
                    {isPaid && (
                      <span className="text-[10px] font-bold text-emerald-700 leading-snug">
                        $0 MXN hoy · Solo registras tu método de pago; no se cobrará nada hasta después de los 7 días.
                      </span>
                    )}
                  </div>

                  <ul className="space-y-2">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-black font-medium leading-snug">
                        <Check size={13} className={`shrink-0 mt-0.5 ${isExecutive ? 'text-[#D4AF37]' : 'text-black'}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-2">
                  <Link href={`/register?tier=${p.name.toLowerCase()}&billing=${billingPeriod}`} className="w-full block">
                    <button
                      className={`w-full py-2.5 px-4 font-bold text-[11px] uppercase tracking-widest transition-all rounded-lg ${isExecutive ? 'bg-[#D4AF37] hover:bg-[#b5952f] text-black border border-[#D4AF37]' : 'bg-slate-50 hover:bg-slate-900 hover:text-white border border-slate-200 text-slate-900'}`}
                    >
                      {p.cta}
                    </button>
                  </Link>
                  <p className="text-[8px] text-black text-center font-bold uppercase tracking-wider mt-2">
                    {isPaid ? 'Solo registro · Sin cobro hasta después de los 7 días · Garantía Paddle 14 días' : 'Sin tarjeta requerida'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* B2B BULK CALCULATOR */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 bg-transparent text-black border-b border-gray-200/80 relative overflow-hidden">
        <div className="w-full max-w-[1820px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[9px] md:text-[10px] font-black text-black uppercase tracking-widest bg-[#D4AF37] px-2 py-0.5 inline-block">Enterprise Calculator</span>
              <h2 className="text-xl md:text-[26px] font-bold tracking-tight text-black leading-tight">
                Licenciamiento Corporativo B2B
              </h2>
              <p className="text-black leading-relaxed font-light text-[13px]">
                Añade colaboradores a tu plan corporativo de OnixLingo y obtén automáticamente descuentos por volumen en tu suscripción anual.
              </p>

              <div className="space-y-2 pt-1.5 font-medium text-[11px] text-black">
                <div className="flex items-center gap-2">
                  <Percent size={11} className="text-black" />
                  <span>5-10 colaboradores: <strong>10% descuento</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Percent size={11} className="text-black" />
                  <span>11-50 colaboradores: <strong>20% descuento</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Percent size={11} className="text-[#D4AF37]" />
                  <span>51+ colaboradores: <strong>30% descuento</strong></span>
                </div>
              </div>
            </div>

            {/* Calculator Widget */}
            <div className="lg:col-span-7 bg-white/95 border border-gray-200 rounded-xl p-4 md:p-6 shadow-md">
              <div className="space-y-3.5">
                
                <div className="flex gap-4 border-b border-black/15 pb-2">
                  <button
                    onClick={() => setB2bPlanType('pro')}
                    className={`flex-1 pb-1 text-center text-xs font-bold transition-all border-b-2 ${b2bPlanType === 'pro' ? 'border-black text-black' : 'border-transparent text-black hover:text-black'}`}
                  >
                    Licencia Pro
                  </button>
                  <button
                    onClick={() => setB2bPlanType('executive')}
                    className={`flex-1 pb-1 text-center text-xs font-bold transition-all border-b-2 ${b2bPlanType === 'executive' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-black hover:text-black'}`}
                  >
                    Licencia Executive
                  </button>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-black">Colaboradores:</span>
                    <span className="text-slate-900 bg-slate-50 px-2 py-0.5 font-mono rounded">{employeeCount} licencias</span>
                  </div>
                  <input
                    type="range" min="1" max="150" value={employeeCount}
                    onChange={(e) => setEmployeeCount(parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 accent-black transition-colors"
                  />
                </div>

                <div className="bg-slate-50/70 border border-slate-200 rounded-lg p-3.5 md:p-4 space-y-2 font-mono text-[11px]">
                  <div className="flex justify-between text-black">
                    <span>Costo base anual:</span>
                    <span className={b2bResults.discountPercent > 0 ? 'line-through' : ''}>${b2bResults.rawAnnual.toLocaleString()} MXN</span>
                  </div>

                  <div className="flex justify-between items-center text-black font-bold">
                    <span>Descuento aplicado:</span>
                    <span className="bg-[#D4AF37]/20 px-2 py-0.5 border border-[#D4AF37]">-{b2bResults.discountPercent}% OFF</span>
                  </div>

                  <div className="flex justify-between text-black pb-2 border-b border-black/15">
                    <span>Ahorro total:</span>
                    <span className="text-black font-bold">-${b2bResults.savedAnnual.toLocaleString()} MXN / año</span>
                  </div>

                  <div className="flex justify-between items-baseline pt-1">
                    <span className="text-xs font-bold text-black">Costo total proyectado:</span>
                    <div className="text-right">
                      <p className="text-xl font-black text-black font-mono">${b2bResults.finalMonthly.toLocaleString()} <span className="text-[10px] font-bold text-black">MXN / mes</span></p>
                      <p className="text-[9px] text-black uppercase mt-0.5">Anualizado: ${b2bResults.finalAnnual.toLocaleString()} MXN</p>
                    </div>
                  </div>
                </div>

                <div>
                  <Link href={`/ventas/corporativa?licenses=${employeeCount}&tier=${b2bPlanType}`} className="w-full block">
                    <button className="w-full py-2.5 bg-white hover:bg-slate-50 text-[#D4AF37] font-bold text-[11px] uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-none border border-[#D4AF37] rounded-lg">
                      <Calculator size={12} /> Solicitar Cotización Formal
                    </button>
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 bg-slate-50/35 text-slate-900">
        <div className="w-full max-w-[1820px] mx-auto">
          <div className="text-center mb-5 md:mb-6 space-y-1">
            <h2 className="text-xl md:text-[26px] font-bold text-slate-900 tracking-tight font-serif">Tabla Comparativa</h2>
            <p className="text-black text-[13px] max-w-md mx-auto">Estudio detallado de los beneficios y límites de cada membresía.</p>
          </div>

          <div className="overflow-x-auto border border-gray-200 rounded-xl bg-white/95 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 text-[9px] text-black font-bold uppercase tracking-wider border-b border-slate-200 font-mono">
                  <th className="p-2.5 md:p-3 border-r border-slate-200">Característica</th>
                  <th className="p-2.5 md:p-3 border-r border-slate-200">Free</th>
                  <th className="p-2.5 md:p-3 border-r border-slate-200">Pro</th>
                  <th className="p-2.5 md:p-3">Executive</th>
                </tr>
              </thead>
              <tbody className="text-xs text-black font-medium">
                {[
                  { name: 'Cursos de Idiomas (Inglés, Chino, Francés)', f: 'Lecciones básicas', p: 'Completo (A1 a C2)', e: 'Completo + Multi-accent' },
                  { name: 'Ajedrez Cognitivo Estratégico', f: '2 puzzles diarios', p: 'Ilimitado', e: 'Ilimitado + Tutor automatizado' },
                  { name: 'Drills de Vocabulario', f: 'Solo Fácil', p: 'Fácil, Medio y Pro', e: 'Acceso Total + SRS' },
                  { name: 'Experiencia (XP) y Trofeos', f: 'Estándar', p: 'XP completo + Trofeos', e: 'XP completo + Reportes' },
                  { name: 'Corporativo Simulator Alta Dirección', f: 'No', p: 'No', e: 'Ilimitado (60 unidades)' },
                  { name: 'Speech Analytics Diagnostics', f: 'Standard Feedback', p: 'Standard Feedback', e: 'Avanzado de 8 dimensiones fonéticas' },
                  { name: 'Reportes Ejecutivos de Progreso', f: 'No', p: 'No', e: 'Sí' }
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50/60">
                    <td className="p-2.5 md:p-3 font-bold text-slate-900 border-r border-slate-200">{row.name}</td>
                    <td className="p-2.5 md:p-3 border-r border-slate-200 text-black">{row.f}</td>
                    <td className="p-2.5 md:p-3 border-r border-slate-200 text-black font-bold">{row.p}</td>
                    <td className="p-2.5 md:p-3 text-[#D4AF37] font-black">{row.e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 bg-transparent border-t border-gray-200/80 text-black">
        <div className="w-full max-w-[1820px] mx-auto">
          <div className="text-center mb-5 md:mb-6 space-y-1">
            <h2 className="text-xl md:text-[26px] font-bold text-black">Preguntas Frecuentes</h2>
            <p className="text-black text-[13px]">Respuestas rápidas sobre facturación y la pasarela de pago segura de Paddle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-3.5 md:p-4 bg-white/95 border border-gray-200 rounded-xl space-y-1 shadow-sm">
                <h4 className="font-bold text-black text-sm md:text-[15px] flex items-start gap-2">
                  <HelpCircle size={14} className="text-[#D4AF37] mt-0.5 shrink-0" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs text-black leading-relaxed pl-5 font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <LandingFooter />
      </div>
      </MiniVortexTransition>
    </div>
  );
}
