"use client";

import { getAuthToken } from "@/lib/apiClient";

import React, { useState, useEffect } from 'react';
import { Tag, Loader2, Plus, Gift, KeySquare, CheckCircle2 } from 'lucide-react';

const URL = process.env.NODE_ENV === 'production' ? 'https://api.onixlingo.onixu.company' : 'http://127.0.0.1:8022';

export default function Marketing() {
  const [stats, setStats] = useState<any>({ promo_codes: [], beta_codes: [] });
  const [loading, setLoading] = useState(true);
  const [generatingPromo, setGeneratingPromo] = useState(false);
  const [generatingBeta, setGeneratingBeta] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch(`${URL}/api/v1/admin/marketing-stats`, {
        headers: { 'Authorization': `Bearer ${(getAuthToken() || '')}` }
      });
      if (res.ok) {
        setStats(await res.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generateCode = (length = 8) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const createPromoCode = async () => {
    const code = `PROMO-${generateCode(6)}`;
    try {
      setGeneratingPromo(true);
      const res = await fetch(`${URL}/api/v1/admin/promo-codes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(getAuthToken() || '')}`
        },
        body: JSON.stringify({ code })
      });
      if (res.ok) {
        alert(`Cupón creado: ${code}`);
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingPromo(false);
    }
  };

  const createBetaCode = async () => {
    const code = `BETA-${generateCode(8)}`;
    try {
      setGeneratingBeta(true);
      const res = await fetch(`${URL}/api/v1/admin/beta-codes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(getAuthToken() || '')}`
        },
        body: JSON.stringify({ code })
      });
      if (res.ok) {
        alert(`Código Beta creado: ${code}`);
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingBeta(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <Loader2 className="w-10 h-10 text-amber-700 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1800px] mx-auto space-y-2.5 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2.5 gap-2.5 bg-white px-3 py-2 border border-amber-300/80 text-black shadow-xs rounded-none">
        
        <div className="relative z-10 flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <Tag size={28} className="text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">Marketing y Promos</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        
        {/* PROMO CODES */}
        <div className="bg-white border border-slate-200  flex flex-col">
          <div className="p-2.5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div className="flex items-center gap-2">
              <div className="bg-amber-50 border border-amber-200 p-2 rounded-none text-amber-700"><Gift size={20} /></div>
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Cupones Promocionales</h3>
            </div>
            <button 
              onClick={createPromoCode}
              disabled={generatingPromo}
              className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 text-xs font-black uppercase tracking-wider transition-colors disabled:opacity-50"
            >
              {generatingPromo ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
              Generar Cupón
            </button>
          </div>
          <div className="p-0 overflow-y-auto max-h-[500px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-slate-200 text-[10px] uppercase tracking-widest text-black sticky top-0">
                  <th className="p-2.5 font-black">Código</th>
                  <th className="p-2.5 font-black text-center">Estado</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {stats.promo_codes.length === 0 && (
                  <tr><td colSpan={2} className="p-2.5 text-center text-black font-medium">No hay cupones.</td></tr>
                )}
                {stats.promo_codes.map((p: any) => (
                  <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-2.5 font-mono font-bold text-slate-800 text-xs">{p.code}</td>
                    <td className="p-2.5 text-center">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-black uppercase tracking-wide border ${
                        p.is_used ? 'bg-slate-100 text-black border-slate-200' : 'bg-teal-50 text-teal-800 border-teal-200'
                      }`}>
                        {p.is_used ? 'Usado' : 'Disponible'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* BETA CODES */}
        <div className="bg-white border border-slate-200  flex flex-col">
          <div className="p-2.5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div className="flex items-center gap-2">
              <div className="bg-amber-100 p-2 rounded text-amber-600"><KeySquare size={20} /></div>
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Códigos Beta (Executive)</h3>
            </div>
            <button 
              onClick={createBetaCode}
              disabled={generatingBeta}
              className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 text-xs font-black uppercase tracking-wider hover:bg-amber-600 transition-colors disabled:opacity-50"
            >
              {generatingBeta ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
              Generar Beta
            </button>
          </div>
          <div className="p-0 overflow-y-auto max-h-[500px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-slate-200 text-[10px] uppercase tracking-widest text-black sticky top-0">
                  <th className="p-2.5 font-black">Código</th>
                  <th className="p-2.5 font-black text-center">Estado</th>
                  <th className="p-2.5 font-black">Usado Por</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {stats.beta_codes.length === 0 && (
                  <tr><td colSpan={3} className="p-2.5 text-center text-black font-medium">No hay códigos beta.</td></tr>
                )}
                {stats.beta_codes.map((b: any) => (
                  <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-2.5 font-mono font-bold text-slate-800 text-xs">{b.code}</td>
                    <td className="p-2.5 text-center">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-black uppercase tracking-wide border ${
                        b.is_used ? 'bg-slate-100 text-black border-slate-200' : 'bg-amber-100 text-amber-800 border-slate-200'
                      }`}>
                        {b.is_used ? 'Usado' : 'Disponible'}
                      </span>
                    </td>
                    <td className="p-2.5 text-xs font-mono text-black truncate max-w-[120px]">
                      {b.used_by_email || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
