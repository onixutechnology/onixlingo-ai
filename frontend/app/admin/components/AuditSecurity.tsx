"use client";

import { getAuthToken } from "@/lib/apiClient";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Server, AlertTriangle, Eye, Loader2, Activity } from 'lucide-react';

const URL = process.env.NODE_ENV === 'production' ? 'https://api.onixlingo.onixu.company' : 'http://127.0.0.1:8022';

interface AuditLog {
  id: number;
  admin_id: number | null;
  action: string;
  details: string;
  ip_address: string;
  created_at: string;
}

export default function AuditSecurity() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await fetch(`${URL}/api/v1/admin/audit-logs`, {
        headers: { 'Authorization': `Bearer ${(getAuthToken() || '')}` }
      });
      if (res.ok) {
        setLogs(await res.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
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
            <ShieldCheck size={28} className="text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">Seguridad y Auditoría</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        <div className="bg-teal-50 border border-teal-200 p-3 flex items-center gap-2.5">
          <div className="bg-white border border-teal-200 p-2 rounded-none text-teal-700"><Server size={20} /></div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-black text-teal-900">Estado del Sistema</h4>
            <p className="text-lg font-black text-teal-950 mt-1">Estable</p>
          </div>
        </div>
        <div className="bg-indigo-50 border border-slate-200 p-5 flex items-center gap-2.5">
          <div className="bg-amber-50 border border-amber-200 p-2 rounded-none text-amber-700"><Activity size={20} /></div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-black text-indigo-800">Eventos de Auditoría (24h)</h4>
            <p className="text-lg font-black text-indigo-900 mt-1">{logs.length}</p>
          </div>
        </div>
        <div className="bg-amber-50 border border-slate-200 p-5 flex items-center gap-2.5">
          <div className="bg-amber-100 p-3 rounded-full text-amber-600"><AlertTriangle size={20} /></div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-black text-amber-800">Alertas Críticas</h4>
            <p className="text-lg font-black text-amber-900 mt-1">0</p>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-slate-200  overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] uppercase tracking-widest text-black">
                <th className="p-2.5 font-black">Fecha y Hora</th>
                <th className="p-2.5 font-black">Acción</th>
                <th className="p-2.5 font-black">Admin ID</th>
                <th className="p-2.5 font-black">IP Origen</th>
                <th className="p-2.5 font-black w-1/3">Detalles</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-2.5 text-center text-black font-medium">No hay registros de auditoría aún.</td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                    <td className="p-2.5 text-xs font-mono text-black whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                    <td className="p-2.5">
                      <span className="inline-flex items-center px-2 py-1 rounded bg-slate-100 text-[10px] font-black uppercase text-slate-700 tracking-wide border border-slate-200">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-2.5 font-mono text-amber-700 font-bold">{log.admin_id || 'SISTEMA'}</td>
                    <td className="p-2.5 font-mono text-black text-xs">{log.ip_address}</td>
                    <td className="p-2.5 text-black text-xs">{log.details}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
