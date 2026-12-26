"use client";

import React, { useState, useEffect } from 'react';
import apiClient, { API_ORIGIN } from '@/lib/apiClient';
import {
  CreditCard, ShieldCheck, Copy, Check, Server, Link,
  Lock, Zap, Users, DollarSign, Crown, RefreshCw, Loader2
} from 'lucide-react';

interface SubscriberItem {
  id: number;
  username: string;
  email: string;
  tier: string;
  valid_until: string | null;
  paddle_customer_id: string | null;
}

interface SubscriptionsStats {
  pro_users: number;
  executive_users: number;
  estimated_mrr: number;
  recent_subscribers: SubscriberItem[];
}

export default function Subscriptions() {
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<SubscriptionsStats>({
    pro_users: 0,
    executive_users: 0,
    estimated_mrr: 0,
    recent_subscribers: [],
  });

  const webhookUrl = `${API_ORIGIN}/api/v1/billing/paddle-webhook`;

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await apiClient.get('/admin/subscriptions-stats');
      if (res.data) {
        setStats(res.data);
      }
    } catch {
      setError('No se pudieron cargar las métricas reales de Paddle desde el backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-[1800px] mx-auto space-y-2.5 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* HEADER UNIFICADO */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white px-3 py-2 border border-amber-300/80 text-black shadow-xs rounded-none">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <CreditCard size={16} />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">
              Paddle Pagos y Suscripciones
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-[10px] font-black font-mono px-2.5 py-1 bg-teal-50 text-teal-900 border border-teal-300 uppercase tracking-widest">
            <ShieldCheck size={11} /> Webhook Activo
          </span>
          <button
            type="button"
            onClick={fetchSubscriptions}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black rounded-none text-xs font-black uppercase tracking-wider transition-colors disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Actualizar
          </button>
        </div>
      </div>

      {error && (
        <div className="px-3 py-2 bg-rose-50 border border-rose-300 text-rose-900 text-xs font-bold rounded-none">
          {error}
        </div>
      )}

      {/* KPIS REALES DE SUSCRIPCIONES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <div className="bg-white border border-slate-200 p-2.5 flex items-center justify-between rounded-none">
          <div>
            <p className="text-[10px] font-black text-black uppercase tracking-widest">Suscriptores PRO</p>
            <h3 className="text-lg font-black text-black font-mono mt-0.5">
              {loading ? '...' : stats.pro_users}
            </h3>
          </div>
          <div className="p-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-none">
            <Users size={18} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-2.5 flex items-center justify-between rounded-none">
          <div>
            <p className="text-[10px] font-black text-black uppercase tracking-widest">Suscriptores Executive</p>
            <h3 className="text-lg font-black text-black font-mono mt-0.5">
              {loading ? '...' : stats.executive_users}
            </h3>
          </div>
          <div className="p-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-none">
            <Crown size={18} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-2.5 flex items-center justify-between rounded-none">
          <div>
            <p className="text-[10px] font-black text-black uppercase tracking-widest">MRR Estimado (Mensual)</p>
            <h3 className="text-lg font-black text-black font-mono mt-0.5">
              {loading ? '...' : `$${stats.estimated_mrr.toFixed(2)} USD`}
            </h3>
          </div>
          <div className="p-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-none">
            <DollarSign size={18} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-2">
        {/* TABLA REAL DE SUSCRIPTORES ACTIVOS */}
        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-none">
          <div className="p-2.5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-2">
                <Users size={14} className="text-amber-700" /> Suscriptores Premium Activos
              </h3>
              <p className="text-[10px] text-black font-bold mt-0.5 uppercase tracking-wider">
                Cuentas sincronizadas en base de datos
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="w-7 h-7 text-amber-700 animate-spin" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-black text-[10px] font-black uppercase tracking-widest border-y border-slate-100">
                  <tr>
                    <th className="px-3 py-2">Usuario</th>
                    <th className="px-3 py-2">Nivel</th>
                    <th className="px-3 py-2">Paddle ID</th>
                    <th className="px-3 py-2 text-right">Vigencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {stats.recent_subscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50">
                      <td className="px-3 py-2">
                        <p className="font-bold text-black">{sub.username}</p>
                        <p className="text-[10px] font-mono text-black">{sub.email}</p>
                      </td>
                      <td className="px-3 py-2">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-amber-50 text-black border border-amber-300 rounded-none">
                          {sub.tier}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-mono text-[11px] text-black">
                        {sub.paddle_customer_id || 'Asignado en sistema'}
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-[11px] text-black">
                        {sub.valid_until ? new Date(sub.valid_until).toLocaleDateString() : 'Sin vencimiento'}
                      </td>
                    </tr>
                  ))}
                  {stats.recent_subscribers.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-xs font-bold uppercase tracking-widest text-black">
                        No hay suscriptores premium registrados todavía
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* CONFIGURACIÓN WEBHOOK Y TIERS */}
        <div className="xl:col-span-1 space-y-2">
          <div className="bg-white border border-slate-200 rounded-none">
            <div className="p-2.5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-2">
                <Link size={14} className="text-amber-700" /> Webhook de Paddle
              </h3>
              <Lock size={14} className="text-black" />
            </div>

            <div className="p-3 space-y-2.5">
              <div className="bg-slate-50 border border-slate-200 p-2 rounded-none flex flex-col gap-2">
                <code className="text-[11px] font-mono text-black font-bold break-all">
                  {webhookUrl}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 text-[10px] font-black uppercase tracking-widest rounded-none"
                >
                  {copied ? <><Check size={13} /> Copiado</> : <><Copy size={13} /> Copiar URL Webhook</>}
                </button>
              </div>

              <div className="flex items-start gap-2 p-2.5 bg-amber-50 border border-amber-200 text-black rounded-none">
                <Zap size={15} className="shrink-0 mt-0.5 text-amber-700" />
                <div className="text-[11px]">
                  <strong className="font-black uppercase tracking-wider block">Clave Secreta (.env)</strong>
                  Configura <code>PADDLE_WEBHOOK_SECRET</code> en el backend para validar firmas de Paddle.
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-3 space-y-2 rounded-none">
            <h3 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-2">
              <Server size={14} className="text-amber-700" /> Tarifas Base (MRR)
            </h3>
            <div className="flex justify-between text-xs border-b border-slate-100 pb-1.5">
              <span className="font-bold text-black">Plan PRO (<code>pro</code>)</span>
              <span className="font-mono font-black text-black">$9.99 USD/mes</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="font-bold text-black">Executive (<code>executive</code>)</span>
              <span className="font-mono font-black text-black">$29.99 USD/mes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
