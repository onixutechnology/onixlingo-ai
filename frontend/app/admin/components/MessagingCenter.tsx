"use client";

import apiClient, { API_ORIGIN, getAuthToken } from "@/lib/apiClient";
import { useState, useEffect, useMemo } from 'react';
import {
  Send, Calendar, Clock, BellRing, UserCheck,
  Settings2, Plus, CheckCircle2, Search, Mail, Loader2,
  Eye, Copy, RefreshCw, Radio, Users, Sparkles, Trash2, ImagePlus, X
} from 'lucide-react';
import PushPreviewModal from './modals/PushPreviewModal';

interface MessagingStats {
  total_users: number;
  pro_users: number;
  free_users: number;
  push_subscribers: number;
  sent_campaigns: number;
  pending_campaigns: number;
}

const AUDIENCE_LABELS: Record<string, string> = {
  all: 'Todos los usuarios',
  pro_only: 'Solo Usuarios PRO',
  free_only: 'Solo Usuarios Free',
  inactive_7_days: 'Inactivos / Free',
  manual: 'Lista Manual (Emails)',
};

const CHANNEL_LABELS: Record<string, string> = {
  push: 'Web Push + En Vivo',
  email_push: 'Push + Email + En Vivo',
  custom: 'Email Personalizado',
  promo: 'Email Promocional',
  inactive: 'Email Reactivación',
};

const FREQUENCY_LABELS: Record<string, string> = {
  once: 'Una vez',
  daily: 'Diaria',
  weekly: 'Semanal',
  monthly: 'Mensual',
};

const QUICK_TEMPLATES = [
  {
    label: 'Promo Flash PRO',
    campaign_type: 'email_push',
    audience: 'free_only',
    title: 'Desbloquea OnixLingo PRO hoy',
    body: 'Accede a tutores de IA ilimitados, pronunciación avanzada y módulos ejecutivos. Activa tu plan desde tu panel.',
  },
  {
    label: 'Nuevo Contenido',
    campaign_type: 'push',
    audience: 'all',
    title: 'Nuevas lecciones disponibles',
    body: 'Ya tienes nuevos ejercicios interactivos de vocabulario y conversación listos en tu ruta de aprendizaje.',
  },
  {
    label: 'Recordatorio de Racha',
    campaign_type: 'push',
    audience: 'inactive_7_days',
    title: 'Tu tutor te está esperando',
    body: 'Solo 5 minutos al día mantienen tu racha activa. Entra ahora y completa tu práctica diaria.',
  },
  {
    label: 'Aviso de Sistema',
    campaign_type: 'push',
    audience: 'all',
    title: 'Actualización de plataforma OnixLingo',
    body: 'Hemos optimizado la velocidad de respuesta del tutor y añadido mejoras en tu panel de progreso.',
  },
];

export default function MessagingCenter() {
  const [activeTab, setActiveTab] = useState<'create' | 'scheduled' | 'history'>('create');
  const [mounted, setMounted] = useState(false);

  const [scheduledMails, setScheduledMails] = useState<any[]>([]);
  const [historyMails, setHistoryMails] = useState<any[]>([]);
  const [stats, setStats] = useState<MessagingStats>({
    total_users: 0,
    pro_users: 0,
    free_users: 0,
    push_subscribers: 0,
    sent_campaigns: 0,
    pending_campaigns: 0,
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Designer Form State
  const [title, setTitle] = useState('');
  const [targetAudience, setTargetAudience] = useState('all');
  const [campaignType, setCampaignType] = useState('push');
  const [manualEmails, setManualEmails] = useState('');
  const [body, setBody] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFileName, setImageFileName] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledAt, setScheduledAt] = useState('');
  const [frequency, setFrequency] = useState('once');

  // Search & Modals
  const [searchTerm, setSearchTerm] = useState('');
  const [showPushPreview, setShowPushPreview] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<any | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [campRes, statsRes] = await Promise.allSettled([
        apiClient.get('/admin/campaigns'),
        apiClient.get('/admin/messaging-stats'),
      ]);

      if (campRes.status === 'fulfilled') {
        const data = Array.isArray(campRes.value.data) ? campRes.value.data : [];
        setScheduledMails(data.filter((c: any) => c.status === 'pending' && c.is_scheduled));
        setHistoryMails(data.filter((c: any) => c.status !== 'pending' || !c.is_scheduled));
      } else {
        setFeedback({ type: 'error', text: 'No se pudo conectar con el servidor de campañas. Verifica que el backend esté encendido.' });
      }

      if (statsRes.status === 'fulfilled' && statsRes.value.data) {
        setStats(statsRes.value.data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const estimatedRecipients = useMemo(() => {
    if (targetAudience === 'all') return stats.total_users;
    if (targetAudience === 'pro_only') return stats.pro_users;
    if (targetAudience === 'free_only' || targetAudience === 'inactive_7_days') return stats.free_users;
    if (targetAudience === 'manual') {
      return manualEmails.split(',').map((e) => e.trim()).filter(Boolean).length;
    }
    return 0;
  }, [targetAudience, stats, manualEmails]);

  const filteredHistory = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return historyMails;
    return historyMails.filter((m) =>
      (m.title || '').toLowerCase().includes(q) ||
      (m.body || '').toLowerCase().includes(q) ||
      (m.target_audience || '').toLowerCase().includes(q) ||
      `c-${m.id}`.includes(q)
    );
  }, [historyMails, searchTerm]);

  const handleApplyTemplate = (tpl: typeof QUICK_TEMPLATES[number]) => {
    setTitle(tpl.title);
    setBody(tpl.body);
    setCampaignType(tpl.campaign_type);
    setTargetAudience(tpl.audience);
    setFeedback(null);
  };

  const handleReuseCampaign = (mail: any) => {
    setTitle(mail.title || '');
    setBody(mail.body || '');
    setTargetAudience(AUDIENCE_LABELS[mail.target_audience] ? mail.target_audience : 'all');
    setCampaignType(CHANNEL_LABELS[mail.campaign_type] ? mail.campaign_type : 'push');
    setIsScheduled(false);
    setScheduledAt('');
    setFrequency('once');
    setActiveTab('create');
    setFeedback({ type: 'success', text: `Plantilla cargada desde campaña C-${mail.id}.` });
  };

  const validateForm = () => {
    if (!title.trim() || !body.trim()) {
      setFeedback({ type: 'error', text: 'Completa el título y el contenido del anuncio.' });
      return false;
    }
    if (targetAudience === 'manual' && !manualEmails.trim()) {
      setFeedback({ type: 'error', text: 'Ingresa al menos un correo separado por comas.' });
      return false;
    }
    if (isScheduled && !scheduledAt) {
      setFeedback({ type: 'error', text: 'Selecciona fecha y hora para programar el envío.' });
      return false;
    }
    return true;
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingImage(true);
      setFeedback(null);
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(`${API_ORIGIN}/api/v1/admin/campaigns/upload-image`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${getAuthToken() || ''}`,
        },
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        const fullUrl = data.url.startsWith('http') ? data.url : `${API_ORIGIN}${data.url}`;
        setImageUrl(fullUrl);
        setImageFileName(file.name);
        setFeedback({ type: 'success', text: 'Imagen cargada y lista en la vista previa.' });
      } else {
        setFeedback({ type: 'error', text: data.detail || 'No se pudo subir la imagen.' });
      }
    } catch {
      setFeedback({ type: 'error', text: 'Error de red al subir la imagen.' });
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleCreateCampaign = async () => {
    if (!validateForm()) return;

    try {
      setSubmitting(true);
      setFeedback(null);
      const res = await apiClient.post('/admin/campaigns/send', {
        title: title.trim(),
        body: body.trim(),
        target_audience: targetAudience,
        campaign_type: campaignType,
        manual_emails: targetAudience === 'manual' ? manualEmails.trim() : null,
        image_url: imageUrl.trim() || null,
        is_scheduled: isScheduled,
        scheduled_at: isScheduled ? scheduledAt : null,
        frequency: isScheduled ? frequency : 'once',
      });
      const data = res.data || {};
      setShowPushPreview(false);
      setFeedback({ type: 'success', text: data.message || 'Anuncio procesado con éxito.' });
      setTitle('');
      setBody('');
      setManualEmails('');
      setImageUrl('');
      setImageFileName('');
      setScheduledAt('');
      await fetchData();
      setActiveTab(isScheduled ? 'scheduled' : 'history');
    } catch (err: any) {
      const detail = err?.response?.data?.detail;
      setFeedback({ type: 'error', text: detail || 'Error de red o del servidor al procesar la campaña.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCampaign = async (id: number) => {
    if (!confirm('¿Seguro que deseas cancelar esta campaña programada?')) return;
    try {
      await apiClient.delete(`/admin/campaigns/${id}`);
      setFeedback({ type: 'success', text: `Campaña C-${id} cancelada.` });
      fetchData();
    } catch {
      setFeedback({ type: 'error', text: 'No se pudo cancelar la campaña programada.' });
    }
  };

  return (
    <div className="w-full max-w-[1800px] mx-auto space-y-2.5 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* HEADER UNIFICADO */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white px-3 py-2 border border-amber-300/80 text-black shadow-xs rounded-none">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <BellRing size={16} />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">
              Anuncios y Mensajería Push
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-black rounded-none text-xs font-black uppercase tracking-wider transition-colors disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Actualizar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('create')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black rounded-none text-xs font-black uppercase tracking-wider transition-colors"
          >
            <Plus size={14} />
            Nuevo Anuncio
          </button>
        </div>
      </div>

      {/* KPIS REALES */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-white border border-slate-200 p-2.5 flex items-center gap-2.5 rounded-none">
          <div className="p-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-none">
            <Radio size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-black text-black uppercase tracking-widest truncate">Suscriptores Push</p>
            <h3 className="text-base font-black text-black font-mono mt-0.5">
              {loading ? '...' : stats.push_subscribers}
            </h3>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-2.5 flex items-center gap-2.5 rounded-none">
          <div className="p-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-none">
            <UserCheck size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-black text-black uppercase tracking-widest truncate">Audiencia Total</p>
            <h3 className="text-base font-black text-black font-mono mt-0.5">
              {loading ? '...' : `${stats.total_users} (${stats.pro_users} PRO)`}
            </h3>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-2.5 flex items-center gap-2.5 rounded-none">
          <div className="p-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-none">
            <CheckCircle2 size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-black text-black uppercase tracking-widest truncate">Anuncios Enviados</p>
            <h3 className="text-base font-black text-black font-mono mt-0.5">
              {loading ? '...' : stats.sent_campaigns}
            </h3>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-2.5 flex items-center gap-2.5 rounded-none">
          <div className="p-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-none">
            <Clock size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-black text-black uppercase tracking-widest truncate">En Cola (CRON)</p>
            <h3 className="text-base font-black text-black font-mono mt-0.5">
              {loading ? '...' : stats.pending_campaigns}
            </h3>
          </div>
        </div>
      </div>

      {feedback && (
        <div className={`px-3 py-2 border text-xs font-bold flex items-center justify-between rounded-none ${
          feedback.type === 'success'
            ? 'bg-teal-50 border-teal-300 text-teal-900'
            : 'bg-rose-50 border-rose-300 text-rose-900'
        }`}>
          <span>{feedback.text}</span>
          <button type="button" onClick={() => setFeedback(null)} className="text-[10px] font-black uppercase underline">
            Cerrar
          </button>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <div className="bg-white border border-slate-200 rounded-none min-h-[380px]">
        {/* TABS */}
        <div className="flex flex-wrap border-b border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={() => setActiveTab('create')}
            className={`px-5 py-2.5 text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-colors ${
              activeTab === 'create'
                ? 'border-b-2 border-amber-500 text-black bg-white'
                : 'text-black hover:bg-white/60'
            }`}
          >
            <Mail size={14} /> Diseñar Anuncio
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('scheduled')}
            className={`px-5 py-2.5 text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-colors ${
              activeTab === 'scheduled'
                ? 'border-b-2 border-amber-500 text-black bg-white'
                : 'text-black hover:bg-white/60'
            }`}
          >
            <Calendar size={14} /> Programados ({scheduledMails.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`px-5 py-2.5 text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-colors ${
              activeTab === 'history'
                ? 'border-b-2 border-amber-500 text-black bg-white'
                : 'text-black hover:bg-white/60'
            }`}
          >
            <Settings2 size={14} /> Historial ({historyMails.length})
          </button>
        </div>

        {/* TAB 1: CREATE CAMPAIGN */}
        {activeTab === 'create' && (
          <div className="p-3 md:p-5 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              {/* Formulario */}
              <div className="xl:col-span-2 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-widest text-black">
                      Diseñador de Anuncio y Push
                    </h3>
                    <p className="text-[11px] text-black font-medium">
                      Envía Web Push, correos masivos y alertas en tiempo real.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.label}
                        type="button"
                        onClick={() => handleApplyTemplate(tpl)}
                        className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-black text-[10px] font-black uppercase tracking-wider rounded-none flex items-center gap-1"
                      >
                        <Sparkles size={11} className="text-amber-700" />
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black block">
                      Título del Anuncio
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full p-2.5 border border-slate-200 text-xs font-medium text-black focus:outline-none focus:border-amber-500 rounded-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black block">
                      Canal de Envío
                    </label>
                    <select
                      value={campaignType}
                      onChange={(e) => setCampaignType(e.target.value)}
                      className="w-full p-2.5 border border-slate-200 text-xs font-bold text-black focus:outline-none focus:border-amber-500 bg-white rounded-none"
                    >
                      <option value="push">Web Push + Anuncio en Vivo</option>
                      <option value="email_push">Push + Email + Anuncio en Vivo</option>
                      <option value="custom">Email Personalizado + En Vivo</option>
                      <option value="promo">Email Promocional + En Vivo</option>
                      <option value="inactive">Email Reactivación + En Vivo</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center justify-between">
                      <span>Audiencia</span>
                      <span className="font-mono text-amber-800">{estimatedRecipients} dest.</span>
                    </label>
                    <select
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full p-2.5 border border-slate-200 text-xs font-bold text-black focus:outline-none focus:border-amber-500 bg-white rounded-none"
                    >
                      <option value="all">Todos los usuarios ({stats.total_users})</option>
                      <option value="pro_only">Solo Usuarios PRO ({stats.pro_users})</option>
                      <option value="free_only">Solo Usuarios Free ({stats.free_users})</option>
                      <option value="inactive_7_days">Usuarios Inactivos / Free</option>
                      <option value="manual">Lista Manual de Emails</option>
                    </select>
                  </div>
                </div>

                {targetAudience === 'manual' && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black block">
                      Correos Manuales (separados por coma)
                    </label>
                    <input
                      type="text"
                      value={manualEmails}
                      onChange={(e) => setManualEmails(e.target.value)}
                      className="w-full p-2.5 border border-slate-200 text-xs font-mono text-black focus:outline-none focus:border-amber-500 rounded-none"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black">
                      Contenido del Mensaje
                    </label>
                    <span className="text-[10px] font-mono text-black">{body.length} caracteres</span>
                  </div>
                  <textarea
                    rows={5}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 text-xs text-black focus:outline-none focus:border-amber-500 font-mono resize-none rounded-none"
                  />
                </div>

                {/* CARGA DIRECTA DE IMAGEN */}
                <div className="p-3 bg-slate-50 border border-slate-200 space-y-2 rounded-none">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5">
                      <ImagePlus size={13} className="text-amber-700" /> Imagen del Anuncio / Push (Opcional)
                    </label>
                    {imageUrl && (
                      <button
                        type="button"
                        onClick={() => { setImageUrl(''); setImageFileName(''); }}
                        className="text-[10px] font-black uppercase text-rose-700 hover:underline flex items-center gap-1"
                      >
                        <X size={11} /> Quitar imagen
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider rounded-none">
                      {uploadingImage ? <Loader2 size={13} className="animate-spin" /> : <ImagePlus size={13} />}
                      {uploadingImage ? 'Subiendo...' : imageUrl ? 'Cambiar Imagen' : 'Cargar Imagen'}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        onChange={handleImageUpload}
                        disabled={uploadingImage}
                        className="hidden"
                      />
                    </label>
                    <span className="text-xs font-medium text-black truncate">
                      {imageFileName ? `Archivo: ${imageFileName}` : 'PNG, JPG, WEBP o GIF (máx. 5 MB)'}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-none">
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-black">Programación de Envío</p>
                    <p className="text-[10px] text-black font-medium">Envío inmediato o programado con frecuencia automática.</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-black cursor-pointer">
                      <input
                        type="radio"
                        name="sendType"
                        checked={!isScheduled}
                        onChange={() => setIsScheduled(false)}
                        className="accent-amber-500"
                      />
                      Inmediato
                    </label>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-black cursor-pointer">
                      <input
                        type="radio"
                        name="sendType"
                        checked={isScheduled}
                        onChange={() => setIsScheduled(true)}
                        className="accent-amber-500"
                      />
                      Programar
                    </label>
                    {isScheduled && (
                      <>
                        <input
                          type="datetime-local"
                          value={scheduledAt}
                          onChange={(e) => setScheduledAt(e.target.value)}
                          className="p-1.5 border border-slate-300 bg-white text-xs font-medium text-black focus:outline-none focus:border-amber-500 rounded-none"
                        />
                        <select
                          value={frequency}
                          onChange={(e) => setFrequency(e.target.value)}
                          className="p-1.5 border border-slate-300 bg-white text-xs font-bold text-black focus:outline-none focus:border-amber-500 rounded-none"
                        >
                          <option value="once">Una vez</option>
                          <option value="daily">Diaria</option>
                          <option value="weekly">Semanal</option>
                          <option value="monthly">Mensual</option>
                        </select>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      if (validateForm()) setShowPushPreview(true);
                    }}
                    className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-black border border-slate-300 px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors rounded-none"
                  >
                    <Eye size={14} /> Vista Previa Push
                  </button>
                  <button
                    type="button"
                    onClick={handleCreateCampaign}
                    disabled={submitting}
                    className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 px-6 py-2 text-xs font-black uppercase tracking-widest transition-colors rounded-none disabled:opacity-50"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send size={14} />}
                    {isScheduled ? 'Programar Envío' : 'Enviar Ahora'}
                  </button>
                </div>
              </div>

              {/* Vista Previa en Vivo lateral */}
              <div className="xl:col-span-1 bg-slate-50 border border-slate-200 p-3 flex flex-col justify-between rounded-none space-y-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-black mb-2 flex items-center gap-1.5">
                    <BellRing size={13} className="text-amber-700" /> Simulador de Notificación
                  </p>
                  <div className="bg-white border border-slate-300 p-3 rounded-none shadow-xs">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <span className="w-4 h-4 bg-amber-400 text-black text-[9px] font-black flex items-center justify-center">O</span>
                        <span className="text-[10px] font-black uppercase tracking-wider text-black">OnixLingo</span>
                      </div>
                      <span className="text-[10px] font-mono text-black">Ahora</span>
                    </div>
                    <p className="text-xs font-black text-black truncate">
                      {title.trim() || 'Título de tu anuncio'}
                    </p>
                    <p className="text-[11px] text-black mt-1 line-clamp-4 whitespace-pre-wrap">
                      {body.trim() || 'Aquí se mostrará el texto de la notificación push o del anuncio en tiempo real.'}
                    </p>
                    {imageUrl && (
                      <div className="mt-2 border border-slate-200 overflow-hidden bg-slate-100">
                        <img src={imageUrl} alt="Vista previa" className="w-full h-32 object-cover" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-2.5 space-y-1.5 text-[11px]">
                  <p className="text-[10px] font-black uppercase tracking-widest text-black">Resumen de Entrega</p>
                  <div className="flex justify-between">
                    <span className="text-black font-medium">Canal:</span>
                    <span className="font-black text-black">{CHANNEL_LABELS[campaignType] || campaignType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black font-medium">Segmento:</span>
                    <span className="font-black text-black">{AUDIENCE_LABELS[targetAudience] || targetAudience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black font-medium">Alcance estimado:</span>
                    <span className="font-black font-mono text-black flex items-center gap-1">
                      <Users size={11} /> {estimatedRecipients}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black font-medium">Programación:</span>
                    <span className="font-black text-black">
                      {isScheduled ? (FREQUENCY_LABELS[frequency] || frequency) : 'Inmediato'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SCHEDULED */}
        {activeTab === 'scheduled' && (
          <div className="p-0 animate-in fade-in duration-200">
            <div className="p-2.5 border-b border-slate-100 flex justify-between items-center bg-white">
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-2">
                  <Calendar size={15} className="text-amber-700" /> Cola de Envíos Programados
                </h3>
                <p className="text-[10px] text-black font-bold mt-0.5 uppercase tracking-wider">Campañas esperando fecha de ejecución automática</p>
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
                      <th className="px-3 py-2">ID / Título</th>
                      <th className="px-3 py-2">Canal</th>
                      <th className="px-3 py-2">Segmento</th>
                      <th className="px-3 py-2">Fecha / Frecuencia</th>
                      <th className="px-3 py-2 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {scheduledMails.map((mail) => (
                      <tr key={mail.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-2">
                          <p className="font-bold text-black">{mail.title}</p>
                          <span className="text-[9px] font-black font-mono px-1.5 py-0.5 mt-0.5 inline-block bg-slate-100 text-black">C-{mail.id}</span>
                        </td>
                        <td className="px-3 py-2">
                          <span className="text-[10px] font-black bg-amber-50 text-black border border-amber-300 px-2 py-0.5 rounded-none">
                            {CHANNEL_LABELS[mail.campaign_type] || mail.campaign_type}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <span className="text-[10px] font-bold bg-slate-100 text-black border border-slate-200 px-2 py-0.5 rounded-none">
                            {AUDIENCE_LABELS[mail.target_audience] || mail.target_audience}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <p className="text-xs font-bold text-black flex items-center gap-1">
                            <Calendar size={12} /> {mail.scheduled_at ? new Date(mail.scheduled_at).toLocaleString() : '-'}
                          </p>
                          <p className="text-[10px] font-bold text-black mt-0.5">
                            Frecuencia: {FREQUENCY_LABELS[mail.frequency] || mail.frequency}
                          </p>
                        </td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleDeleteCampaign(mail.id)}
                            className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-rose-700 hover:bg-rose-50 px-2.5 py-1 border border-rose-200 rounded-none"
                          >
                            <Trash2 size={12} /> Cancelar
                          </button>
                        </td>
                      </tr>
                    ))}
                    {scheduledMails.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-4 py-10 text-center text-black text-xs font-bold uppercase tracking-widest">
                          No hay envíos programados en cola
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: HISTORY */}
        {activeTab === 'history' && (
          <div className="p-0 animate-in fade-in duration-200">
            <div className="p-2.5 border-b border-slate-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 bg-white">
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-amber-700" /> Historial de Anuncios y Envíos
                </h3>
                <p className="text-[10px] text-black font-bold mt-0.5 uppercase tracking-wider">Registro de campañas enviadas</p>
              </div>
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-black" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar campaña o segmento..."
                  className="pl-8 pr-3 py-1.5 text-xs border border-slate-200 bg-slate-50 text-black focus:outline-none focus:border-amber-500 font-medium w-64 rounded-none"
                />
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
                      <th className="px-3 py-2">ID / Título</th>
                      <th className="px-3 py-2">Canal</th>
                      <th className="px-3 py-2">Fecha Enviado</th>
                      <th className="px-3 py-2 text-center">Audiencia</th>
                      <th className="px-3 py-2 text-center">Estado</th>
                      <th className="px-3 py-2 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filteredHistory.map((mail) => (
                      <tr key={mail.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-2">
                          <p className="font-bold text-black">{mail.title}</p>
                          <span className="text-[9px] font-black font-mono px-1.5 py-0.5 mt-0.5 inline-block bg-slate-100 text-black">C-{mail.id}</span>
                        </td>
                        <td className="px-3 py-2">
                          <span className="text-[10px] font-black bg-amber-50 text-black border border-amber-300 px-2 py-0.5 rounded-none">
                            {CHANNEL_LABELS[mail.campaign_type] || mail.campaign_type}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <p className="text-[11px] font-bold text-black">
                            {mail.sent_at ? new Date(mail.sent_at).toLocaleString() : 'Procesado'}
                          </p>
                        </td>
                        <td className="px-3 py-2 text-center">
                          <span className="text-[10px] font-bold bg-slate-100 text-black border border-slate-200 px-2 py-0.5 rounded-none">
                            {AUDIENCE_LABELS[mail.target_audience] || mail.target_audience}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-center">
                          <span className="text-[10px] font-black font-mono uppercase px-2 py-0.5 bg-teal-50 text-teal-900 border border-teal-200 rounded-none">
                            {mail.status}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right whitespace-nowrap space-x-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedCampaign(mail)}
                            className="text-[10px] font-black uppercase text-black hover:bg-slate-100 px-2.5 py-1 border border-slate-300 inline-flex items-center gap-1 rounded-none"
                          >
                            <Eye size={11} /> Ver
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReuseCampaign(mail)}
                            className="text-[10px] font-black uppercase text-black bg-amber-50 hover:bg-amber-100 px-2.5 py-1 border border-amber-300 inline-flex items-center gap-1 rounded-none"
                          >
                            <Copy size={11} /> Reutilizar
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredHistory.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-10 text-center text-black text-xs font-bold uppercase tracking-widest">
                          No hay campañas registradas
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL DETALLE DE CAMPAÑA */}
      {selectedCampaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white border border-amber-300 w-full max-w-lg p-4 space-y-3 rounded-none shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h4 className="text-sm font-black uppercase tracking-wider text-black">
                Detalle de Campaña C-{selectedCampaign.id}
              </h4>
              <button
                type="button"
                onClick={() => setSelectedCampaign(null)}
                className="text-xs font-black uppercase px-2 py-1 border border-slate-300 hover:bg-slate-100 text-black"
              >
                Cerrar
              </button>
            </div>
            <div className="space-y-2 text-xs text-black">
              <p><span className="font-black uppercase">Título:</span> {selectedCampaign.title}</p>
              <p><span className="font-black uppercase">Canal:</span> {CHANNEL_LABELS[selectedCampaign.campaign_type] || selectedCampaign.campaign_type}</p>
              <p><span className="font-black uppercase">Audiencia:</span> {AUDIENCE_LABELS[selectedCampaign.target_audience] || selectedCampaign.target_audience}</p>
              <div className="p-3 bg-slate-50 border border-slate-200 font-mono text-xs whitespace-pre-wrap">
                {selectedCampaign.body}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  const c = selectedCampaign;
                  setSelectedCampaign(null);
                  handleReuseCampaign(c);
                }}
                className="px-4 py-1.5 bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider rounded-none"
              >
                Reutilizar en Diseñador
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PREVIEW PUSH */}
      <PushPreviewModal
        isOpen={showPushPreview}
        mounted={mounted}
        title={title}
        body={body}
        imageUrl={imageUrl}
        isSending={submitting}
        onClose={() => setShowPushPreview(false)}
        onConfirm={handleCreateCampaign}
      />
    </div>
  );
}
