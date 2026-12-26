"use client";

import { getAuthToken } from "@/lib/apiClient";

import React, { useState, useEffect } from 'react';
import { LifeBuoy, Loader2, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';

const URL = process.env.NODE_ENV === 'production' ? 'https://api.onixlingo.onixu.company' : 'http://127.0.0.1:8022';

export default function SupportTickets() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await fetch(`${URL}/api/v1/admin/support-tickets`, {
        headers: { 'Authorization': `Bearer ${(getAuthToken() || '')}` }
      });
      if (res.ok) {
        setTickets(await res.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`${URL}/api/v1/admin/support-tickets/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(getAuthToken() || '')}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchTickets();
      }
    } catch (err) {
      console.error(err);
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
            <LifeBuoy size={28} className="text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">Tickets de Soporte</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {tickets.length === 0 ? (
          <div className="p-12 text-center bg-white border border-slate-200 ">
            <MessageSquare size={48} className="mx-auto text-black mb-2.5" />
            <p className="text-black font-medium">No hay tickets de soporte pendientes.</p>
          </div>
        ) : (
          tickets.map((t) => (
            <div key={t.id} className="bg-white border border-slate-200  flex flex-col md:flex-row">
              <div className={`w-2 md:w-3 shrink-0 ${t.priority === 'high' ? 'bg-red-500' : 'bg-indigo-500'}`}></div>
              <div className="p-2.5 flex-1 flex flex-col lg:flex-row gap-2">
                
                {/* INFO CONTENT */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 text-[10px] font-black uppercase tracking-wider rounded border ${
                      t.status === 'open' ? 'bg-amber-100 text-amber-800 border-slate-200' :
                      t.status === 'resolved' ? 'bg-teal-50 text-teal-800 border-teal-200' :
                      'bg-slate-100 text-black border-slate-200'
                    }`}>
                      {t.status === 'open' ? 'Abierto' : t.status === 'resolved' ? 'Resuelto' : 'Cerrado'}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-black tracking-widest">
                      TICKET #{t.id} • {new Date(t.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-black text-slate-800">{t.subject}</h3>
                  <p className="text-sm text-black bg-slate-50 p-2.5 rounded-none border border-slate-100 whitespace-pre-wrap font-medium">
                    {t.message}
                  </p>
                  
                  <div className="text-xs font-mono text-black mt-2">
                    Usuario: <span className="font-bold text-amber-700">{t.user_email}</span>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="w-full lg:w-48 shrink-0 flex flex-col gap-2 justify-center border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6">
                  {t.status !== 'resolved' && (
                    <button 
                      onClick={() => updateStatus(t.id, 'resolved')}
                      className="w-full flex items-center justify-center gap-2 py-1.5 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 text-xs font-black uppercase tracking-wider transition-colors "
                    >
                      <CheckCircle2 size={16} /> Resolver
                    </button>
                  )}
                  {t.status !== 'closed' && (
                    <button 
                      onClick={() => updateStatus(t.id, 'closed')}
                      className="w-full flex items-center justify-center gap-2 py-1.5 bg-slate-100 text-black text-xs font-black uppercase tracking-wider hover:bg-slate-200 transition-colors"
                    >
                      Cerrar Ticket
                    </button>
                  )}
                  {t.status !== 'open' && (
                    <button 
                      onClick={() => updateStatus(t.id, 'open')}
                      className="w-full flex items-center justify-center gap-2 py-1.5 bg-amber-100 text-amber-700 text-xs font-black uppercase tracking-wider hover:bg-amber-200 transition-colors"
                    >
                      Reabrir
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
