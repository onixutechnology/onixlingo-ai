'use client';

import { useState, useEffect } from 'react';
import { Bell, BellOff, Clock, Star as Sparkles, X, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { sendPwaNotification } from '@/lib/pwaNotifications';

interface PracticeReminderWidgetProps {
  themeColor?: string; // 'teal', 'orange', 'blue', etc.
  isExpanded?: boolean;
  onToggle?: () => void;
  compact?: boolean;
}

export default function PracticeReminderWidget({
  themeColor = 'orange',
  isExpanded: controlledExpanded,
  onToggle,
  compact = false,
}: PracticeReminderWidgetProps) {
  const [enabled, setEnabled] = useState(false);
  const [internalExpanded, setInternalExpanded] = useState(false);
  const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;
  const toggleExpanded = () => {
    if (onToggle) onToggle();
    else setInternalExpanded((prev) => !prev);
  };
  const [reminderTimes, setReminderTimes] = useState<string[]>(['08:00', '14:00', '20:00']);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedEnabled = localStorage.getItem('practice_reminders_enabled') === 'true';
      const storedTimes = localStorage.getItem('practice_reminders_times');
      setEnabled(storedEnabled);
      if (storedTimes) {
        try {
          setReminderTimes(JSON.parse(storedTimes));
        } catch (e) {
          setReminderTimes(['08:00', '14:00', '20:00']);
        }
      }
    }
  }, []);

  const handleToggle = async () => {
    const nextState = !enabled;
    
    if (nextState) {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          localStorage.setItem('practice_reminders_enabled', 'true');
          localStorage.setItem('practice_reminders_times', JSON.stringify(reminderTimes));
          setEnabled(true);
          setStatusMessage('¡Recordatorios activados!');

          await sendPwaNotification(
            'OnixLingo',
            '¡Felicidades! Tus recordatorios diarios se programaron.',
            '/dashboard'
          );
        } else {
          setStatusMessage('Permiso denegado por el navegador.');
        }
      } else {
        setStatusMessage('Tu navegador no soporta notificaciones.');
      }
    } else {
      localStorage.setItem('practice_reminders_enabled', 'false');
      setEnabled(false);
      setStatusMessage('Recordatorios desactivados.');
    }

    setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleTimeChange = (index: number, newTime: string) => {
    const updated = [...reminderTimes];
    updated[index] = newTime;
    setReminderTimes(updated);
    if (enabled) {
      localStorage.setItem('practice_reminders_times', JSON.stringify(updated));
      setStatusMessage(`Alerta ${index + 1} actualizada`);
      setTimeout(() => setStatusMessage(null), 2500);
    }
  };

  const addReminder = () => {
    if (reminderTimes.length >= 5) {
      setStatusMessage('Máximo 5 alertas permitidas');
      setTimeout(() => setStatusMessage(null), 2500);
      return;
    }
    const updated = [...reminderTimes, '12:00'];
    setReminderTimes(updated);
    if (enabled) {
      localStorage.setItem('practice_reminders_times', JSON.stringify(updated));
    }
  };

  const removeReminder = (index: number) => {
    if (reminderTimes.length <= 1) {
      setStatusMessage('Debes tener al menos 1 alerta');
      setTimeout(() => setStatusMessage(null), 2500);
      return;
    }
    const updated = reminderTimes.filter((_, i) => i !== index);
    setReminderTimes(updated);
    if (enabled) {
      localStorage.setItem('practice_reminders_times', JSON.stringify(updated));
    }
  };

  const themeStyles: Record<string, {
    accentBar: string;
    iconBg: string;
    iconColor: string;
    pillActive: string;
    pillIdle: string;
    rowBg: string;
    addBtn: string;
  }> = {
    orange: {
      accentBar: 'border-l-orange-500',
      iconBg: 'bg-orange-100 border-orange-200',
      iconColor: 'text-orange-700',
      pillActive: 'bg-orange-600 text-white border-orange-700',
      pillIdle: 'bg-orange-50 text-orange-800 border-orange-200 hover:bg-orange-100',
      rowBg: 'bg-orange-50/60 border-orange-200',
      addBtn: 'border-orange-300 text-orange-800 hover:bg-orange-50',
    },
    teal: {
      accentBar: 'border-l-teal-600',
      iconBg: 'bg-teal-50 border-teal-200',
      iconColor: 'text-teal-700',
      pillActive: 'bg-teal-600 text-white border-teal-700',
      pillIdle: 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100',
      rowBg: 'bg-slate-50 border-slate-200',
      addBtn: 'border-teal-300 text-teal-800 hover:bg-teal-50',
    },
    blue: {
      accentBar: 'border-l-blue-600',
      iconBg: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-700',
      pillActive: 'bg-blue-600 text-white border-blue-700',
      pillIdle: 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100',
      rowBg: 'bg-slate-50/90 border-slate-200',
      addBtn: 'border-sky-300 text-sky-800 hover:bg-sky-50',
    },
    wood: {
      accentBar: 'border-l-[#D4AF37]',
      iconBg: 'bg-[#361d0f] border-[#5d3017]',
      iconColor: 'text-[#D4AF37]',
      pillActive: 'bg-[#D4AF37] text-slate-950 border-[#b5952f]',
      pillIdle: 'bg-[#361d0f] text-[#ecd3b5] border-[#5d3017] hover:bg-[#462614]',
      rowBg: 'bg-[#100501]/70 border-[#3c1e0a]',
      addBtn: 'border-[#5d3017] text-[#D4AF37] hover:bg-[#361d0f]',
    },
  };

  const st = themeStyles[themeColor] || themeStyles.blue;
  const isWood = themeColor === 'wood';

  const woodPanelStyle = {
    backgroundColor: '#2a1409',
    backgroundImage: `
      linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, transparent 100%),
      radial-gradient(ellipse at 50% 0%, rgba(255, 223, 128, 0.06) 0%, transparent 70%),
      linear-gradient(90deg, rgba(0,0,0,0.1) 0%, transparent 10%, transparent 90%, rgba(0,0,0,0.1) 100%)
    `,
    border: '3px solid #4a240f',
    borderTopColor: '#5d3017',
    borderBottomColor: '#301608',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -1px 0 rgba(0, 0, 0, 0.4), 0 12px 32px rgba(0, 0, 0, 0.75)',
  };

  return (
    <div
      className={
        isWood
          ? `border border-l-4 ${st.accentBar} ${compact ? 'p-1.5 rounded-lg' : 'p-2 rounded-xl'} shadow-sm flex flex-col relative overflow-hidden text-[#ecd3b5]`
          : `bg-gradient-to-r from-sky-50/95 via-blue-50/45 to-slate-50 border border-sky-200 border-l-4 ${st.accentBar} ${compact ? 'px-2 py-1 rounded-lg' : 'px-2 py-1.5 rounded-xl'} shadow-[0_2px_10px_rgba(14,165,233,0.06)] flex flex-col relative overflow-hidden`
      }
      style={isWood ? woodPanelStyle : undefined}
    >
      <div className={`relative z-10 ${compact ? 'space-y-1' : 'space-y-1.5'}`}>
        {/* Cabecera compacta */}
        <div className={`flex flex-col sm:flex-row sm:items-center justify-between ${compact ? 'gap-1' : 'gap-1.5'}`}>
          <div
            role="button"
            tabIndex={0}
            aria-expanded={isExpanded}
            onClick={toggleExpanded}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleExpanded();
              }
            }}
            className="flex items-center gap-1.5 min-w-0 flex-1 cursor-pointer select-none"
          >
            <div className={`${compact ? 'w-5 h-5 rounded-md' : 'w-7 h-7 rounded-lg'} border flex items-center justify-center shrink-0 ${st.iconBg} ${st.iconColor}`}>
              <Sparkles size={compact ? 10 : 13} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <h3
                  className={`font-black uppercase tracking-tight leading-tight truncate ${
                    isWood ? 'text-white' : 'text-black'
                  }`}
                  style={{ fontSize: compact ? '11px' : '11.5px' }}
                >
                  Recordatorio de Práctica
                </h3>
                <span
                  className={`${compact ? 'text-[9px] px-1.5' : 'text-[8.5px] px-1.5'} font-black uppercase tracking-wider py-[1px] rounded border shrink-0 ${
                    enabled
                      ? 'bg-emerald-100/90 text-emerald-900 border-emerald-300'
                      : isWood
                        ? 'bg-[#361d0f] text-amber-200/80 border-[#5d3017]'
                        : 'bg-white/90 text-slate-800 border-sky-200'
                  }`}
                >
                  {enabled ? 'Activo' : 'Inactivo'} · {reminderTimes.length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1 mt-0.5">
                {reminderTimes.map((t, i) => (
                  <span
                    key={i}
                    className={`${compact ? 'text-[9px]' : 'text-[9px]'} font-mono font-bold px-1 py-[1px] rounded border leading-none ${
                      isWood
                        ? 'bg-[#361d0f] border-[#5d3017] text-amber-200'
                        : 'bg-white/90 border-sky-200/90 text-sky-950'
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Botones compactos ocupando todo el ancho en móvil */}
          <div className="grid grid-cols-2 sm:flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleToggle}
              className={`inline-flex items-center justify-center gap-1 ${compact ? 'px-1.5 py-0.5 rounded-md text-[9.5px]' : 'px-2 py-1 rounded-lg text-[9.5px]'} border font-black uppercase tracking-wider transition-all cursor-pointer ${
                enabled ? st.pillActive : st.pillIdle
              }`}
              title={enabled ? 'Desactivar recordatorios' : 'Activar recordatorios'}
            >
              {enabled ? <Bell size={compact ? 10 : 11} /> : <BellOff size={compact ? 10 : 11} />}
              <span>{enabled ? 'Activado' : 'Activar'}</span>
            </button>

            <button
              type="button"
              onClick={toggleExpanded}
              aria-expanded={isExpanded}
              className={`inline-flex items-center justify-center gap-1 ${compact ? 'px-1.5 py-0.5 rounded-md text-[9.5px]' : 'px-2 py-1 rounded-lg text-[9.5px]'} border font-black uppercase tracking-wider transition-colors cursor-pointer ${
                isWood
                  ? 'border-[#5d3017] bg-[#361d0f] text-amber-200 hover:bg-[#462614]'
                  : 'border-sky-200 bg-white/90 text-black hover:bg-white'
              }`}
            >
              <span>Editar ({reminderTimes.length})</span>
              {isExpanded ? <ChevronUp size={compact ? 10 : 12} /> : <ChevronDown size={compact ? 10 : 12} />}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className={`pt-2 border-t space-y-2 ${isWood ? 'border-[#3c1e0a]' : 'border-slate-200/80'}`}>
            <div className="flex items-center justify-between gap-2">
              <p
                className={`text-[10px] font-semibold leading-snug ${
                  isWood ? 'text-amber-100/85' : 'text-slate-700'
                }`}
              >
                Configura hasta 5 alertas diarias para proteger tu racha.
              </p>
              {reminderTimes.length < 5 && (
                <button
                  type="button"
                  onClick={addReminder}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-dashed text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer shrink-0 ${st.addBtn}`}
                >
                  <Plus size={11} /> Añadir
                </button>
              )}
            </div>

            {/* Cuadrícula compacta de horarios */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
              {reminderTimes.map((time, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-lg border ${st.rowBg}`}
                >
                  <div
                    className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-wider shrink-0 ${
                      isWood ? 'text-[#ecd3b5]' : 'text-black'
                    }`}
                  >
                    <Clock size={11} className={st.iconColor} />
                    <span>Alerta {idx + 1}</span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => handleTimeChange(idx, e.target.value)}
                      className={`px-1.5 py-0.5 text-[11px] font-bold font-mono outline-none rounded-md min-w-[88px] ${
                        isWood
                          ? 'bg-[#1b0e06] border border-[#5d3017] text-white focus:border-[#ecd3b5]/60'
                          : 'bg-white border border-slate-200 text-slate-900 focus:border-sky-400'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => removeReminder(idx)}
                      className={`w-5 h-5 rounded flex items-center justify-center transition-colors cursor-pointer ${
                        isWood
                          ? 'text-amber-200/70 hover:bg-red-950/60 hover:text-red-400'
                          : 'text-slate-500 hover:bg-red-50 hover:text-red-600'
                      }`}
                      title="Eliminar alerta"
                      aria-label={`Eliminar alerta ${idx + 1}`}
                    >
                      <X size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {statusMessage && (
          <div className="text-[10.5px] font-bold text-center text-[#B45309] bg-[#D4AF37]/15 border border-[#D4AF37]/30 rounded-lg py-1.5 px-2">
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
}
