"use client";

import React, { useState, useEffect } from 'react';
import { 
  Save, Server, ShieldCheck, CreditCard, Bot, Globe, 
  Loader2, AlertCircle, Settings2
} from 'lucide-react';
import Cookies from 'js-cookie';

const API_URL = process.env.NODE_ENV === 'production' ? 'https://api.onixlingo.onixu.company' : 'http://127.0.0.1:8022';

interface SettingItem {
  key: string;
  value: string;
  description: string;
}

export default function GlobalSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [descriptions, setDescriptions] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('system');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('admin_token') || Cookies.get('access_token');
      const res = await fetch(`${API_URL}/api/v1/admin/settings`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSettings(data);
      }
    } catch (err) {
      console.error("Error fetching settings:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const token = localStorage.getItem('admin_token') || Cookies.get('access_token');
      const res = await fetch(`${API_URL}/api/v1/admin/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ settings: settings })
      });

      if (res.ok) {
        // Just visual feedback, no intrusive alerts
        const btn = document.getElementById('saveBtn');
        if(btn) {
           btn.innerHTML = '<span class="text-black">GUARDADO</span>';
           setTimeout(() => fetchSettings(), 1500);
        }
      } else {
        alert("Error al guardar configuraciones.");
      }
    } catch (err) {
      console.error("Error saving settings:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (key: string, val: string) => {
    setSettings(prev => ({ ...prev, [key]: val }));
  };

  const ToggleSwitch = ({ settingKey, label, desc }: { settingKey: string, label: string, desc?: string }) => {
    const isChecked = settings[settingKey] === 'true';
    return (
      <div className="flex items-center justify-between p-5 bg-white border border-slate-200  hover:border-slate-200 transition-colors">
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-slate-800">{label}</h4>
          <p className="text-[10px] text-black font-medium mt-1">{desc || descriptions[settingKey]}</p>
        </div>
        <button 
          onClick={() => handleChange(settingKey, isChecked ? 'false' : 'true')}
          className={`w-12 h-6 rounded-full relative transition-colors duration-300 ease-in-out ${isChecked ? 'bg-amber-500' : 'bg-slate-300'}`}
        >
          <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 ease-in-out ${isChecked ? 'translate-x-6' : 'translate-x-0'}`}></div>
        </button>
      </div>
    );
  };

  const InputField = ({ settingKey, label, type = "text", desc }: { settingKey: string, label: string, type?: string, desc?: string }) => {
    return (
      <div className="flex flex-col p-5 bg-white border border-slate-200  hover:border-slate-200 transition-colors">
        <label className="text-xs font-black uppercase tracking-widest text-slate-800 mb-1">{label}</label>
        <p className="text-[10px] text-black font-medium mb-2">{desc || descriptions[settingKey]}</p>
        <input 
          type={type}
          value={settings[settingKey] || ''}
          onChange={(e) => handleChange(settingKey, e.target.value)}
          className="w-full p-2.5 border border-slate-200 text-sm font-medium focus:outline-none focus:border-slate-200 bg-slate-50 focus:bg-white transition-colors"
        />
      </div>
    );
  };

  const SelectField = ({ settingKey, label, options, desc }: { settingKey: string, label: string, options: {value: string, label: string}[], desc?: string }) => {
    return (
      <div className="flex flex-col p-5 bg-white border border-slate-200  hover:border-slate-200 transition-colors">
        <label className="text-xs font-black uppercase tracking-widest text-slate-800 mb-1">{label}</label>
        <p className="text-[10px] text-black font-medium mb-2">{desc || descriptions[settingKey]}</p>
        <select 
          value={settings[settingKey] || ''}
          onChange={(e) => handleChange(settingKey, e.target.value)}
          className="w-full p-2.5 border border-slate-200 text-sm font-medium focus:outline-none focus:border-slate-200 bg-slate-50 focus:bg-white transition-colors cursor-pointer"
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-10 h-10 text-amber-700 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1800px] mx-auto space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* HEADER SCI-FI STYLING */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2.5 gap-2.5 bg-white px-3 py-2 border border-amber-300/80 text-black shadow-xs rounded-none">
        
        <div className="relative z-10 flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <Settings2 size={28} className="text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">Configuración Global</h2>
          </div>
        </div>

        <div className="relative z-10">
          <button 
            id="saveBtn"
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 rounded-none text-xs font-black font-mono uppercase tracking-widest transition-all   hover:translate-y-0.5 hover:translate-x-0.5 active:scale-95 disabled:opacity-50"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Guardar Cambios
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-2">
        {/* TABS SIDEBAR */}
        <div className="w-full lg:w-64 flex flex-col gap-2 shrink-0">
          <button onClick={() => setActiveTab('system')} className={`flex items-center gap-2 px-5 py-4 text-xs font-black uppercase tracking-widest transition-colors ${activeTab === 'system' ? 'bg-indigo-50 text-amber-800 border-l-4 border-amber-500 ' : 'bg-white text-black hover:bg-slate-50 border-l-4 border-transparent'}`}>
            <Server size={16} /> Sistema
          </button>
          <button onClick={() => setActiveTab('ai')} className={`flex items-center gap-2 px-5 py-4 text-xs font-black uppercase tracking-widest transition-colors ${activeTab === 'ai' ? 'bg-indigo-50 text-amber-800 border-l-4 border-amber-500 ' : 'bg-white text-black hover:bg-slate-50 border-l-4 border-transparent'}`}>
            <Bot size={16} /> Sistema Analítico Avanzado
          </button>
          <button onClick={() => setActiveTab('billing')} className={`flex items-center gap-2 px-5 py-4 text-xs font-black uppercase tracking-widest transition-colors ${activeTab === 'billing' ? 'bg-indigo-50 text-amber-800 border-l-4 border-amber-500 ' : 'bg-white text-black hover:bg-slate-50 border-l-4 border-transparent'}`}>
            <CreditCard size={16} /> Pagos y Finanzas
          </button>
          <button onClick={() => setActiveTab('general')} className={`flex items-center gap-2 px-5 py-4 text-xs font-black uppercase tracking-widest transition-colors ${activeTab === 'general' ? 'bg-indigo-50 text-amber-800 border-l-4 border-amber-500 ' : 'bg-white text-black hover:bg-slate-50 border-l-4 border-transparent'}`}>
            <Globe size={16} /> General
          </button>
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 min-h-[400px]">
          {activeTab === 'system' && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <div className="bg-amber-50 border border-slate-200 p-2.5 flex items-start gap-2">
                <AlertCircle className="text-amber-600 shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="text-xs font-black text-amber-800 uppercase tracking-widest">Advertencia de Seguridad</h4>
                  <p className="text-[10px] text-amber-700 font-medium mt-1">Modificar estas opciones puede afectar directamente la disponibilidad de OnixLingo para los estudiantes.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <ToggleSwitch settingKey="maintenance_mode" label="Modo Mantenimiento" />
                <ToggleSwitch settingKey="registration_open" label="Registro de Alumnos" />
                <InputField settingKey="max_daily_xp" label="Límite XP Diario (Anti-Bot)" type="number" />
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <SelectField 
                  settingKey="ai_default_engine" 
                  label="Motor Sistema Principal" 
                  options={[
                    {value: 'gpt-4o', label: 'OpenAI GPT-4o (Recomendado)'},
                    {value: 'gpt-4o-mini', label: 'OpenAI GPT-4o Mini (Rápido/Económico)'},
                    {value: 'gemini-1.5-pro', label: 'Google Gemini 1.5 Pro'},
                    {value: 'gemini-1.5-flash', label: 'Google Gemini 1.5 Flash'}
                  ]} 
                />
                <InputField settingKey="ai_global_temperature" label="Temperatura Global (Creatividad)" type="number" />
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <SelectField 
                  settingKey="payment_environment" 
                  label="Entorno de Pasarela" 
                  options={[
                    {value: 'test', label: 'Sandbox / Modo de Pruebas'},
                    {value: 'live', label: 'Producción / Live Mode'}
                  ]} 
                />
                <SelectField 
                  settingKey="default_currency" 
                  label="Moneda Base" 
                  options={[
                    {value: 'USD', label: 'Dólar Estadounidense (USD)'},
                    {value: 'MXN', label: 'Peso Mexicano (MXN)'},
                    {value: 'EUR', label: 'Euro (EUR)'}
                  ]} 
                />
                <InputField settingKey="display_price_pro_monthly" label="Precio Mostrado PRO (Mensual)" type="number" desc="Valor mostrado en la landing page para el plan Pro Mensual" />
                <InputField settingKey="display_price_pro_yearly" label="Precio Mostrado PRO (Anual)" type="number" desc="Valor mostrado en la landing page para el plan Pro Anual" />
                <InputField settingKey="display_price_exec_monthly" label="Precio Mostrado EXECUTIVE (Mensual)" type="number" desc="Valor mostrado en la landing page para el plan Executive Mensual" />
                <InputField settingKey="display_price_exec_yearly" label="Precio Mostrado EXECUTIVE (Anual)" type="number" desc="Valor mostrado en la landing page para el plan Executive Anual" />
              </div>
            </div>
          )}

          {activeTab === 'general' && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <InputField settingKey="platform_name" label="Nombre de la Plataforma" />
                <InputField settingKey="support_email" label="Email de Soporte" type="email" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
