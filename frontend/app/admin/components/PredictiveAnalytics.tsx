"use client";

import { getAuthToken } from "@/lib/apiClient";

import { useState, useEffect } from 'react';
import { 
  TrendingDown, TrendingUp, AlertTriangle, Users, BookOpen, 
  Star as Sparkles, Zap, ArrowRight, Loader2, Clock, Bot
} from 'lucide-react';

const API_URL = process.env.NODE_ENV === 'production' ? 'https://api.onixlingo.onixu.company' : 'http://127.0.0.1:8022';

export default function PredictiveAnalytics() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    current_mrr: 0,
    projected_mrr: 0,
    expected_growth_percentage: 0
  });

  const [churnRiskUsers, setChurnRiskUsers] = useState<any[]>([]);
  const [upgradeCandidates, setUpgradeCandidates] = useState<any[]>([]);
  const [cfoReport, setCfoReport] = useState<string>('');

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/v1/admin/predictive-analytics`, {
        headers: {
          'Authorization': `Bearer ${(getAuthToken() || '')}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setStats({
          current_mrr: data.current_mrr || 0,
          projected_mrr: data.projected_mrr || 0,
          expected_growth_percentage: data.expected_growth_percentage || 0
        });
        setChurnRiskUsers(data.churn_risk_users || []);
        setUpgradeCandidates(data.upgrade_candidates || []);
        setCfoReport(data.cfo_report || '');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const handleRunModel = () => {
    setIsProcessing(true);
    setTimeout(() => {
      fetchAnalytics().then(() => setIsProcessing(false));
    }, 1500);
  };

  const calculateDropProb = (riskLevel: string) => {
    if (riskLevel === 'High') return 85;
    if (riskLevel === 'Medium') return 55;
    return 20;
  };

  return (
    <div className="w-full max-w-[1800px] mx-auto space-y-2.5 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* HEADER SCI-FI */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2.5 gap-2.5 bg-white px-3 py-2 border border-amber-300/80 text-black shadow-xs rounded-none">
        
        {/* Background Effects */}

        <div className="relative z-10 flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <Sparkles size={16} className="text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">Analítica Predictiva <span className="text-amber-700">Sistema</span></h2>
          </div>
        </div>

        <div className="relative z-10">
          <button 
            onClick={handleRunModel}
            disabled={isProcessing || loading}
            className="group flex items-center gap-2 px-6 py-2 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black rounded-none text-xs font-black font-mono uppercase tracking-widest transition-all   hover:translate-y-0.5 hover:translate-x-0.5 active:scale-95 disabled:opacity-50"
          >
            {isProcessing ? <Loader2 size={16} className="text-amber-700 animate-spin" /> : <Zap size={16} className="text-amber-700 group-hover:text-slate-700" />}
            Recalcular Proyección
          </button>
        </div>
      </div>

      {/* CFO REPORT */}
      <div className="bg-white border border-slate-200 p-2.5 md:p-2.5  relative overflow-hidden group">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-10 h-10 rounded-none bg-amber-50 border border-amber-300 text-amber-700 flex items-center justify-center">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">CFO Executive Summary</h3>
            <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Reporte Automatizado</p>
          </div>
        </div>
        
        <div className="relative z-10 pl-2 md:pl-12 border-l-2 border-indigo-100 ml-2 md:ml-3">
          {loading || isProcessing ? (
            <div className="flex flex-col gap-2 animate-pulse">
              <div className="h-3 bg-slate-200 rounded w-full max-w-2xl"></div>
              <div className="h-3 bg-slate-200 rounded w-3/4"></div>
              <div className="h-3 bg-slate-200 rounded w-5/6"></div>
              <div className="h-3 bg-slate-200 rounded w-1/2 mt-4"></div>
            </div>
          ) : (
            <div className="text-sm text-slate-700 leading-loose font-medium whitespace-pre-wrap">
              {cfoReport ? cfoReport : 'No se pudo generar el reporte del CFO.'}
            </div>
          )}
        </div>
        <div className="absolute bottom-0 right-0 w-64 h-32 bg-indigo-50/50 rounded-full blur-3xl translate-y-1/2 translate-x-1/3 group-hover:bg-indigo-100/50 transition-all duration-700"></div>
      </div>

      {/* 3 PREDICTIVE WIDGETS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        
        {/* Widget 1: Churn Prediction */}
        <div className="bg-white border border-slate-200 p-2.5  relative overflow-hidden group hover:border-slate-200 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-2">
              <AlertTriangle size={14} className="text-rose-500" /> Riesgo de Fuga a 30 Días
            </h3>
            <span className="text-[9px] font-mono font-bold bg-slate-100 text-black px-2 py-0.5">CHURN_PRED</span>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-end gap-2">
              <p className="text-5xl font-black text-slate-900 font-mono tracking-tighter">
                {loading ? '--' : churnRiskUsers.length}
              </p>
            </div>
            <p className="text-xs font-bold text-black mt-3 flex items-center gap-2">
              <Users size={14} /> Usuarios detectados en zona de riesgo.
            </p>
          </div>
          <div className="mt-5 h-1.5 w-full bg-slate-100 overflow-hidden">
            <div className="h-full bg-rose-500 transition-all duration-1000 " style={{ width: loading ? '0%' : `${Math.min(100, churnRiskUsers.length * 10)}%` }}></div>
          </div>
        </div>

        {/* Widget 2: LTV Forecast */}
        <div className="bg-white border border-slate-200 p-2.5  relative overflow-hidden group hover:border-slate-200 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-2">
              <TrendingUp size={14} className="text-amber-700" /> MRR Proyectado (Próximo Mes)
            </h3>
            <span className="text-[9px] font-mono font-bold bg-slate-100 text-black px-2 py-0.5">LTV_EST</span>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-end gap-2">
              <p className="text-5xl font-black text-slate-900 font-mono tracking-tighter">
                <span className="text-lg text-black">$</span>{loading ? '--' : Math.floor(stats.projected_mrr)}
              </p>
              <div className={`flex items-center gap-1 mb-1.5 px-2 py-0.5 border ${stats.expected_growth_percentage >= 0 ? 'text-teal-800 bg-teal-50 border-teal-200' : 'text-rose-500 bg-rose-50 border-rose-100'}`}>
                {stats.expected_growth_percentage >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                <span className="text-[10px] font-black">{stats.expected_growth_percentage > 0 ? '+' : ''}{loading ? '--' : stats.expected_growth_percentage}% crec.</span>
              </div>
            </div>
            <p className="text-xs font-bold text-black mt-3 flex items-center gap-2">
              <Zap size={14} className="text-[#D4AF37]" /> Basado en conversiones orgánicas y rachas.
            </p>
          </div>
          
          <div className="mt-5 flex items-end gap-1 h-12 w-full opacity-60">
            {[30, 45, 40, 60, 55, 70, 85, 75, 90, 100].map((h, i) => (
              <div key={i} className={`flex-1 ${i > 6 ? 'bg-indigo-400' : 'bg-slate-200'} transition-all hover:bg-indigo-500`} style={{ height: loading ? '10%' : `${h}%` }}></div>
            ))}
          </div>
        </div>

        {/* Widget 3: Conversion Candidates */}
        <div className="bg-white border border-slate-200 p-2.5  relative overflow-hidden group hover:border-slate-200 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-2">
              <Sparkles size={14} className="text-amber-700" /> Candidatos a Upgrade (PRO)
            </h3>
            <span className="text-[9px] font-mono font-bold bg-slate-100 text-black px-2 py-0.5">CONV_PROB</span>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-end gap-2">
              <p className="text-5xl font-black text-slate-900 font-mono tracking-tighter">
                {loading ? '--' : upgradeCandidates.length}
              </p>
            </div>
            <p className="text-xs font-bold text-black mt-3 flex items-center gap-2">
              <Sparkles size={14} className="text-amber-600" /> Usuarios Free altamente enganchados.
            </p>
          </div>
          <div className="mt-5 h-1.5 w-full bg-slate-100 flex overflow-hidden">
            {(() => {
              const totalSignals = upgradeCandidates.length + churnRiskUsers.length;
              const upgradePct = totalSignals > 0 ? Math.round((upgradeCandidates.length / totalSignals) * 100) : 0;
              const restPct = totalSignals > 0 ? 100 - upgradePct : 0;
              return (
                <>
                  <div className="h-full bg-amber-500 transition-all duration-1000" style={{ width: loading ? '0%' : `${upgradePct}%` }}></div>
                  <div className="h-full bg-slate-300 transition-all duration-1000" style={{ width: loading ? '0%' : `${restPct}%` }}></div>
                </>
              );
            })()}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-2">
        
        {/* INTERVENTION LIST */}
        <div className="xl:col-span-2 bg-white border border-slate-200 ">
          <div className="p-2.5 border-b border-slate-100 flex justify-between items-end">
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                <AlertTriangle size={16} className="text-rose-500" /> Intervención Requerida (Churn Risk)
              </h3>
              <p className="text-[10px] text-black font-bold mt-1 uppercase tracking-wider">Usuarios PRO en riesgo inminente de cancelación</p>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-black text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                <tr>
                  <th className="px-2.5 py-1.5">Usuario / Tier</th>
                  <th className="px-2.5 py-1.5">Probabilidad Abandono</th>
                  <th className="px-2.5 py-1.5">Última Actividad</th>
                  <th className="px-2.5 py-1.5 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <Loader2 className="w-6 h-6 animate-spin text-amber-700 mx-auto" />
                    </td>
                  </tr>
                ) : churnRiskUsers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <p className="text-xs font-black text-black uppercase tracking-widest">Sin usuarios en riesgo inminente</p>
                      <p className="text-[10px] font-bold text-black mt-1">Tu base de usuarios está sana.</p>
                    </td>
                  </tr>
                ) : (
                  churnRiskUsers.map((user, idx) => (
                    <tr key={idx} className="hover:bg-rose-50/30 transition-colors">
                      <td className="px-2.5 py-1.5">
                        <p className="font-bold text-slate-900 text-xs">{user.email}</p>
                        <span className="text-[9px] font-black font-mono px-1.5 py-0.5 mt-1 inline-block bg-amber-50 text-amber-900 border border-amber-300 uppercase">
                          {user.tier || 'PRO'}
                        </span>
                      </td>
                      <td className="px-2.5 py-1.5">
                        <div className="flex flex-col items-center gap-1.5">
                          <span className={`text-xs font-black font-mono ${calculateDropProb(user.risk_level) > 80 ? 'text-rose-600' : 'text-amber-600'}`}>
                            {calculateDropProb(user.risk_level)}%
                          </span>
                          <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full ${calculateDropProb(user.risk_level) > 80 ? 'bg-rose-500' : 'bg-amber-400'}`} style={{ width: `${calculateDropProb(user.risk_level)}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-2.5 py-1.5">
                        <p className="text-[10px] font-bold text-black leading-tight">Inactividad prolongada</p>
                        <p className="text-[9px] text-black mt-1 uppercase tracking-wider flex items-center gap-1">
                          <Clock size={10} /> {new Date(user.last_activity).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="px-2.5 py-1.5 text-right">
                        <button className="text-[10px] font-black uppercase bg-amber-50 text-amber-900 hover:bg-amber-400 hover:text-black px-3 py-1.5 transition-colors border border-amber-300 inline-flex items-center gap-1">
                          ENGAGE <ArrowRight size={10} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* UPGRADE CANDIDATES */}
        <div className="bg-white border border-slate-200  flex flex-col">
          <div className="p-2.5 border-b border-slate-100">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <Sparkles size={16} className="text-amber-700" /> Candidatos a Upgrade
            </h3>
            <p className="text-[10px] text-black font-bold mt-1 uppercase tracking-wider">Alta probabilidad de conversión</p>
          </div>
          
          <div className="flex-1 overflow-y-auto max-h-[400px]">
            {loading ? (
              <div className="flex items-center justify-center h-full min-h-[200px]">
                <Loader2 className="w-6 h-6 animate-spin text-amber-700" />
              </div>
            ) : upgradeCandidates.length === 0 ? (
              <div className="p-2.5 text-center mt-10">
                <Sparkles size={24} className="text-black mx-auto mb-2" />
                <p className="text-xs font-black uppercase tracking-widest text-black">Sin Candidatos Actuales</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {upgradeCandidates.map((user, idx) => (
                  <div key={idx} className="p-2.5 hover:bg-slate-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-slate-900">{user.email}</p>
                        <p className="text-[10px] text-black font-medium mt-1">Racha: {user.streak_days} días | Puntos: {user.eloquence_points}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-black font-mono text-teal-800">{user.conversion_probability}%</span>
                        <p className="text-[8px] uppercase tracking-widest text-black mt-0.5">Probabilidad</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
