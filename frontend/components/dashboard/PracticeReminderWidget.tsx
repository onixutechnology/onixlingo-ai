'use client';

import { useState, useEffect } from 'react';
import { Bell, BellOff, Clock, Star as Sparkles, X, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { sendPwaNotification } from '@/lib/pwaNotifications';

interface PracticeReminderWidgetProps {
  themeColor?: string; // 'teal', 'orange', 'blue', etc.
  isExpanded?: boolean;
  onToggle?: () => void;
}

export default function PracticeReminderWidget({
  themeColor = 'orange',
  isExpanded: controlledExpanded,
  onToggle,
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

  const colorMap: Record<string, { primary: string, bg: string, border: string, text: string, button: string }> = {
    orange: {
      primary: 'bg-orange-600',
      bg: 'bg-orange-50/50',
      border: 'border-orange-200',
      text: 'text-orange-600',
      button: 'bg-orange-600 hover:bg-orange-700'
    },
    teal: {
      primary: 'bg-[#D4AF37]/20',
      bg: 'bg-teal-50/50',
      border: 'border-teal-200',
      text: 'text-teal-650',
      button: 'bg-[#D4AF37]/20 hover:bg-teal-700'
    },
    blue: {
      primary: 'bg-[#D4AF37]/20',
      bg: 'bg-blue-50/50',
      border: 'border-blue-200',
      text: 'text-[#D4AF37]',
      button: 'bg-[#D4AF37]/20 hover:bg-blue-700'
    },
    wood: {
      primary: 'bg-[#D4AF37]/20',
      bg: 'bg-[#2a1409]',
      border: 'border-[#4a240f]',
      text: 'text-[#D4AF37]',
      button: 'bg-[#D4AF37]/20 hover:bg-amber-700'
    }
  };

  const colors = colorMap[themeColor] || colorMap.orange;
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
          ? `border ${colors.border} px-3.5 py-2 rounded-xl shadow-[0_6px_24px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden group text-[#ecd3b5] animate-fade-in-up opacity-0 [animation-delay:200ms]`
          : `bg-white border ${colors.border} px-3.5 py-2 rounded-xl shadow-[0_6px_24px_rgba(14,165,233,0.06)] flex flex-col justify-between relative overflow-hidden group animate-fade-in-up opacity-0 [animation-delay:200ms]`
      }
      style={isWood ? woodPanelStyle : undefined}
    >
      <div className="relative z-10">
        {/* Single-row foldable header */}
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
          className="flex items-center justify-between gap-2 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles size={13} className={`${colors.text} shrink-0`} />
            <h3
              className={`font-black uppercase tracking-tight truncate ${
                isWood ? 'text-white' : themeColor === 'orange' ? 'text-orange-950' : 'text-sky-950'
              }`}
              style={{ fontSize: '12.5px' }}
            >
              Recordatorio de Práctica
            </h3>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
                isWood ? 'bg-[#361d0f] text-amber-200/80' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {reminderTimes.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleToggle();
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                enabled
                  ? `${colors.primary} text-slate-900 border border-[#D4AF37]/50`
                  : isWood
                    ? 'bg-[#361d0f] text-[#D4AF37] border border-[#5d3017] hover:bg-[#462614]'
                    : themeColor === 'orange'
                      ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                      : 'bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100'
              }`}
              title={enabled ? 'Desactivar recordatorios' : 'Activar recordatorios'}
            >
              {enabled ? <Bell size={12} /> : <BellOff size={12} />}
              <span>{enabled ? 'Activo' : 'Activar'}</span>
            </button>

            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                isWood ? 'text-amber-200/80 hover:bg-[#361d0f]' : 'text-slate-500 hover:bg-slate-100'
              }`}
              aria-hidden="true"
            >
              {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </span>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-slate-200/70 space-y-3">
            <p
              className={`text-[11px] font-medium leading-snug ${
                isWood ? 'text-amber-100/80' : themeColor === 'orange' ? 'text-orange-700' : 'text-slate-600'
              }`}
            >
              Mantén activa tu racha y no pierdas tu XP diario.
            </p>

            {/* Lista organizada de alertas (sin scroll interno ni recortes) */}
            <div className="grid grid-cols-1 gap-2">
              {reminderTimes.map((time, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${
                    isWood
                      ? 'bg-[#100501]/70 border-[#3c1e0a]'
                      : themeColor === 'orange'
                        ? 'bg-orange-50/70 border-orange-200'
                        : 'bg-slate-50/90 border-slate-200'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 text-xs font-bold shrink-0 ${
                      isWood ? 'text-[#ecd3b5]' : themeColor === 'orange' ? 'text-orange-900' : 'text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                        isWood ? 'bg-[#2a1409] text-[#D4AF37]' : themeColor === 'orange' ? 'bg-orange-100 text-orange-600' : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      <Clock size={12} />
                    </span>
                    <span>Alerta {idx + 1}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => handleTimeChange(idx, e.target.value)}
                      className={`px-2 py-1 text-xs font-bold font-mono outline-none rounded-lg min-w-[106px] ${
                        isWood
                          ? 'bg-[#1b0e06] border border-[#5d3017] text-white focus:border-[#ecd3b5]/60'
                          : themeColor === 'orange'
                            ? 'bg-white border border-orange-200 text-orange-950 focus:border-orange-400'
                            : 'bg-white border border-slate-200 text-slate-900 focus:border-sky-400'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => removeReminder(idx)}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                        isWood
                          ? 'text-amber-200/70 hover:bg-red-950/60 hover:text-red-400'
                          : 'text-slate-500 hover:bg-red-50 hover:text-red-600'
                      }`}
                      title="Eliminar alerta"
                      aria-label={`Eliminar alerta ${idx + 1}`}
                    >
                      <X size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Botón añadir */}
            {reminderTimes.length < 5 && (
              <button
                type="button"
                onClick={addReminder}
                className={`w-full py-2 rounded-xl border border-dashed flex items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                  isWood
                    ? 'border-[#5d3017] text-[#D4AF37] hover:bg-[#361d0f]'
                    : themeColor === 'orange'
                      ? 'border-orange-300 text-orange-700 hover:bg-orange-50'
                      : 'border-sky-300 text-sky-700 hover:bg-sky-50'
                }`}
              >
                <Plus size={12} /> Añadir Alerta ({reminderTimes.length}/5)
              </button>
            )}
          </div>
        )}

        {statusMessage && (
          <div className="mt-2 text-[10px] font-bold text-center text-[#B45309] bg-[#D4AF37]/15 border border-[#D4AF37]/30 rounded-lg py-1.5 px-2">
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
}
