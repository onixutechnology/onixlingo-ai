"use client";

import { getAuthToken } from "@/lib/apiClient";

import React, { useState, useEffect } from 'react';
import { Bot, Save, Loader2, Star as Sparkles, Cpu, Type } from 'lucide-react';
import { API_URL } from '../lib/api'; // fallback if needed, but we redefine to 8022

const URL = process.env.NODE_ENV === 'production' ? 'https://api.onixlingo.onixu.company' : 'http://127.0.0.1:8022';

interface AIConfig {
  id: number;
  engine_name: string;
  system_prompt: string;
  temperature: string;
  model_version: string;
  updated_at: string;
}

export default function AiEngines() {
  const [configs, setConfigs] = useState<AIConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [savedId, setSavedId] = useState<number | null>(null);

  useEffect(() => {
    fetchConfigs();
  }, []);

  const fetchConfigs = async () => {
    try {
      const res = await fetch(`${URL}/api/v1/admin/ai-configs`, {
        headers: { 'Authorization': `Bearer ${(getAuthToken() || '')}` }
      });
      if (res.ok) {
        const data = await res.json();
        setConfigs(Array.isArray(data) ? data : (data?.configs || []));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (index: number, field: keyof AIConfig, value: string) => {
    const newConfigs = [...configs];
    newConfigs[index] = { ...newConfigs[index], [field]: value };
    setConfigs(newConfigs);
  };

  const handleSave = async (index: number) => {
    const config = configs[index];
    setSavingId(config.id);
    try {
      const res = await fetch(`${URL}/api/v1/admin/ai-configs/${config.engine_name}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(getAuthToken() || '')}`
        },
        body: JSON.stringify({
          system_prompt: config.system_prompt,
          temperature: config.temperature,
          model_version: config.model_version
        })
      });
      if (res.ok) {
        setSavedId(config.id);
        setTimeout(() => setSavedId((prev) => (prev === config.id ? null : prev)), 2500);
      } else {
        alert("Error al guardar la configuración.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingId(null);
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
      
      {/* HEADER SCI-FI STYLING */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2.5 gap-2.5 bg-white px-3 py-2 border border-amber-300/80 text-black shadow-xs rounded-none">
        
        <div className="relative z-10 flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <Bot size={28} className="text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">Motores de Sistema</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-2">
        {configs.map((config, idx) => (
          <div key={config.id} className="bg-white border border-slate-200   transition-shadow flex flex-col relative overflow-hidden group">
            <div className="h-1.5 w-full bg-amber-400"></div>
            <div className="p-2.5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-black uppercase text-slate-800 tracking-wide flex items-center gap-2">
                    <Sparkles size={16} className="text-amber-700" />
                    {(config.engine_name || `motor_${idx + 1}`).replace('_', ' ')}
                  </h3>
                  <p className="text-xs font-mono text-black mt-1">
                    ID: {config.id ?? idx + 1} | Última act: {config.updated_at ? new Date(config.updated_at).toLocaleDateString() : 'Reciente'}
                  </p>
                </div>
              </div>

              <div className="space-y-5 flex-1">
                <div>
                  <label className="text-[10px] font-black uppercase text-black tracking-widest flex items-center gap-1.5 mb-2">
                    <Cpu size={12} /> Modelo / Versión
                  </label>
                  <select 
                    value={config.model_version} 
                    onChange={(e) => handleChange(idx, 'model_version', e.target.value)}
                    className="w-full p-2 border border-slate-200 text-sm font-medium focus:border-amber-400 outline-none bg-slate-50 focus:bg-white"
                  >
                    <option value="gemini-2.5-flash">gemini-2.5-flash (Recomendado)</option>
                    <option value="gemini-2.5-pro">gemini-2.5-pro (Alta Precisión)</option>
                    <option value="gemini-2.0-flash">gemini-2.0-flash</option>
                    <option value="gemini-1.5-pro">gemini-1.5-pro</option>
                    <option value="gemini-1.5-flash">gemini-1.5-flash</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-black tracking-widest flex items-center gap-1.5 mb-2">
                    <Type size={12} /> Temperatura (0.0 - 1.0)
                  </label>
                  <input 
                    type="number" step="0.1" min="0" max="1"
                    value={config.temperature} 
                    onChange={(e) => handleChange(idx, 'temperature', e.target.value)}
                    className="w-full p-2 border border-slate-200 text-sm font-medium focus:border-slate-200 outline-none bg-slate-50 focus:bg-white"
                  />
                </div>

                <div className="flex-1 flex flex-col">
                  <label className="text-[10px] font-black uppercase text-black tracking-widest flex items-center gap-1.5 mb-2">
                    <Bot size={12} /> System Prompt (Instrucciones del sistema)
                  </label>
                  <textarea 
                    value={config.system_prompt} 
                    onChange={(e) => handleChange(idx, 'system_prompt', e.target.value)}
                    className="w-full p-3 border border-slate-200 text-sm focus:border-slate-200 outline-none bg-slate-50 focus:bg-white resize-none flex-1 min-h-[105px] font-mono leading-relaxed"
                  />
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <button 
                  onClick={() => handleSave(idx)}
                  disabled={savingId === config.id}
                  className="w-full flex justify-center items-center gap-2 py-1.5 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-widest transition-colors disabled:opacity-50"
                >
                  {savingId === config.id ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                  {savedId === config.id ? 'Guardado en Base de Datos' : 'Guardar Cambios'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
