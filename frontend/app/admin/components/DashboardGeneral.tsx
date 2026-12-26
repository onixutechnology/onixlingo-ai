'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Loader2, Users, Crown, Zap, TrendingUp, Activity,
  DollarSign, CreditCard, BarChart2, Headphones, Database,
  Globe, Ticket, Gift, LineChart, BookOpen, Target,
  ShieldAlert, AlertTriangle, RefreshCw, ArrowUpRight
} from 'lucide-react';
import Cookies from 'js-cookie';

const API_URL = process.env.NODE_ENV === 'production' ? 'https://api.onixlingo.onixu.company' : 'http://127.0.0.1:8022';

export default function DashboardGeneral() {
  const router = useRouter();
  const [data, setData] = useState<any>(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = sessionStorage.getItem('onix_admin_dashboard_cache');
        if (cached) return JSON.parse(cached);
      } catch {}
    }
    return null;
  });
  const [loading, setLoading] = useState(() => !data);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const fetchAllRealData = useCallback(async (isRetry = false, forceRefresh = false) => {
    try {
      if (!isRetry && !data) setLoading(true);
      setError(null);

      const token = localStorage.getItem('admin_token') || Cookies.get('access_token');
      if (!token) {
        setError('No se encontró token de sesión. Inicia sesión nuevamente.');
        setLoading(false);
        return;
      }

      const headers = { Authorization: `Bearer ${token}` };
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const res = await fetch(`${API_URL}/api/v1/admin/dashboard-all${forceRefresh ? '?refresh=true' : ''}`, {
        headers,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        setError(res.status === 401 ? 'Sesión expirada. Inicia sesión nuevamente.' : `Error del servidor (${res.status}).`);
        setLoading(false);
        return;
      }

      const allData = await res.json();
      const normalized = {
        total_users: allData.total_users || 0,
        premium_users: allData.premium_users || 0,
        new_users_week: allData.new_users_week || 0,
        active_users_week: allData.active_users_week || 0,
        total_xp: allData.total_xp || 0,
        pro_users: allData.pro_users || 0,
        executive_users: allData.executive_users || 0,
        estimated_mrr: allData.estimated_mrr || 0,
        projected_mrr: allData.projected_mrr || 0,
        expected_growth_percentage: allData.expected_growth_percentage || 0,
        churn_risk_users: allData.churn_risk_users || 0,
        upgrade_candidates: allData.upgrade_candidates || 0,
        total_revenue: allData.total_revenue || 0,
        transactions_count: allData.transactions_count || 0,
        en_learners: allData.en_learners || 0,
        fr_learners: allData.fr_learners || 0,
        zh_learners: allData.zh_learners || 0,
        top_students: allData.top_students || 0,
        total_language_lessons: allData.total_language_lessons || 0,
        chess_lessons: allData.chess_lessons || 0,
        open_tickets: allData.open_tickets || 0,
        total_referrals: allData.total_referrals || 0,
        active_referrals: allData.active_referrals || 0,
        promo_codes: allData.promo_codes || 0,
        beta_codes: allData.beta_codes || 0,
        active_free_users: allData.active_free_users || 0,
      };
      setData(normalized);
      try {
        sessionStorage.setItem('onix_admin_dashboard_cache', JSON.stringify(normalized));
      } catch {}
      setError(null);
    } catch (e: any) {
      setError(
        e.name === 'AbortError'
          ? 'El servidor tardó demasiado en responder (puerto 8022).'
          : 'No se pudo conectar al backend en el puerto 8022.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllRealData();
  }, [fetchAllRealData]);

  useEffect(() => {
    if (error && retryCount < 3) {
      const timer = setTimeout(() => {
        setRetryCount((prev) => prev + 1);
        fetchAllRealData(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, retryCount, fetchAllRealData]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-24 gap-3">
        <Loader2 className="animate-spin text-amber-600" size={36} />
        <p className="text-xs font-bold uppercase tracking-widest text-black">Cargando métricas en vivo...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-white border border-slate-200 rounded-none flex flex-col justify-center items-center gap-3 p-8 text-center">
        <AlertTriangle className="text-amber-500" size={40} />
        <p className="text-black font-bold text-sm max-w-md">{error || 'No se pudieron cargar los datos.'}</p>
        {retryCount < 3 && <p className="text-xs text-black animate-pulse">Reintentando automáticamente ({retryCount}/3)...</p>}
        <button
          type="button"
          onClick={() => { setRetryCount(0); fetchAllRealData(); }}
          className="flex items-center gap-2 px-4 py-2 rounded-none bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-colors"
        >
          <RefreshCw size={14} /> Reintentar
        </button>
      </div>
    );
  }

  const s = data;
  const totalLearners = s.en_learners + s.fr_learners + s.zh_learners || 1;

  return (
    <div className="space-y-3 pb-8">
      {/* ENCABEZADO DE SECCIÓN */}
      <div className="bg-white border border-amber-300/80 rounded-none px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <Activity size={18} />
          </div>
          <h2 className="text-sm sm:text-base font-black text-black uppercase tracking-wider leading-none">
            Resumen Ejecutivo de la Plataforma
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-none bg-teal-50 border border-teal-300 text-teal-900 text-[10px] font-black uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-none bg-teal-600 animate-pulse" />
            En Línea
          </span>
          <button
            type="button"
            onClick={() => fetchAllRealData(false, true)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-none bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-[10px] font-black uppercase tracking-wider transition-colors"
          >
            <RefreshCw size={12} /> Actualizar
          </button>
        </div>
      </div>

      {/* 1. FINANZAS Y SUSCRIPCIONES */}
      <section className="space-y-1.5">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[11px] font-black uppercase tracking-widest text-black">1. Finanzas y Suscripciones</span>
          <button
            type="button"
            onClick={() => router.push('/admin/finances')}
            className="text-[10px] font-black uppercase tracking-wider text-amber-700 hover:underline flex items-center gap-1"
          >
            Ver Finanzas <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
          <MetricCard title="Ingresos Totales" value={`$${s.total_revenue.toFixed(2)}`} icon={<DollarSign size={15} />} tone="emerald" onClick={() => router.push('/admin/finances')} />
          <MetricCard title="MRR Actual" value={`$${s.estimated_mrr.toFixed(2)}`} icon={<CreditCard size={15} />} tone="emerald" onClick={() => router.push('/admin/finances')} />
          <MetricCard title="MRR Proyectado" value={`$${s.projected_mrr.toFixed(2)}`} icon={<TrendingUp size={15} />} tone="blue" onClick={() => router.push('/admin/predictive')} />
          <MetricCard title="Crecimiento Est." value={`${s.expected_growth_percentage}%`} icon={<LineChart size={15} />} tone="blue" onClick={() => router.push('/admin/predictive')} />
          <MetricCard title="Riesgo de Churn" value={s.churn_risk_users} icon={<ShieldAlert size={15} />} tone="rose" onClick={() => router.push('/admin/predictive')} />
          <MetricCard title="Candidatos VIP" value={s.upgrade_candidates} icon={<Target size={15} />} tone="amber" onClick={() => router.push('/admin/users')} />
        </div>
      </section>

      {/* 2. USUARIOS Y ACTIVIDAD */}
      <section className="space-y-1.5">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[11px] font-black uppercase tracking-widest text-black">2. Usuarios y Actividad</span>
          <button
            type="button"
            onClick={() => router.push('/admin/users')}
            className="text-[10px] font-black uppercase tracking-wider text-amber-700 hover:underline flex items-center gap-1"
          >
            Gestionar Usuarios <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
          <MetricCard title="Total Usuarios" value={s.total_users.toLocaleString()} icon={<Users size={15} />} tone="blue" onClick={() => router.push('/admin/users')} />
          <MetricCard title="Nuevos (7 Días)" value={`+${s.new_users_week}`} icon={<TrendingUp size={15} />} tone="emerald" onClick={() => router.push('/admin/users')} />
          <MetricCard title="Activos (7 Días)" value={s.active_users_week.toLocaleString()} icon={<Activity size={15} />} tone="blue" onClick={() => router.push('/admin/analytics')} />
          <MetricCard title="XP Global" value={s.total_xp.toLocaleString()} icon={<Zap size={15} />} tone="amber" onClick={() => router.push('/admin/analytics')} />
          <MetricCard title="Transacciones" value={s.transactions_count} icon={<CreditCard size={15} />} tone="slate" onClick={() => router.push('/admin/billing')} />
          <MetricCard title="Alumnos Top" value={s.top_students} icon={<Crown size={15} />} tone="amber" onClick={() => router.push('/admin/users')} />
        </div>
      </section>

      {/* 3. OPERACIÓN, CONTENIDO Y MARKETING */}
      <section className="space-y-1.5">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[11px] font-black uppercase tracking-widest text-black">3. Operación, Contenido y Marketing</span>
          <button
            type="button"
            onClick={() => router.push('/admin/content')}
            className="text-[10px] font-black uppercase tracking-wider text-amber-700 hover:underline flex items-center gap-1"
          >
            Ver Contenido <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2">
          <MetricCard title="Lecciones Idioma" value={s.total_language_lessons} icon={<BookOpen size={15} />} tone="blue" onClick={() => router.push('/admin/content')} />
          <MetricCard title="Módulos Ajedrez" value={s.chess_lessons} icon={<Database size={15} />} tone="slate" onClick={() => router.push('/admin/content')} />
          <MetricCard title="Tickets Abiertos" value={s.open_tickets} icon={<Headphones size={15} />} tone="rose" onClick={() => router.push('/admin/support')} />
          <MetricCard title="Ref. Totales" value={s.total_referrals} icon={<Users size={15} />} tone="emerald" onClick={() => router.push('/admin/affiliates')} />
          <MetricCard title="Ref. Pagados" value={s.active_referrals} icon={<Gift size={15} />} tone="amber" onClick={() => router.push('/admin/affiliates')} />
          <MetricCard title="Cupones Promo" value={s.promo_codes} icon={<Ticket size={15} />} tone="blue" onClick={() => router.push('/admin/marketing')} />
          <MetricCard title="Cupones Beta" value={s.beta_codes} icon={<Ticket size={15} />} tone="slate" onClick={() => router.push('/admin/marketing')} />
          <MetricCard title="Usuarios PRO+" value={s.premium_users} icon={<Crown size={15} />} tone="amber" onClick={() => router.push('/admin/users')} />
        </div>
      </section>

      {/* 4. DISTRIBUCIÓN POR IDIOMA Y PLANES */}
      <section className="space-y-1.5">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[11px] font-black uppercase tracking-widest text-black">4. Distribución de Idiomas y Membresías</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-black">Analítica</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <div className="bg-white rounded-none border border-slate-200 p-3 shadow-xs">
            <h4 className="text-[11px] font-black text-black mb-2.5 flex items-center gap-1.5 uppercase tracking-wider">
              <Globe size={14} className="text-blue-600" /> Estudiantes por Idioma
            </h4>
            <div className="space-y-2">
              {[
                { label: 'Inglés', pct: (s.en_learners / totalLearners) * 100, bar: 'bg-blue-600' },
                { label: 'Francés', pct: (s.fr_learners / totalLearners) * 100, bar: 'bg-slate-700' },
                { label: 'Chino', pct: (s.zh_learners / totalLearners) * 100, bar: 'bg-teal-700' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-[11px] font-bold text-black mb-0.5">
                    <span>{item.label}</span>
                    <span>{item.pct.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-none h-1.5 overflow-hidden">
                    <div className={`${item.bar} h-full rounded-none`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-none border border-slate-200 p-3 shadow-xs">
            <h4 className="text-[11px] font-black text-black mb-2.5 flex items-center gap-1.5 uppercase tracking-wider">
              <Crown size={14} className="text-amber-600" /> Estado de Suscripciones
            </h4>
            <div className="space-y-2">
              {[
                { label: 'Plan Free', pct: s.total_users > 0 ? (Math.max(0, s.total_users - s.pro_users - s.executive_users) / s.total_users) * 100 : 0, bar: 'bg-slate-400' },
                { label: 'Plan Pro', pct: s.total_users > 0 ? (s.pro_users / s.total_users) * 100 : 0, bar: 'bg-amber-500' },
                { label: 'Plan Executive', pct: s.total_users > 0 ? (s.executive_users / s.total_users) * 100 : 0, bar: 'bg-amber-700' },
                { label: 'Free Activos', pct: s.total_users > 0 ? (s.active_free_users / s.total_users) * 100 : 0, bar: 'bg-teal-700' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-[11px] font-bold text-black mb-0.5">
                    <span>{item.label}</span>
                    <span>{item.pct.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-none h-1.5 overflow-hidden">
                    <div className={`${item.bar} h-full rounded-none`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function MetricCard({
  title,
  value,
  icon,
  tone,
  onClick,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  tone: 'blue' | 'amber' | 'emerald' | 'rose' | 'slate';
  onClick?: () => void;
}) {
  const toneMap: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    amber: 'bg-amber-50 border-amber-300 text-amber-800',
    emerald: 'bg-teal-50 border-teal-300 text-teal-800',
    rose: 'bg-rose-50 border-rose-200 text-rose-700',
    slate: 'bg-slate-100 border-slate-200 text-black',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white border border-slate-200 hover:border-amber-400 rounded-none px-2.5 py-2 shadow-xs transition-all text-left flex items-center justify-between gap-2 group cursor-pointer"
    >
      <div className="flex items-center gap-2 min-w-0">
        <div className={`p-1.5 rounded-none border shrink-0 ${toneMap[tone] || toneMap.slate}`}>
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-base font-black text-black tracking-tight leading-none">{value}</p>
          <p className="text-[10px] font-bold text-black uppercase tracking-wider mt-1 truncate">{title}</p>
        </div>
      </div>
      <ArrowUpRight size={12} className="text-black group-hover:text-amber-700 transition-colors shrink-0" />
    </button>
  );
}
