'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck, XCircle, Loader2, Search, Calendar,
  Award, CheckCircle2, ArrowLeft, Hash
} from 'lucide-react';
import { API_V1_URL } from '@/lib/apiClient';
import { BrandLogo } from '@/components/BrandLogo';

interface VerifiedCertificate {
  valid: boolean;
  integrity_verified: boolean;
  is_revoked: boolean;
  folio: string;
  student_name: string;
  title: string;
  lesson_id: string;
  lesson_type: string;
  language: string;
  score: number;
  score_label: string;
  score_display: string;
  cefr_level: string;
  tier_label: string;
  xp_earned: number;
  signature_code: string;
  signature_status: string;
  issued_at: string;
  downloadable: boolean;
}

const LANG_NAMES: Record<string, string> = {
  en: 'Inglés',
  fr: 'Francés',
  zh: 'Chino Mandarín',
};

export default function VerifyCertificatePage() {
  const params = useParams();
  const router = useRouter();
  const folioParam = decodeURIComponent(String(params?.folio || '')).trim().toUpperCase();

  const [queryFolio, setQueryFolio] = useState(folioParam);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<VerifiedCertificate | null>(null);

  useEffect(() => {
    setQueryFolio(folioParam);
    if (!folioParam) {
      setLoading(false);
      setError('Folio no especificado.');
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(`${API_V1_URL}/certificates/verify/${encodeURIComponent(folioParam)}`)
      .then(async (res) => {
        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          throw new Error(errBody?.detail || 'Folio no encontrado en el registro de OnixLingo.');
        }
        return res.json();
      })
      .then((json: VerifiedCertificate) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) {
          setData(null);
          setError(err.message || 'No se pudo verificar este folio.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [folioParam]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = queryFolio.trim().toUpperCase();
    if (!cleaned) return;
    router.push(`/verify/${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandLogo className="w-8 h-8" />
          <div className="min-w-0">
            <h1 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-950 truncate">
              OnixLingo · Verificación Oficial
            </h1>
            <p className="text-[10px] font-mono text-slate-600 truncate">
              Registro Público de Credenciales Académicas
            </p>
          </div>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-black transition-colors shrink-0"
        >
          <ArrowLeft size={13} />
          <span>Ir a OnixLingo</span>
        </Link>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 sm:py-10 space-y-5">
        <form onSubmit={handleLookup} className="bg-white border border-slate-200 p-3 flex gap-2 shadow-xs">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={queryFolio}
              onChange={(e) => setQueryFolio(e.target.value.toUpperCase())}
              placeholder="Ingresa folio (ej. ONX-2026-000001-A4B2)"
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm font-mono font-bold text-slate-950 bg-slate-50 border border-slate-300 outline-none focus:border-amber-500 focus:bg-white"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-colors shrink-0"
          >
            Verificar
          </button>
        </form>

        {loading && (
          <div className="bg-white border border-slate-200 p-10 flex flex-col items-center justify-center gap-3 text-center shadow-xs">
            <Loader2 size={28} className="text-amber-700 animate-spin" />
            <p className="text-sm font-bold text-slate-800">
              Consultando folio <span className="font-mono">{folioParam}</span> en el registro...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-white border-2 border-rose-300 p-6 space-y-3 shadow-sm">
            <div className="flex items-center gap-3 text-rose-800">
              <XCircle size={28} className="shrink-0" />
              <div>
                <h2 className="text-base font-black uppercase tracking-wide">Folio No Válido o No Registrado</h2>
                <p className="text-xs font-mono text-slate-700 mt-0.5">{folioParam || 'Sin folio'}</p>
              </div>
            </div>
            <p className="text-sm font-medium text-slate-800">{error}</p>
          </div>
        )}

        {!loading && data && (
          <div className="bg-white border-2 border-[#D4AF37] shadow-lg overflow-hidden">
            <div className={`px-5 py-3.5 border-b border-amber-300 flex items-center justify-between gap-2 flex-wrap ${
              data.valid ? 'bg-emerald-50' : 'bg-rose-50'
            }`}>
              <div className="flex items-center gap-2.5">
                {data.valid ? (
                  <ShieldCheck size={22} className="text-emerald-700 shrink-0" />
                ) : (
                  <XCircle size={22} className="text-rose-700 shrink-0" />
                )}
                <div>
                  <span className={`text-xs font-black uppercase tracking-wider block ${
                    data.valid ? 'text-emerald-900' : 'text-rose-900'
                  }`}>
                    {data.valid ? 'Credencial Auténtica y Verificada' : 'Credencial Inválida o Revocada'}
                  </span>
                  <span className="text-[11px] font-mono text-slate-700">
                    Integridad HMAC: {data.integrity_verified ? 'Verificada ✓' : 'No coincide ✗'}
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-white border border-amber-400 text-amber-950 text-xs font-mono font-black">
                {data.folio}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">
                  Titular de la Credencial
                </span>
                <h2 className="text-2xl font-black font-serif text-slate-950 mt-1 break-words">
                  {data.student_name}
                </h2>
                <p className="text-xs font-bold text-amber-900 uppercase tracking-wider mt-1.5">
                  {data.title}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="border border-slate-200 bg-slate-50 p-3">
                  <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-600 block">
                    {data.score_label}
                  </span>
                  <span className="text-lg font-black font-mono text-[#8A6500] mt-0.5 block">
                    {data.score_display}
                  </span>
                </div>

                <div className="border border-slate-200 bg-slate-50 p-3">
                  <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-600 block">
                    Nivel MCER
                  </span>
                  <span className="text-lg font-black font-mono text-black mt-0.5 block">
                    {data.cefr_level}
                  </span>
                </div>

                <div className="border border-slate-200 bg-slate-50 p-3">
                  <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-600 block">
                    Desempeño
                  </span>
                  <span className="text-sm font-black text-black mt-1 block">
                    {data.tier_label}
                  </span>
                </div>

                <div className="border border-slate-200 bg-slate-50 p-3">
                  <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-600 block">
                    Idioma
                  </span>
                  <span className="text-sm font-black text-slate-900 mt-1 block">
                    {LANG_NAMES[data.language] || data.language.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-amber-50/50 border border-amber-200 p-3.5">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-amber-800 shrink-0" />
                  <div>
                    <span className="text-[10px] font-black uppercase text-slate-600 block">Fecha de Emisión</span>
                    <span className="font-mono font-bold text-slate-900">
                      {new Date(data.issued_at).toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Hash size={14} className="text-amber-800 shrink-0" />
                  <div>
                    <span className="text-[10px] font-black uppercase text-slate-600 block">Sello Criptográfico HMAC</span>
                    <span className="font-mono font-bold text-slate-900">{data.signature_code}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap text-[11px] text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                  <CheckCircle2 size={13} /> Emitido por OnixLingo Academic Board
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-slate-700">
                  <Award size={13} className="text-amber-700" /> {data.signature_status}
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
