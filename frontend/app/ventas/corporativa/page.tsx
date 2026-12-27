'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import { API_V1_URL, API_ORIGIN } from '@/lib/apiClient';
import LandingNavbar from '@/components/LandingNavbar';
import LandingFooter from '@/components/LandingFooter';
import {
  Building2, Users, Briefcase, Mail, Phone, Calculator, Check, ArrowRight,
  ShieldCheck, Loader2, Star as Sparkles, Send, FileText, ChevronRight, AlertCircle,
  Clock, Globe, Server, CheckCircle2
} from 'lucide-react';

const FloatingParticles = dynamic(() => import('@/components/FloatingParticles'), { ssr: false });

function CorporativaFormContent() {
  const searchParams = useSearchParams();
  
  // Capturar parámetros de la URL pasados desde la calculadora en planes
  const urlLicenses = searchParams.get('licenses');
  const urlTier = searchParams.get('tier');

  // Estados del Formulario
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [licenses, setLicenses] = useState(urlLicenses ? parseInt(urlLicenses) : 15);
  const [tier, setTier] = useState<'pro' | 'executive'>(urlTier === 'pro' ? 'pro' : 'executive');
  const [implementationDate, setImplementationDate] = useState('inmediato');
  const [notes, setNotes] = useState('');

  // Estados de carga e interfaz
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [dynamicPrices, setDynamicPrices] = useState({
    pro_yearly: 799,
    exec_yearly: 1499,
  });

  // Sincronizar parámetros si cambian en la URL
  useEffect(() => {
    if (urlLicenses) setLicenses(parseInt(urlLicenses));
    if (urlTier) setTier(urlTier === 'pro' ? 'pro' : 'executive');
  }, [urlLicenses, urlTier]);

  useEffect(() => {
    fetch(`${API_ORIGIN}/api/v1/billing/public/pricing`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setDynamicPrices({
          pro_yearly: data.display_price_pro_yearly || 799,
          exec_yearly: data.display_price_exec_yearly || 1499,
        });
      })
      .catch(() => {});
  }, []);

  // Cálculos de costo dinámicos alineados con /planes
  const getB2bDiscount = (count: number) => {
    if (count < 5) return 0;
    if (count <= 10) return 10;
    if (count <= 50) return 20;
    return 30;
  };

  const annualUnit = tier === 'pro' ? dynamicPrices.pro_yearly : dynamicPrices.exec_yearly;
  const rawAnnual = Math.round(annualUnit * licenses);
  const discountPercent = getB2bDiscount(licenses);
  const finalAnnual = Math.round(rawAnnual * (1 - discountPercent / 100));
  const annualSavings = rawAnnual - finalAnnual;
  const costPerMonthFinal = Math.round(finalAnnual / 12);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Validaciones básicas
    if (!companyName.trim() || !contactName.trim() || !email.trim() || !phone.trim()) {
      setFormError('Por favor complete todos los campos obligatorios.');
      return;
    }

    if (!email.includes('@')) {
      setFormError('Por favor ingrese un correo electrónico corporativo válido.');
      return;
    }

    setIsSubmitting(true);

    // Envío real al endpoint B2B del backend
    try {
      const res = await fetch(`${API_V1_URL}/b2b/corporate-lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          phone,
          licenses,
          tier,
          implementationDate,
          notes,
          costPerMonthFinal,
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.detail || 'No se pudo procesar tu solicitud.');
      }
      setIsSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setFormError(err?.message || 'Ocurrió un error de red al procesar tu solicitud. Intente de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start w-full max-w-[1820px] mx-auto">
      
      {/* Columna Izquierda: Información de cotización y arquitectura de embudo */}
      <div className="lg:col-span-5 space-y-4">
        <div className="space-y-1.5">
          <span className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest block">Licenciamiento Corporativo B2B</span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Solicitud de Propuesta Formal
          </h2>
          <p className="text-black text-xs leading-relaxed font-light">
            Completa la información de tu organización para estructurar tu cotización formal. Nuestro equipo de OnixLingo emitirá un documento oficial de facturación deducible de impuestos.
          </p>
        </div>

        {/* Resumen dinámico del requerimiento pre-llenado */}
        <div className="p-4 bg-white/95 border border-slate-200 rounded-xl shadow-sm space-y-3">
          <div className="flex justify-between items-center pb-3 border-b border-black/10">
            <h4 className="font-bold text-xs text-black uppercase tracking-wider flex items-center gap-1.5">
              <Calculator size={14} className="text-[#D4AF37]" />
              Resumen de Requerimiento
            </h4>
            <span className="px-2 py-0.5 bg-white text-[#D4AF37] text-[9px] font-bold uppercase">Pre-llenado</span>
          </div>

          <div className="space-y-2 text-xs text-black font-medium">
            <div className="flex justify-between">
              <span className="text-black">Tipo de Licencias:</span>
              <span className="text-black font-bold uppercase">Membresía {tier}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-black">Número de Colaboradores:</span>
              <span className="text-black font-bold">{licenses} usuarios</span>
            </div>
            <div className="flex justify-between">
              <span className="text-black">Descuento Volumétrico:</span>
              <span className="text-black font-bold">-{discountPercent}% OFF</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-black/10 items-baseline">
              <span className="text-black font-bold">Inversión Mensual Proyectada:</span>
              <span className="text-base font-black text-black font-mono">${costPerMonthFinal.toLocaleString()} MXN</span>
            </div>
            {annualSavings > 0 && (
              <div className="p-2 bg-[#D4AF37]/20 border border-[#D4AF37] text-[10px] text-black font-bold mt-1 text-center">
                Ahorro Anual Proyectado: ${annualSavings.toLocaleString()} MXN
              </div>
            )}
          </div>
        </div>

        {/* Explicación Técnica de la Conexión de Embudo (El Puente) */}
        <div className="p-4 bg-white/95 text-slate-900 border border-slate-200 rounded-xl space-y-3">
          <h4 className="font-bold text-xs text-[#D4AF37] uppercase tracking-widest flex items-center gap-2">
            <Server size={14} />
            Arquitectura de Conexión (El Puente)
          </h4>
          <p className="text-[11px] text-black leading-relaxed font-light">
            ¿Cómo viajan los datos desde esta página de <strong>OnixLingo</strong> hasta tu correo corporativo en <strong>onixu.company</strong>?
          </p>

          <div className="space-y-2.5 text-[11px] text-black">
            <div className="flex gap-2.5 items-start">
              <span className="w-5 h-5 rounded-full bg-slate-100 text-black flex items-center justify-center font-mono font-bold shrink-0 mt-0.5">1</span>
              <div>
                <p className="font-bold text-slate-900 mb-0.5">Disparador Webhook / API Relay:</p>
                <p className="font-light">Al enviar el formulario, el cliente envía un payload JSON seguro vía HTTPS a `https://api.onixu.company/v1/corporate-lead`.</p>
              </div>
            </div>
            <div className="flex gap-2.5 items-start">
              <span className="w-5 h-5 rounded-full bg-slate-100 text-black flex items-center justify-center font-mono font-bold shrink-0 mt-0.5">2</span>
              <div>
                <p className="font-bold text-slate-900 mb-0.5">SMTP Relay en tu Servidor:</p>
                <p className="font-light">Tu servidor API en `onixu.company` valida la firma del webhook, formatea un template HTML premium y lo envía a tu correo usando SMTP seguro.</p>
              </div>
            </div>
            <div className="flex gap-2.5 items-start">
              <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-slate-900 flex items-center justify-center font-mono font-bold shrink-0 mt-0.5">3</span>
              <div>
                <p className="font-bold text-slate-900 mb-0.5">Notificación CRM Automatizada:</p>
                <p className="font-light">Además de recibirlo en tu correo, el payload alimenta directamente tu CRM empresarial corporativo para seguimiento de ventas.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Columna Derecha: El Formulario */}
      <div className="lg:col-span-7 bg-white/95 border border-slate-200 rounded-xl p-5 md:p-6 shadow-md relative overflow-hidden">
        
        <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37]" />

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-base md:text-lg font-bold text-slate-900">Formulario de Requerimiento</h3>
              <p className="text-[11px] text-black">Todos los campos con (*) son requeridos de forma obligatoria.</p>
            </div>

            {formError && (
              <div className="p-3 bg-[#D4AF37]/10 border border-red-200 text-[#D4AF37] text-xs flex gap-2 items-center animate-pulse">
                <AlertCircle size={14} className="shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              
              {/* Nombre de la Empresa */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-black uppercase tracking-wider block">Nombre de la Empresa *</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black"><Building2 size={14} /></span>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ej. OnixLingo S.A."
                    className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:bg-white focus:border-black outline-none font-medium"
                  />
                </div>
              </div>

              {/* Nombre del Contacto */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-black uppercase tracking-wider block">Nombre del Contacto *</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black"><Briefcase size={14} /></span>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ej. Ing. A. P. C."
                    className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:bg-white focus:border-black outline-none font-medium"
                  />
                </div>
              </div>

              {/* Correo Electrónico Corporativo */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-black uppercase tracking-wider block">Correo Corporativo *</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black"><Mail size={14} /></span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ej. aperez@onixu.company"
                    className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:bg-white focus:border-black outline-none font-medium"
                  />
                </div>
              </div>

              {/* Teléfono de Contacto */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-black uppercase tracking-wider block">Teléfono de Contacto *</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black"><Phone size={14} /></span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. +52 55 1234 5678"
                    className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:bg-white focus:border-black outline-none font-medium"
                  />
                </div>
              </div>

              {/* Número de Licencias */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-black uppercase tracking-wider block">Número de Licencias *</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={licenses}
                  onChange={(e) => setLicenses(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg focus:bg-white focus:border-black outline-none font-medium"
                />
              </div>

              {/* Tipo de Plan */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-black uppercase tracking-wider block">Nivel de Membresía *</label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value as 'pro' | 'executive')}
                  className="w-full text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg focus:bg-white focus:border-black outline-none font-medium"
                >
                  <option value="pro">Pro (Estándar)</option>
                  <option value="executive">Executive (Alta Dirección Elite)</option>
                </select>
              </div>
            </div>

            {/* Fecha de Implementación */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-black uppercase tracking-wider block">Fecha Estimada de Implementación</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'inmediato', label: 'Inmediato' },
                  { id: '1mes', label: '1 a 3 meses' },
                  { id: '3meses', label: 'Más de 3 meses' }
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setImplementationDate(d.id)}
                    className={`py-2 px-1 text-center text-xs font-bold border transition-colors ${implementationDate === d.id ? 'border-black bg-white text-[#D4AF37]' : 'bg-white border-gray-200 hover:border-black text-black'}`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Notas y Requerimientos especiales */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-black uppercase tracking-wider block">Requerimientos Especiales / Notas</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. Necesitamos integración con SSO corporativo o soporte personalizado para un dialecto específico..."
                className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-lg focus:bg-white focus:border-black outline-none font-medium"
                rows={3}
              />
            </div>

            <div className="pt-4 border-t border-black/10 flex justify-between items-center gap-4">
              <span className="text-[10px] text-black flex items-center gap-1 font-medium">
                <ShieldCheck size={14} className="text-[#D4AF37]" />
                Auditoría E2E segura SOC2.
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-white hover:bg-slate-50 text-[#D4AF37] font-bold py-3.5 px-8 text-xs tracking-wider uppercase transition-all shadow-none active:scale-95 flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> Procesando...
                  </>
                ) : (
                  <>
                    <Send size={14} /> Solicitar Propuesta B2B
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center space-y-6 py-12">
            <div className="w-16 h-16 bg-[#D4AF37]/20 border border-[#D4AF37] text-black flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={32} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-black">¡Requerimiento B2B Recibido!</h3>
              <p className="text-black text-xs max-w-md mx-auto leading-relaxed">
                Los datos de tu cotización han sido procesados y transmitidos con éxito al embudo API de <strong>onixu.company</strong>. Recibirás la propuesta oficial y plan de estudios corporativo en tu correo corporativo en menos de 24 horas.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-4 max-w-sm mx-auto text-left text-xs space-y-1.5 text-black font-medium">
              <p>?? <strong>Enviado a:</strong> {email}</p>
              <p>?? <strong>Empresa:</strong> {companyName}</p>
              <p>?? <strong>Contacto:</strong> {contactName}</p>
              <p>?? <strong>Licencias:</strong> {licenses} ({tier === 'pro' ? 'Pro' : 'Executive'})</p>
            </div>

            <div className="flex gap-4 justify-center pt-4">
              <button
                onClick={() => setIsSubmitted(false)}
                className="border border-black hover:bg-white hover:text-[#D4AF37] bg-white text-black font-bold py-2.5 px-8 text-xs uppercase tracking-wider transition-colors"
              >
                Crear Otra Solicitud
              </button>
              <Link href="/planes">
                <button className="bg-white hover:bg-slate-50 text-[#D4AF37] font-bold py-2.5 px-8 text-xs uppercase tracking-wider transition-all shadow-none">
                  Volver a Planes
                </button>
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function CorporativaPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-[#D4AF37]/20 selection:text-black overflow-x-hidden relative">
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <FloatingParticles />

      <div className="relative z-10">
      <LandingNavbar />

      {/* HEADER HERO */}
      <header className="pt-16 md:pt-20 pb-6 md:pb-8 px-3 md:px-6 lg:px-8 text-center bg-slate-50/35">
        <div className="w-full max-w-[1720px] mx-auto space-y-2.5">
          <h1 className="text-3xl md:text-[42px] font-black text-black tracking-tight leading-tight uppercase font-serif italic">
            Infraestructura de Licenciamiento <span className="text-[#D4AF37]">Corporativo B2B</span>
          </h1>
          <p className="text-[13px] md:text-[15px] text-black max-w-3xl mx-auto font-light">
            Portal interactivo de tarificación volumétrica para el despliegue a gran escala de planes lingüísticos de alto rendimiento dentro de organizaciones filiales de OnixLingo.
          </p>
        </div>
      </header>

      {/* Main Content Area Wrap in Suspense for useSearchParams */}
      <main className="py-6 md:py-10 px-3 md:px-6 lg:px-8 relative z-10 bg-transparent">
        <Suspense fallback={
          <div className="flex justify-center items-center py-16">
            <Loader2 className="animate-spin text-black" size={24} />
          </div>
        }>
          <CorporativaFormContent />
        </Suspense>
      </main>

      <LandingFooter />
      </div>
    </div>
  );
}
