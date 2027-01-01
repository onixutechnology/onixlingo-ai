'use client';
import apiClient, { getAuthToken } from '@/lib/apiClient';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy, ArrowRight, RotateCcw, Award, FileText,
  Star as Sparkles, Download, Calendar, CheckCircle2,
  AlertCircle, BookOpen, ChevronDown, Lock, Loader2, Image as ImageIcon
} from 'lucide-react';
import Cookies from 'js-cookie';
import confetti from 'canvas-confetti';
import { useUIStore } from '@/store/uiStore';
import { clearDashboardCache } from '@/lib/dashboardCache';
import { downloadCertificate, type CertificateExportFormat } from '@/lib/certificatePdf';
import { isCertificationLessonId } from '@/lib/certification';
import CertificateQrCode from './CertificateQrCode';

interface Props {
  xpEarned: number;
  accuracy: number;
  lessonId: string;
  lessonType: 'standard' | 'pro' | 'vocab';
  totalSteps: number;
  onRetry: () => void;
  onExit: () => void;
  answerHistory?: any[];
  completionMessage?: string;
  skipSave?: boolean;
  lessonTitle?: string;
  isCertificationExam?: boolean;
}

export default function LessonComplete({
  xpEarned,
  accuracy,
  lessonId,
  lessonType,
  totalSteps,
  onRetry,
  onExit,
  answerHistory = [],
  completionMessage,
  skipSave = false,
  lessonTitle,
  isCertificationExam = false,
}: Props) {
  const { mode, activeLanguage } = useUIStore();
  const isPro = mode === 'professional' || lessonType === 'pro' || lessonId.includes('mock');
  const isExamMock = lessonId.includes('mock') || lessonId.includes('listening') || lessonId.includes('reading');
  const hasCertificate = Boolean(isCertificationExam || isExamMock || isCertificationLessonId(lessonId));

  const [isSaving, setIsSaving] = useState(!skipSave);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string>('Estudiante OnixLingo');
  const [resolvedLessonTitle, setResolvedLessonTitle] = useState<string>(() => (lessonTitle || '').trim());
  const [activeTab, setActiveTab] = useState<'cert' | 'report' | 'review'>(() => (hasCertificate ? 'cert' : 'report'));
  const [certHash, setCertHash] = useState<string>('ONX-PENDIENTE');
  const [issuedDateStr, setIssuedDateStr] = useState<string>(() => new Date().toLocaleDateString());
  const [hasMoreReviewBelow, setHasMoreReviewBelow] = useState(false);
  const [downloadingFormat, setDownloadingFormat] = useState<CertificateExportFormat | null>(null);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const nameFetchedRef = useRef(false);
  const issuedTitleRef = useRef<string>('');
  const savedOnceRef = useRef(false);
  const reviewScrollRef = useRef<HTMLDivElement | null>(null);
  const downloadMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showDownloadMenu) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (downloadMenuRef.current && !downloadMenuRef.current.contains(event.target as Node)) {
        setShowDownloadMenu(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showDownloadMenu]);

  const checkReviewScroll = () => {
    const el = reviewScrollRef.current;
    if (!el) {
      setHasMoreReviewBelow(false);
      return;
    }
    setHasMoreReviewBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
  };

  useEffect(() => {
    if (activeTab !== 'review') return;
    const t = window.setTimeout(checkReviewScroll, 60);
    return () => window.clearTimeout(t);
  }, [activeTab, answerHistory.length]);

  const isSuccess = accuracy >= 50;
  const isSatisfactory = accuracy >= 70;

  // Cargar nombre de usuario real y generar hash único
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const formatCandidate = (raw?: string | null): string => {
      const clean = (raw || '').trim();
      if (!clean) return '';
      if (clean.includes(' ')) return clean;
      return clean
        .split(/[_-]/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    };

    let resolved = '';
    try {
      const cachedRaw = sessionStorage.getItem('onix_profile_cache');
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        resolved = formatCandidate(parsed?.profile?.full_name || parsed?.profile?.username);
      }
    } catch {
      // Ignorar cache corrupto
    }

    if (!resolved) {
      try {
        const authRaw = localStorage.getItem('titanium-auth');
        if (authRaw) {
          const parsed = JSON.parse(authRaw);
          resolved = formatCandidate(parsed?.state?.user?.full_name || parsed?.state?.user?.username);
        }
      } catch {
        // Ignorar storage inválido
      }
    }

    if (!resolved) {
      resolved = formatCandidate(localStorage.getItem('currentUser') || Cookies.get('user_username'));
    }

    if (!resolved) {
      try {
        const token = getAuthToken();
        if (token && token.includes('.')) {
          const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
          resolved = formatCandidate(payload?.full_name || payload?.name || payload?.sub);
        }
      } catch {
        // Ignorar token no decodificable
      }
    }

    if (resolved) setStudentName(resolved);

    const token = getAuthToken();
    if (token && !nameFetchedRef.current) {
      nameFetchedRef.current = true;
      apiClient
        .get('/users/me')
        .then((res) => {
          const me = res?.data;
          const authoritativeName = formatCandidate(me?.full_name || me?.username);
          if (authoritativeName) setStudentName(authoritativeName);
        })
        .catch(() => {
          // Mantener nombre local resuelto
        });
    }
  }, [studentName]);

  useEffect(() => {
    const executeSave = async () => {
      if (isSuccess) {
        const duration = 3500;
        const end = Date.now() + duration;
        const frame = () => {
          confetti({
            particleCount: 4,
            angle: 60,
            spread: 60,
            origin: { x: 0 },
            colors: isExamMock ? ['#d97706', '#f59e0b', '#fbbf24'] : ['#2563eb', '#10b981', '#f59e0b']
          });
          confetti({
            particleCount: 4,
            angle: 120,
            spread: 60,
            origin: { x: 1 },
            colors: isExamMock ? ['#d97706', '#f59e0b', '#fbbf24'] : ['#2563eb', '#10b981', '#f59e0b']
          });
          if (Date.now() < end) requestAnimationFrame(frame);
        };
        frame();
      }

      if (skipSave || savedOnceRef.current) {
        clearDashboardCache();
        setIsSaving(false);
        return;
      }

      const token = getAuthToken();
      if (!token) {
        setIsSaving(false);
        return;
      }

      savedOnceRef.current = true;
      try {
        let stars = 0;
        if (accuracy >= 90) stars = 3;
        else if (accuracy >= 70) stars = 2;
        else if (accuracy >= 50) stars = 1;

        const payload = {
          lesson_id: lessonId,
          lesson_type: lessonType,
          score: accuracy,
          current_step: totalSteps,
          total_steps: totalSteps,
          stars,
          language: activeLanguage
        };

        await apiClient.post('/progress/complete', payload);
        clearDashboardCache();
      } catch {
        savedOnceRef.current = false;
        setSaveError('No se pudo registrar tu puntaje en el servidor.');
      } finally {
        setTimeout(() => setIsSaving(false), 350);
      }
    };

    executeSave();
  }, []);

  // ============================================================================
  // ================= CALCULO DE ESCALAS REALES DE CERTIFICACIÓN ================
  // ============================================================================

  const getExamCalculations = () => {
    const isToeic = lessonId.includes('toeic');
    const isToefl = lessonId.includes('toefl');
    const isIelts = lessonId.includes('ielts');

    if (isToeic) {
      let listeningCorrect = 0, listeningTotal = 0;
      let readingCorrect = 0, readingTotal = 0;

      answerHistory.forEach(ans => {
        const isList = ans.type === 'listening_match' || ans.question?.toLowerCase().includes('listen') || ans.question?.toLowerCase().includes('audio') || (ans.id && ans.id.startsWith('T_L'));
        if (isList) {
          listeningTotal++;
          if (ans.isCorrect) listeningCorrect++;
        } else {
          readingTotal++;
          if (ans.isCorrect) readingCorrect++;
        }
      });

      const lAcc = listeningTotal > 0 ? (listeningCorrect / listeningTotal) : (accuracy / 100);
      const rAcc = readingTotal > 0 ? (readingCorrect / readingTotal) : (accuracy / 100);

      const listeningScore = Math.min(495, Math.max(5, Math.round(5 + lAcc * 490)));
      const readingScore = Math.min(495, Math.max(5, Math.round(5 + rAcc * 490)));
      const isListeningOnly = lessonId.includes('toeic_listening');
      const isReadingOnly = lessonId.includes('toeic_reading');

      if (isListeningOnly || isReadingOnly) {
        const sectionScore = isListeningOnly ? listeningScore : readingScore;
        let cefr = 'A1';
        let description = 'Principiante básico';
        if (sectionScore >= 445) { cefr = 'C1'; description = 'Usuario Profesional Avanzado'; }
        else if (sectionScore >= 385) { cefr = 'B2'; description = 'Usuario Independiente Avanzado'; }
        else if (sectionScore >= 275) { cefr = 'B1'; description = 'Usuario de Nivel Intermedio'; }
        else if (sectionScore >= 110) { cefr = 'A2'; description = 'Principiante con Habilidades Básicas'; }

        return {
          title: isListeningOnly ? 'TOEIC® Listening' : 'TOEIC® Reading',
          scoreLabel: isListeningOnly ? 'Puntaje Listening' : 'Puntaje Reading',
          score: `${sectionScore} / 495`,
          cefr,
          description,
          subscores: [
            {
              name: isListeningOnly ? 'Listening (Comprensión Auditiva)' : 'Reading (Comprensión Lectora)',
              val: `${sectionScore} / 495`
            },
            { name: 'Precisión Global', val: `${accuracy}%` }
          ]
        };
      }

      const totalScore = listeningScore + readingScore;

      let cefr = 'A1';
      let description = 'Principiante básico';
      if (totalScore >= 905) { cefr = 'C1'; description = 'Usuario Profesional Avanzado'; }
      else if (totalScore >= 785) { cefr = 'B2'; description = 'Usuario Independiente Avanzado'; }
      else if (totalScore >= 550) { cefr = 'B1'; description = 'Usuario de Nivel Intermedio'; }
      else if (totalScore >= 225) { cefr = 'A2'; description = 'Principiante con Habilidades Básicas'; }

      return {
        title: 'TOEIC® Listening & Reading',
        scoreLabel: 'Puntaje TOEIC®',
        score: `${totalScore} / 990`,
        cefr,
        description,
        subscores: [
          { name: 'Listening (Comprensión Auditiva)', val: `${listeningScore} / 495` },
          { name: 'Reading (Comprensión Lectora)', val: `${readingScore} / 495` }
        ]
      };
    } else if (isToefl) {
      const score = Math.min(120, Math.round((accuracy / 100) * 120));

      let cefr = 'A1';
      let description = 'Principiante';
      if (score >= 95) { cefr = 'C1'; description = 'Nivel Académico Avanzado'; }
      else if (score >= 72) { cefr = 'B2'; description = 'Nivel Universitario Independiente'; }
      else if (score >= 42) { cefr = 'B1'; description = 'Nivel Umbral / Transición'; }
      else if (score >= 32) { cefr = 'A2'; description = 'Plataforma Elemental'; }

      return {
        title: 'TOEFL® iBT Academic',
        scoreLabel: 'Score TOEFL® iBT',
        score: `${score} / 120`,
        cefr,
        description,
        subscores: [
          { name: 'Integrated Reading & Listening', val: `${Math.round(score * 0.6)} / 70` },
          { name: 'Integrated Writing & Structure', val: `${Math.round(score * 0.4)} / 50` }
        ]
      };
    } else if (isIelts) {
      const rawBand = (accuracy / 100) * 9;
      const band = Math.min(9.0, Math.round(rawBand * 2) / 2);

      let cefr = 'A1';
      let description = 'Non-User';
      if (band >= 7.5) { cefr = 'C1/C2'; description = 'Expert Academic User'; }
      else if (band >= 6.0) { cefr = 'B2'; description = 'Competent / Independent User'; }
      else if (band >= 5.0) { cefr = 'B1'; description = 'Modest English Speaker'; }
      else if (band >= 4.0) { cefr = 'A2'; description = 'Limited User'; }

      return {
        title: 'IELTS® Academic Indicator',
        scoreLabel: 'Band Score IELTS®',
        score: `Band ${band.toFixed(1)}`,
        cefr,
        description,
        subscores: [
          { name: 'Academic Core Comprehension', val: `Band ${band.toFixed(1)}` },
          { name: 'Structural Cohesion Rank', val: `Nivel ${cefr}` }
        ]
      };
    }

    return {
      title: resolvedLessonTitle || (isPro ? 'Evaluación Ejecutiva OnixLingo' : 'Módulo Completado OnixLingo'),
      scoreLabel: 'Precisión General',
      score: `${accuracy}%`,
      cefr: accuracy >= 90 ? 'C1' : accuracy >= 70 ? 'B2' : accuracy >= 50 ? 'B1' : 'A2',
      description: 'Módulo de Entrenamiento Completado',
      subscores: [
        { name: 'Precisión Global', val: `${accuracy}%` },
        { name: 'XP Acumulado', val: `+${xpEarned} XP` }
      ]
    };
  };

  const examData = getExamCalculations();

  // ============================================================================
  // ================= GENERACIÓN DE ANALÍTICA Y ÁREAS DE MEJORA ================
  // ============================================================================

  const getPerformanceAnalytics = () => {
    if (answerHistory.length === 0) {
      return {
        strengths: ['Comprensión general de la lección', 'Agilidad de respuesta'],
        weaknesses: ['Refuerzo de vocabulario clave', 'Precisión en estructuras formales'],
        tips: isExamMock
          ? 'Te recomendamos repetir el simulador para familiarizarte con el formato oficial del examen.'
          : 'Te recomendamos repasar tus palabras guardadas en la Libreta y avanzar a la siguiente lección.'
      };
    }

    const strengths: string[] = [];
    const weaknesses: string[] = [];
    let tips = '';

    const incorrects = answerHistory.filter(a => !a.isCorrect);
    const corrects = answerHistory.filter(a => a.isCorrect);

    if (lessonId.includes('toeic')) {
      const failedL1 = incorrects.some(a => a.question?.includes('PHOTOGRAPHS') || a.id === 'T_L1');
      const failedL3 = incorrects.some(a => a.question?.includes('CONVERSATIONS') || a.id === 'T_L3' || a.id === 'T_L4');
      const failedL5 = incorrects.some(a => a.question?.includes('TALKS') || a.id === 'T_L5');
      const failedR5 = incorrects.some(a => a.question?.includes('INCOMPLETE SENTENCES') || a.id?.startsWith('T_R5'));
      const failedR7 = incorrects.some(a => a.question?.includes('MEMORANDUM') || a.id?.startsWith('T_R7'));

      if (!failedL1) strengths.push('Descripción de Fotos (TOEIC Part 1)');
      else weaknesses.push('Descripción de Fotografías (Confusión en verbos de acción)');

      if (!failedL3 && !failedL5) strengths.push('Comprensión de Diálogos & Monólogos (Parts 3/4)');
      else weaknesses.push('Comprensión de Diálogos y Anuncios Rápidos');

      if (!failedR5) strengths.push('Gramática en Oraciones Incompletas (Part 5)');
      else weaknesses.push('Estructura Gramatical (Colocaciones, adjetivos y adverbios)');

      if (!failedR7) strengths.push('Análisis de Memorandos Corporativos (Part 7)');
      else weaknesses.push('Lectura Rápida de Memorandos (Localización de datos)');

      tips = weaknesses.length === 0
        ? '¡Felicidades! Tienes un dominio sólido de la estructura corporativa. Te sugerimos probar el siguiente nivel.'
        : 'Foco de estudio: Trabaja en tus áreas débiles de lectura y descarte rápido en comprensión auditiva.';
    } else if (lessonId.includes('toefl')) {
      const failedReading = incorrects.some(a => a.question?.includes('Origin of Earth') || a.id?.startsWith('TF_R'));
      const failedListening = incorrects.some(a => a.question?.includes('LECTURE') || a.id?.startsWith('TF_L'));
      const failedWriting = incorrects.some(a => a.id?.startsWith('TF_W'));

      if (!failedReading) strengths.push('Lectura Académica de Alta Densidad');
      else weaknesses.push('Comprensión de Textos Científicos (Vocabulario en contexto)');

      if (!failedListening) strengths.push('Síntesis de Clases Magistrales');
      else weaknesses.push('Escucha Activa en Conferencias Académicas');

      if (!failedWriting) strengths.push('Redacción de Tesis y Cohesión de Textos');
      else weaknesses.push('Uso de Conectores Formales de Contraste y Causa');

      tips = weaknesses.length === 0
        ? 'Excelente perfil académico. Tu interpretación de textos universitarios es sólida.'
        : 'Recomendación: Practica estructurar oraciones utilizando conectores subordinados formales.';
    } else {
      if (corrects.length > 0) {
        strengths.push(`${corrects.length} de ${answerHistory.length} preguntas respondidas correctamente`);
      }
      if (accuracy >= 70) {
        strengths.push('Buen manejo del contexto y tono de la lección');
      } else if (corrects.length === 0) {
        strengths.push('Completaste toda la secuencia de práctica');
      }

      if (incorrects.length > 0) {
        weaknesses.push(`${incorrects.length} ${incorrects.length === 1 ? 'pregunta requiere' : 'preguntas requieren'} repaso en la pestaña Revisión`);
      }
      if (accuracy < 80) {
        weaknesses.push('Refuerza las expresiones clave antes de avanzar al siguiente módulo');
      }

      tips = weaknesses.length === 0
        ? (isExamMock
          ? '¡Impecable! Estás listo para presentarte al examen de certificación.'
          : '¡Impecable! Tienes un dominio sobresaliente de esta lección. Puedes avanzar a la siguiente.')
        : 'Revisa las preguntas falladas en la pestaña Revisión y guarda los términos clave en tu Libreta.';
    }

    return {
      strengths: strengths.slice(0, 3),
      weaknesses: weaknesses.slice(0, 3),
      tips
    };
  };

  const analytics = getPerformanceAnalytics();
  const canDownloadPdf = accuracy >= 80;

  // Resolver el título exacto de la lección concluida
  useEffect(() => {
    if (lessonTitle && lessonTitle.trim()) {
      setResolvedLessonTitle(lessonTitle.trim());
      return;
    }
    if (!lessonId || resolvedLessonTitle) return;

    const endpoint =
      lessonType === 'vocab' || lessonId.includes('_mod_')
        ? `/voclessons/${encodeURIComponent(lessonId)}`
        : `/lessons/${encodeURIComponent(lessonId)}`;

    apiClient
      .get(endpoint, { params: { lang: activeLanguage || 'en' } })
      .then((res) => {
        const fetchedTitle = (res?.data?.title || '').trim();
        if (fetchedTitle) setResolvedLessonTitle(fetchedTitle);
      })
      .catch(() => {
        // Conservar título por defecto si no responde
      });
  }, [lessonId, lessonType, activeLanguage, lessonTitle, resolvedLessonTitle]);

  // Emitir/recuperar folio permanente verificable en el backend (SOLO exámenes de certificación)
  useEffect(() => {
    if (!hasCertificate || typeof window === 'undefined') return;
    const isAlreadyIssuedWithSameTitle =
      certHash !== 'ONX-PENDIENTE' &&
      !certHash.startsWith('ONIX-') &&
      issuedTitleRef.current === examData.title;
    if (isAlreadyIssuedWithSameTitle) {
      return;
    }
    const token = getAuthToken();
    if (!token) return;

    issuedTitleRef.current = examData.title;
    apiClient
      .post('/certificates/issue', {
        lesson_id: lessonId,
        lesson_type: lessonType,
        language: activeLanguage || 'en',
        title: examData.title,
        score: accuracy,
        score_label: examData.scoreLabel,
        score_display: examData.score,
        cefr_level: examData.cefr,
        xp_earned: xpEarned,
      })
      .then((res) => {
        const d = res?.data;
        if (d?.folio) setCertHash(d.folio);
        if (d?.student_name) setStudentName(d.student_name);
        if (d?.issued_at) setIssuedDateStr(new Date(d.issued_at).toLocaleDateString());
      })
      .catch(() => {
        issuedTitleRef.current = '';
      });
  }, [hasCertificate, lessonId, lessonType, activeLanguage, accuracy, xpEarned, examData.title, examData.scoreLabel, examData.score, examData.cefr, certHash]);

  const folioVerifyUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/verify/${encodeURIComponent(certHash)}`
      : `https://onixlingo.onixu.company/verify/${encodeURIComponent(certHash)}`;

  const achievementPhrase =
    accuracy >= 95
      ? 'por haber acreditado con distinción académica las competencias evaluadas en'
      : accuracy >= 85
        ? 'por haber acreditado con desempeño sobresaliente las competencias evaluadas en'
        : isSatisfactory
          ? 'por haber acreditado con dominio satisfactorio las competencias evaluadas en'
          : isSuccess
            ? 'por haber completado con desempeño suficiente la evaluación de'
            : 'por haber participado en la evaluación diagnóstica de';

  const handleDownload = async (format: CertificateExportFormat) => {
    if (!canDownloadPdf || downloadingFormat) return;
    setShowDownloadMenu(false);
    setDownloadingFormat(format);
    try {
      await downloadCertificate(
        {
          studentName,
          title: examData.title,
          subtitleLabel: isExamMock ? 'Certificate of Achievement' : 'Certificado de Competencia',
          achievementPhrase,
          scoreLabel: examData.scoreLabel,
          score: examData.score,
          cefr: examData.cefr,
          xpEarned,
          issuedDate: issuedDateStr,
          certHash,
          verifyUrl: folioVerifyUrl,
        },
        format
      );
    } catch (err) {
      console.error('Error exportando certificado:', err);
    } finally {
      setDownloadingFormat(null);
    }
  };

  const retryLabel = isExamMock ? 'Repetir simulador' : 'Repetir lección';
  const hasReview = Boolean(answerHistory && answerHistory.length > 0);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm">
      <div className="min-h-full flex items-start sm:items-center justify-center px-2.5 pt-3 pb-24 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden text-black"
        >
          {/* CABECERA COMPACTA CON MÉTRICAS CLAVE */}
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-gradient-to-r from-amber-50/80 via-white to-blue-50/60 border-b border-slate-200">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${isSuccess
                  ? 'bg-amber-100 border-amber-300 text-amber-800'
                  : 'bg-rose-100 border-rose-300 text-rose-700'
                  }`}>
                  {isSuccess ? <Trophy size={18} /> : <AlertCircle size={18} />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-md border ${
                      accuracy >= 85
                        ? 'bg-emerald-50 border-emerald-300 text-black'
                        : isSatisfactory
                          ? 'bg-blue-50 border-blue-200 text-black'
                          : isSuccess
                            ? 'bg-amber-50 border-amber-300 text-black'
                            : 'bg-rose-50 border-rose-200 text-black'
                    }`}>
                      {accuracy >= 95
                        ? 'Excelencia'
                        : accuracy >= 85
                          ? 'Sobresaliente'
                          : isSatisfactory
                            ? 'Satisfactorio'
                            : isSuccess
                              ? 'Suficiente'
                              : 'Participación'}
                    </span>
                    {hasCertificate && (
                      <span className="text-[10px] font-bold font-mono text-black truncate">
                        {certHash}
                      </span>
                    )}
                  </div>
                  <h2 className="text-[15px] sm:text-[17px] font-black text-black leading-tight break-words mt-0.5">
                    {isSatisfactory
                      ? `¡Felicidades, ${studentName}!`
                      : isSuccess
                        ? `¡Buen intento, ${studentName}!`
                        : `¡Sigue adelante, ${studentName}!`}
                  </h2>
                </div>
              </div>

              {isSaving && (
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-1 rounded-lg shrink-0">
                  Guardando...
                </span>
              )}
            </div>

            {/* KPIs EN UNA SOLA FILA */}
            <div className="grid grid-cols-3 gap-2 mt-3">
              <div className="rounded-xl bg-white border border-slate-200 px-2.5 py-2 shadow-2xs">
                <span className="text-[9.5px] font-black uppercase tracking-wider text-black block">
                  Precisión
                </span>
                <div className="flex items-baseline justify-between gap-1 mt-0.5">
                  <span className={`text-[15px] sm:text-[17px] font-black font-mono ${isSuccess ? 'text-emerald-700' : 'text-rose-700'
                    }`}>
                    {accuracy}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1">
                  <div
                    className={`h-full rounded-full ${isSuccess ? 'bg-emerald-600' : 'bg-rose-600'}`}
                    style={{ width: `${Math.min(100, Math.max(4, accuracy))}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 px-2.5 py-2 shadow-2xs">
                <span className="text-[9.5px] font-black uppercase tracking-wider text-black block">
                  XP Ganado
                </span>
                <span className="text-[15px] sm:text-[17px] font-black font-mono text-amber-800 block mt-0.5">
                  +{xpEarned} XP
                </span>
                <span className="text-[9px] font-semibold text-black block">
                  Experiencia real
                </span>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 px-2.5 py-2 shadow-2xs">
                <span className="text-[9.5px] font-black uppercase tracking-wider text-black block">
                  Nivel MCER
                </span>
                <span className="text-[15px] sm:text-[17px] font-black font-mono text-black block mt-0.5">
                  {examData.cefr}
                </span>
                <span className="text-[9px] font-semibold text-black block truncate">
                  {examData.score}
                </span>
              </div>
            </div>

            {/* BARRA DE PESTAÑAS SEGMENTADA */}
            {(hasCertificate || hasReview) && (
              <div className={`grid gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200/80 mt-2.5 ${
                hasCertificate && hasReview ? 'grid-cols-3' : (hasCertificate || hasReview) ? 'grid-cols-2' : 'grid-cols-1'
              }`}>
                {hasCertificate && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('cert')}
                    className={`py-1 px-1.5 rounded-lg text-[9.5px] sm:text-[10px] font-black transition-all flex items-center justify-center gap-1 ${activeTab === 'cert'
                      ? 'bg-white text-black shadow-xs border border-slate-200'
                      : 'text-black/80 hover:text-black'
                      }`}
                  >
                    <Award size={11} className="text-amber-700 shrink-0" />
                    <span>Certificado</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setActiveTab('report')}
                  className={`py-1 px-1.5 rounded-lg text-[9.5px] sm:text-[10px] font-black transition-all flex items-center justify-center gap-1 ${activeTab === 'report'
                    ? 'bg-white text-black shadow-xs border border-slate-200'
                    : 'text-black/80 hover:text-black'
                    }`}
                >
                  <FileText size={11} className="text-blue-700 shrink-0" />
                  <span>Reporte</span>
                </button>

                {hasReview && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('review')}
                    className={`py-1 px-1.5 rounded-lg text-[9.5px] sm:text-[10px] font-black transition-all flex items-center justify-center gap-1 ${activeTab === 'review'
                      ? 'bg-white text-black shadow-xs border border-slate-200'
                      : 'text-black/80 hover:text-black'
                      }`}
                  >
                    <BookOpen size={11} className="text-emerald-700 shrink-0" />
                    <span>Revisión ({answerHistory.length})</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* CUERPO PRINCIPAL */}
          <div className="p-3.5 sm:p-5 space-y-4">
            <AnimatePresence mode="wait">
              {/* PESTAÑA 1: CERTIFICADO / CREDENCIAL (SOLO EN EXÁMENES DE CERTIFICACIÓN) */}
              {hasCertificate && activeTab === 'cert' && (
                <motion.div
                  key="cert-view"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 border border-amber-300 text-amber-800 shrink-0">
                        <Award size={12} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[12px] sm:text-[13px] font-black uppercase tracking-wide text-black leading-tight truncate">
                          Credencial Académica
                        </h3>
                        <p className="text-[9.5px] font-medium text-black leading-tight truncate">
                          Diploma emitido y validado por OnixLingo
                        </p>
                      </div>
                    </div>
                    {canDownloadPdf ? (
                      <div ref={downloadMenuRef} className="relative shrink-0">
                        <button
                          type="button"
                          onClick={() => setShowDownloadMenu(prev => !prev)}
                          disabled={!!downloadingFormat}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-400 text-amber-950 text-[10px] font-black uppercase tracking-wider transition-colors shadow-2xs whitespace-nowrap disabled:opacity-60"
                          title="Elegir formato de descarga"
                        >
                          {downloadingFormat ? (
                            <Loader2 size={12} className="text-amber-800 animate-spin" />
                          ) : (
                            <Download size={12} className="text-amber-800" />
                          )}
                          <span>{downloadingFormat ? 'Generando...' : 'Descargar'}</span>
                          <ChevronDown size={11} className={`text-amber-800 transition-transform ${showDownloadMenu ? 'rotate-180' : ''}`} />
                        </button>

                        {showDownloadMenu && !downloadingFormat && (
                          <div className="absolute right-0 mt-1.5 w-44 rounded-xl bg-white border border-amber-300 shadow-xl p-1.5 z-30 space-y-1">
                            <button
                              type="button"
                              onClick={() => handleDownload('png')}
                              className="w-full px-2.5 py-1.5 rounded-lg hover:bg-amber-50 text-left flex items-center gap-2 text-[11px] font-bold text-black transition-colors"
                            >
                              <ImageIcon size={13} className="text-amber-700 shrink-0" />
                              <span>Imagen (PNG)</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownload('pdf')}
                              className="w-full px-2.5 py-1.5 rounded-lg hover:bg-amber-50 text-left flex items-center gap-2 text-[11px] font-bold text-black transition-colors"
                            >
                              <FileText size={13} className="text-rose-700 shrink-0" />
                              <span>Documento PDF</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 border border-slate-300 text-black text-[9.5px] font-black uppercase tracking-wider cursor-not-allowed shrink-0 whitespace-nowrap"
                        title="Necesitas al menos 80 puntos de precisión para descargar"
                      >
                        <Lock size={11} className="text-black" />
                        <span>Mín. 80%</span>
                      </button>
                    )}
                  </div>

                  {/* DIPLOMA PREMIUM RECTANGULAR (ESQUINAS CUADRADAS 90°) */}
                  <div className="w-[96%] mx-auto relative rounded-none p-[3px] bg-gradient-to-br from-[#D4AF37] via-[#9A7400] to-[#EAB308] shadow-lg overflow-hidden">
                    <div
                      className="relative rounded-none bg-[#FFFDF7] overflow-hidden"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.12), transparent 60%), repeating-linear-gradient(45deg, rgba(180, 134, 11, 0.025) 0px, rgba(180, 134, 11, 0.025) 1px, transparent 1px, transparent 10px)',
                      }}
                    >
                      {/* Banda superior ejecutiva clara (sin recortes en móvil ni escritorio) */}
                      <div className="bg-gradient-to-r from-amber-100/95 via-[#FFF6D6] to-amber-100/95 px-2.5 sm:px-3.5 py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 border-b-2 border-[#D4AF37]/80">
                        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                          <img
                            src="/onixlingo-logo.png?v=2"
                            alt="OnixLingo"
                            className="w-5 h-5 sm:w-7 sm:h-7 object-contain shrink-0"
                          />
                          <div className="min-w-0 leading-tight">
                            <p className="text-[7.5px] sm:text-[9px] font-black tracking-[0.06em] sm:tracking-[0.18em] uppercase text-[#7A5900] whitespace-nowrap">
                              ONIXLINGO ACADEMIC BOARD
                            </p>
                            <p className="text-[6.5px] sm:text-[8px] font-mono font-bold text-black whitespace-nowrap">
                              CONSTANCIA DE EVALUACIÓN
                            </p>
                          </div>
                        </div>
                        <span className="text-[7.5px] sm:text-[8.5px] font-mono font-black px-1.5 sm:px-2 py-0.5 rounded-none bg-white border border-amber-400 text-black shrink-0 whitespace-nowrap">
                          {certHash}
                        </span>
                      </div>

                      {/* Marco interno con esquineros dorados */}
                      <div className="relative m-2.5 sm:m-3 border border-[#B8860B]/45 rounded-none px-3 py-3.5 sm:px-5 sm:py-4 text-center">
                        {/* Esquineros ornamentales */}
                        <span className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#B8860B]" />
                        <span className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#B8860B]" />
                        <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#B8860B]" />
                        <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#B8860B]" />

                        {/* Marca de agua central con logo oficial OnixLingo */}
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <img
                            src="/onixlingo-logo.png?v=2"
                            alt=""
                            aria-hidden="true"
                            className="w-40 h-40 sm:w-48 sm:h-48 object-contain opacity-[0.07] select-none"
                          />
                        </div>

                        <div className="relative z-10 space-y-2">
                          <div className="flex items-center justify-center gap-2">
                            <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#B8860B]" />
                            <span className="text-[9px] font-black tracking-[0.24em] uppercase text-[#8A6500]">
                              {isExamMock ? 'Certificate of Achievement' : 'Certificado de Competencia'}
                            </span>
                            <span className="h-px w-7 bg-gradient-to-l from-transparent to-[#B8860B]" />
                          </div>

                          <p className="text-[10.5px] font-serif italic text-black">
                            Se otorga el presente reconocimiento oficial a
                          </p>

                          <div className="py-1 px-1">
                            <h4
                              className={`font-black text-black font-serif tracking-wide leading-tight break-words ${
                                studentName.length > 38
                                  ? 'text-[13.5px] sm:text-[17px]'
                                  : studentName.length > 24
                                    ? 'text-[16px] sm:text-[20px]'
                                    : 'text-[19px] sm:text-[23px]'
                              }`}
                            >
                              {studentName}
                            </h4>
                            <div className="mt-1.5 mx-auto max-w-xs flex items-center gap-2">
                              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B8860B]/70 to-[#B8860B]" />
                              <span className="text-[8.5px] text-[#9A7400]">◆</span>
                              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B8860B]/70 to-[#B8860B]" />
                            </div>
                          </div>

                          <p className="text-[10.5px] text-black max-w-md mx-auto leading-snug">
                            {achievementPhrase}
                          </p>

                          <div className="inline-block max-w-full px-3 py-1.5 rounded-none bg-gradient-to-r from-amber-100/80 via-[#FFF6D6] to-amber-100/80 border border-[#D4AF37]/60 shadow-2xs">
                            <h5 className="text-[11.5px] sm:text-[13.5px] font-black text-black uppercase tracking-wider break-words">
                              {examData.title}
                            </h5>
                          </div>

                          {/* Bloque grabado de resultados (~15% más grande en rango/mérito y letras negras) */}
                          <div className="grid grid-cols-3 gap-1 sm:gap-1.5 max-w-[345px] sm:max-w-[400px] mx-auto pt-0.5">
                            <div className="rounded-none bg-white/95 border border-[#D4AF37]/50 px-1.5 py-1.5 shadow-2xs">
                              <span className="text-[8px] text-black uppercase tracking-wider font-black block leading-tight">
                                {examData.scoreLabel}
                              </span>
                              <span className="text-[14.5px] sm:text-[15.5px] font-black text-[#8A6500] font-mono leading-tight block mt-0.5">
                                {examData.score}
                              </span>
                            </div>
                            <div className="rounded-none bg-white/95 border border-[#D4AF37]/50 px-1.5 py-1.5 shadow-2xs">
                              <span className="text-[8px] sm:text-[8.5px] text-black uppercase tracking-wider font-black block leading-tight">
                                Rango MCER
                              </span>
                              <span className="text-[14.5px] sm:text-[16px] font-black text-black font-mono leading-tight block mt-0.5">
                                {examData.cefr}
                              </span>
                            </div>
                            <div className="rounded-none bg-white/95 border border-[#D4AF37]/50 px-1.5 py-1.5 shadow-2xs">
                              <span className="text-[8px] sm:text-[8.5px] text-black uppercase tracking-wider font-black block leading-tight">
                                Mérito XP
                              </span>
                              <span className="text-[14.5px] sm:text-[16px] font-black text-emerald-800 font-mono leading-tight block mt-0.5">
                                +{xpEarned}
                              </span>
                            </div>
                          </div>

                          {/* Pie organizado: QR + Fecha + Folio completo a la izquierda | Sello oficial a la derecha */}
                          <div className="mt-2.5 pt-2.5 border-t border-[#B8860B]/30 flex items-center justify-between gap-2.5 text-left">
                            <div className="flex items-center gap-2.5 min-w-0 flex-1">
                              <a
                                href={folioVerifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Verificar autenticidad de este folio"
                                className="shrink-0 hover:opacity-90 transition-opacity"
                              >
                                <CertificateQrCode value={folioVerifyUrl} size={48} />
                              </a>
                              <div className="space-y-0.5 min-w-0">
                                <span className="text-[7px] font-black uppercase tracking-wider text-black block">
                                  Fecha de Emisión
                                </span>
                                <span className="inline-flex items-center gap-1 text-[9.5px] font-mono font-bold text-black">
                                  <Calendar size={9} className="text-[#9A7400]" />
                                  {issuedDateStr}
                                </span>
                                <span className="block text-[7.5px] font-mono font-bold text-black break-all">
                                  Folio: {certHash}
                                </span>
                                <a
                                  href={folioVerifyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-block text-[7px] font-black uppercase tracking-wider text-[#8A6500] hover:underline"
                                >
                                  Verificar QR ↗
                                </a>
                              </div>
                            </div>

                            {/* Sello dorado oficial a la derecha */}
                            <div className="shrink-0 flex items-center gap-2">
                              <div className="hidden sm:block text-right">
                                <span className="block text-[7px] font-black uppercase tracking-wider text-black">
                                  Registro Digital
                                </span>
                                <span className="block text-[6.5px] font-mono text-black">
                                  OnixLingo Oficial
                                </span>
                              </div>
                              <div className="-rotate-6 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-dashed border-[#B8860B] bg-gradient-to-br from-amber-100 to-amber-200/70 flex items-center justify-center shadow-xs">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#9A7400]/70 flex flex-col items-center justify-center text-center">
                                  <Award size={10} className="text-[#8A6500]" />
                                  <span className="text-[5px] font-black uppercase tracking-tighter text-[#7A5900] leading-none mt-0.5">
                                    VERIFICADO
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {!isSuccess && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-start gap-2.5 text-rose-950">
                      <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                      <div className="text-[11.5px]">
                        <p className="font-black">Módulo por reforzar (&lt; 50%)</p>
                        <p className="text-black mt-0.5">
                          Necesitas al menos 50% de precisión para emitir la credencial oficial de esta lección.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* PESTAÑA 2: REPORTE Y ASESOR (~20% MÁS COMPACTO) */}
              {activeTab === 'report' && (
                <motion.div
                  key="report-view"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-[96%] mx-auto space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-lg bg-blue-100 border border-blue-300 text-blue-800 shrink-0">
                      <FileText size={11} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[11px] sm:text-[12px] font-black uppercase tracking-wide text-black leading-tight truncate">
                        Reporte de Desempeño
                      </h3>
                      <p className="text-[8.5px] font-medium text-black leading-tight truncate">
                        Análisis detallado de resultados y recomendaciones
                      </p>
                    </div>
                  </div>

                  {completionMessage && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2">
                      <p className="text-[10.5px] font-bold text-emerald-950 text-center">
                        &ldquo;{completionMessage}&rdquo;
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    {examData.subscores.map((sub, idx) => (
                      <div key={idx} className="rounded-xl bg-slate-50 border border-slate-200 p-2 sm:p-2.5">
                        <span className="text-[8.5px] sm:text-[9px] uppercase tracking-wider font-bold text-black block truncate">
                          {sub.name}
                        </span>
                        <span className="text-[14.5px] sm:text-[16px] font-black text-amber-800 font-mono block mt-0.5">
                          {sub.val}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="rounded-xl bg-emerald-50/75 border border-emerald-200 p-2 sm:p-2.5 space-y-1.5">
                      <h4 className="text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider text-emerald-900 flex items-center gap-1">
                        <CheckCircle2 size={12} className="text-emerald-700 shrink-0" /> Fortalezas
                      </h4>
                      <ul className="space-y-1">
                        {analytics.strengths.map((str, i) => (
                          <li key={i} className="text-[10.5px] sm:text-[11px] font-semibold text-black flex items-start gap-1 leading-snug">
                            <span className="text-emerald-700 font-black">•</span>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-rose-50/75 border border-rose-200 p-2 sm:p-2.5 space-y-1.5">
                      <h4 className="text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider text-rose-900 flex items-center gap-1">
                        <AlertCircle size={12} className="text-rose-700 shrink-0" /> Áreas a reforzar
                      </h4>
                      <ul className="space-y-1">
                        {analytics.weaknesses.length > 0 ? (
                          analytics.weaknesses.map((weak, i) => (
                            <li key={i} className="text-[10.5px] sm:text-[11px] font-semibold text-black flex items-start gap-1 leading-snug">
                              <span className="text-rose-700 font-black">•</span>
                              <span>{weak}</span>
                            </li>
                          ))
                        ) : (
                          <li className="text-[10.5px] sm:text-[11px] font-semibold text-emerald-950 flex items-start gap-1 leading-snug">
                            <Sparkles size={12} className="text-emerald-700 shrink-0 mt-0.5" />
                            <span>¡Excelente desempeño sin áreas críticas pendientes!</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-2 sm:p-2.5">
                    <h4 className="text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider text-amber-900 flex items-center gap-1 mb-0.5">
                      <Sparkles size={12} className="text-amber-700 shrink-0" /> Recomendación OnixLingo
                    </h4>
                    <p className="text-[10.5px] sm:text-[11px] font-medium text-black leading-snug">
                      {analytics.tips}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* PESTAÑA 3: REVISIÓN DETALLADA (~20% MÁS COMPACTO) */}
              {activeTab === 'review' && (
                <motion.div
                  key="review-view"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="w-[96%] mx-auto h-[310px] sm:h-[335px] flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-800 shrink-0">
                        <BookOpen size={11} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[11px] sm:text-[12px] font-black uppercase tracking-wide text-black leading-tight truncate">
                          Revisión Detallada
                        </h3>
                        <p className="text-[8.5px] font-medium text-black leading-tight truncate">
                          Historial completo de respuestas y explicaciones
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] font-black font-mono px-1.5 py-0.5 rounded-lg bg-slate-100 border border-slate-200 text-black shrink-0">
                      {answerHistory.length} preguntas
                    </span>
                  </div>

                  <div className="relative flex-1 min-h-0 flex flex-col">
                    <div
                      ref={reviewScrollRef}
                      onScroll={checkReviewScroll}
                      style={{ scrollbarWidth: 'thin', scrollbarColor: '#f59e0b #e2e8f0' }}
                      className="flex-1 min-h-0 overflow-y-scroll pr-2 pb-6 space-y-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-slate-200/85 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-amber-500 hover:[&::-webkit-scrollbar-thumb]:bg-amber-600 [&::-webkit-scrollbar-thumb]:rounded-full"
                    >
                      {answerHistory.map((ans, idx) => (
                        <div
                          key={idx}
                          className={`p-2.5 rounded-xl border space-y-1.5 ${ans.isCorrect
                            ? 'bg-emerald-50/55 border-emerald-200'
                            : 'bg-rose-50/55 border-rose-200'
                            }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] sm:text-[9.5px] font-black uppercase tracking-wider font-mono text-black">
                              Pregunta {idx + 1}
                            </span>
                            <span className={`text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-md border ${ans.isCorrect
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : 'bg-rose-100 text-rose-900 border-rose-300'
                              }`}>
                              {ans.isCorrect ? 'Correcta' : 'Incorrecta'}
                            </span>
                          </div>

                          <p className="text-[11px] sm:text-[12px] font-black text-black leading-snug">
                            {ans.question}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10px] sm:text-[10.5px]">
                            <div className="bg-white border border-slate-200 p-2 rounded-lg">
                              <span className="text-black block text-[8.5px] uppercase tracking-wider font-black mb-0.5">
                                Tu respuesta:
                              </span>
                              <span className={`${ans.isCorrect ? 'text-emerald-800' : 'text-rose-800'} font-bold leading-snug block`}>
                                {ans.answer || '(Sin respuesta)'}
                              </span>
                            </div>
                            {!ans.isCorrect && (
                              <div className="bg-white border border-emerald-200 p-2 rounded-lg">
                                <span className="text-black block text-[8.5px] uppercase tracking-wider font-black mb-0.5">
                                  Respuesta correcta:
                                </span>
                                <span className="text-emerald-800 font-bold leading-snug block">
                                  {ans.correctAnswer}
                                </span>
                              </div>
                            )}
                          </div>

                          {ans.explanation && (
                            <div className="p-2 bg-white border border-slate-200 text-[10px] sm:text-[10.5px] leading-snug text-black rounded-lg">
                              <span className="font-black text-[8.5px] uppercase tracking-wider text-blue-700 block mb-0.5">
                                Explicación:
                              </span>
                              {ans.explanation}
                            </div>
                          )}
                        </div>
                      ))}
                      {answerHistory.length === 0 && (
                        <p className="text-[11px] text-black text-center py-6">
                          No hay respuestas registradas para revisar.
                        </p>
                      )}
                    </div>

                    {hasMoreReviewBelow && (
                      <div className="pointer-events-none absolute bottom-0 left-0 right-2.5 h-11 bg-gradient-to-t from-white via-white/90 to-transparent flex items-end justify-center pb-1">
                        <button
                          type="button"
                          onClick={() => reviewScrollRef.current?.scrollBy({ top: 150, behavior: 'smooth' })}
                          className="pointer-events-auto inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 hover:bg-amber-200 border border-amber-400 text-amber-950 text-[9px] font-black uppercase tracking-wider shadow-xs transition-colors"
                        >
                          <span>Desliza para ver más</span>
                          <ChevronDown size={11} className="animate-bounce" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {saveError && (
              <div className="text-[10.5px] font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5">
                ⚠️ {saveError}
              </div>
            )}

            {/* BOTONES DE ACCIÓN (una vez aprobada la lección no se repite; simulador o reprobada conservan su acción) */}
            <div className={`grid grid-cols-1 ${!isSuccess || isExamMock ? 'sm:grid-cols-2' : ''} gap-2 pt-2 border-t border-slate-200`}>
              {isSuccess ? (
                <button
                  type="button"
                  onClick={onExit}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black font-black text-[11.5px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <span>Salir al panel principal</span>
                  <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRetry}
                  className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-[11.5px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <RotateCcw size={14} />
                  <span>Reintentar módulo</span>
                </button>
              )}

              {isSuccess && isExamMock && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-black font-black text-[11.5px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  <RotateCcw size={13} />
                  <span>{retryLabel}</span>
                </button>
              )}

              {!isSuccess && (
                <button
                  type="button"
                  onClick={onExit}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-black font-black text-[11.5px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  <span>{isExamMock ? 'Abandonar examen' : 'Salir al panel principal'}</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
