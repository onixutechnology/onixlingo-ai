'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, ArrowRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import apiClient, { extractApiError } from '@/lib/apiClient';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const { data } = await apiClient.post('/auth/forgot-password', { email });
      setStatus('success');
      setMessage(data.message || 'Enlace de recuperación enviado.');
    } catch (error: any) {
      setStatus('error');
      setMessage(extractApiError(error, 'Error de conexión.'));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 font-sans selection:bg-[#D4AF37]/30 selection:text-slate-900 relative">

      <div className="sm:mx-auto sm:w-full sm:max-w-[520px] text-center relative z-10 mb-10">
        <div className="mx-auto h-14 w-14 bg-[#D4AF37]/20 flex items-center justify-center mb-5 border border-[#D4AF37]/30">
          <Mail className="text-[#D4AF37]" size={26} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase font-serif italic leading-none">
          Recuperar <span className="text-[#D4AF37]">Acceso</span>
        </h2>
        <p className="mt-3 text-[11px] font-black text-black uppercase tracking-[0.3em]">
          Protocolo de Restablecimiento de Credenciales
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-[520px] relative z-10">
        <div className="bg-white border border-slate-200 p-8 sm:p-12 shadow-sm rounded-none">

          {status === 'success' ? (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
                <CheckCircle className="h-8 w-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-xl font-black text-black uppercase font-serif italic mb-4">Verifique su Correo</h3>
              <p className="text-xs font-bold text-black uppercase tracking-widest leading-relaxed mb-8">
                {message}
              </p>
              <Link href="/login">
                <button className="w-full py-4 bg-amber-400 hover:bg-amber-500 text-black text-xs font-black uppercase tracking-[0.2em] transition-all border border-amber-500">
                  Retornar al Sistema
                </button>
              </Link>
            </div>
          ) : (
            <form className="space-y-7" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-xs font-black text-black uppercase tracking-widest mb-2.5 ml-1">
                  Dirección Institucional
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-black" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-11 pr-4 py-4 border border-slate-300 rounded-none bg-white text-black focus:outline-none focus:border-[#D4AF37] transition-all text-sm font-bold"
                  />
                </div>
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-red-700 bg-red-50 p-3.5 border border-red-200 text-xs font-bold">
                  <AlertCircle size={16} className="shrink-0" />
                  <p>{message}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex justify-center items-center gap-2 py-4 px-5 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-[0.2em] active:scale-95 transition-all disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <Loader2 className="animate-spin h-5 w-5" />
                ) : (
                  <>SOLICITAR ENLACE <ArrowRight size={16} /></>
                )}
              </button>

              <div className="flex items-center justify-center pt-5 border-t border-slate-200">
                <Link href="/login" className="flex items-center gap-2 text-xs font-black text-black hover:text-[#D4AF37] transition-colors uppercase tracking-[0.2em]">
                  <ArrowLeft size={14} /> Cancelar y Volver
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
