'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { 
  Award, Lock, Flame, BookOpen, Swords, ArrowLeft, Calendar, Zap, 
  Trophy, User, Mail, Phone, Globe, Shield, Copy, Check, Save, LogOut,
  Eye, EyeOff, X, Star as Sparkles, CreditCard, CheckCircle2, Briefcase,
  Activity, Clock, MapPin, Star, ChevronUp, ChevronDown, BarChart2, TrendingUp,
  Percent
} from 'lucide-react';
import apiClient, { performFullLogout } from '@/lib/apiClient';
import { fetchDashboardDataCached } from '@/lib/dashboardCache';
import { useAuthStore } from '@/store/useAuthStore';
import { getRegisteredWords, WORD_ACHIEVEMENTS, type RegisteredWord } from '@/lib/wordRegistry';
import { motion, AnimatePresence } from 'framer-motion';
import Cookies from 'js-cookie';
import { BrandLogo } from '@/components/BrandLogo';
const UpgradeModal = dynamic(() => import('@/components/pro/UpgradeModal').then(m => m.UpgradeModal), { ssr: false });
import PushNotificationManager from '../components/PushNotificationManager';

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [completedLessons, setCompletedLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'security'>('info');

  // Control del modal de historial y racha
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [historyTab, setHistoryTab] = useState<'xp' | 'streak'>('xp');
  const [visibleCount, setVisibleCount] = useState(16);
  const [trophiesOpen, setTrophiesOpen] = useState(false);
  const [wordLogOpen, setWordLogOpen] = useState(false);
  const [wordLangFilter, setWordLangFilter] = useState<'all' | 'en' | 'fr' | 'zh'>('all');
  const [registeredWords, setRegisteredWords] = useState<RegisteredWord[]>([]);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(true);
  const [activityOpen, setActivityOpen] = useState(false);
  const [identityOpen, setIdentityOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [referralOpen, setReferralOpen] = useState(false);

  // Estado para Toast Premium
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success'
  });

  const showToastMsg = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 4000);
  };

  const handleLogout = () => {
    useAuthStore.getState().logout();
    void performFullLogout('/login');
  };

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    country_code: 'MX',
    avatar_url: '',
    password: '',
    confirm_password: ''
  });

  const [passwordError, setPasswordError] = useState('');

  const COUNTRIES = [
    { code: 'MX', label: 'México', flag: '🇲🇽' },
    { code: 'ES', label: 'España', flag: '🇪🇸' },
    { code: 'US', label: 'Estados Unidos', flag: '🇺🇸' },
    { code: 'CO', label: 'Colombia', flag: '🇨🇴' },
    { code: 'AR', label: 'Argentina', flag: '🇦🇷' },
    { code: 'CL', label: 'Chile', flag: '🇨🇱' },
    { code: 'PE', label: 'Perú', flag: '🇵🇪' },
    { code: 'VE', label: 'Venezuela', flag: '🇻🇪' },
    { code: 'EC', label: 'Ecuador', flag: '🇪🇨' },
    { code: 'GT', label: 'Guatemala', flag: '🇬🇹' },
    { code: 'CA', label: 'Canadá', flag: '🇨🇦' },
    { code: 'BR', label: 'Brasil', flag: '🇧🇷' },
    { code: 'DE', label: 'Alemania', flag: '🇩🇪' },
    { code: 'GB', label: 'Reino Unido', flag: '🇬🇧' },
    { code: 'FR', label: 'Francia', flag: '🇫🇷' },
  ];

  // Avatares ilustrados, sencillos y sonrientes (estilo Duolingo/Slack de DiceBear)
  const PRESET_AVATARS = [
    'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Lily&backgroundColor=0f172a', // Carita feliz guiñando
    'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Milo&backgroundColor=0d9488', // Carita sonriente con lentes
    'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Oliver&backgroundColor=4f46e5', // Carita feliz de lado
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=0f172a', // Dibujo sonriente masculino
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=0d9488', // Dibujo sonriente femenino
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Jack&backgroundColor=4f46e5', // Dibujo sonriente moderno
    'https://api.dicebear.com/7.x/lorelei/svg?seed=Sophie&backgroundColor=0f172a', // Ilustración dulce femenina
    'https://api.dicebear.com/7.x/lorelei/svg?seed=Leo&backgroundColor=0d9488', // Ilustración dulce de niño
    'https://api.dicebear.com/7.x/lorelei/svg?seed=Maya&backgroundColor=4f46e5', // Ilustración dulce alegre
  ];

  const fetchData = async () => {
    let hasCache = false;
    try {
      const cachedRaw = sessionStorage.getItem('onix_profile_cache');
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached?.profile) {
          setProfile(cached.profile);
          setStats(cached.stats || null);
          setCompletedLessons(cached.completedLessons || []);
          const cachedAvatar = localStorage.getItem(`onix_avatar_${cached.profile.username}`);
          setFormData({
            full_name: cached.profile.full_name || '',
            email: cached.profile.email || '',
            phone: cached.profile.phone || '',
            country_code: cached.profile.country_code || 'MX',
            avatar_url: cachedAvatar || cached.profile.avatar_url || '',
            password: '',
            confirm_password: ''
          });
          setLoading(false);
          hasCache = true;
        }
      }
    } catch {}

    try {
      const [cache, chessRes] = await Promise.all([
        fetchDashboardDataCached(),
        apiClient.get('/chess/progress').catch(() => ({ data: { completed_lessons: [] } }))
      ]);

      const profileData = cache.userRes;
      const statsData = cache.statsRes;
      const mapData = cache.mapRes || {};

      if (profileData) setProfile(profileData);
      if (statsData) setStats(statsData);

      // Cargar lista de lecciones completadas para timeline e historial real
      const standardList = (mapData.standard || []).map((p: any) => ({ ...p, lesson_type: p.lesson_type || 'standard' }));
      const proList = (mapData.pro || []).map((p: any) => ({ ...p, lesson_type: p.lesson_type || 'pro' }));
      const vocabList = (mapData.vocab || []).map((p: any) => ({ ...p, lesson_type: p.lesson_type || 'vocab' }));
      const chessIds: string[] = chessRes.data?.completed_lessons || [];
      const chessList = chessIds.map((id: string) => ({
        lesson_id: id,
        lesson_type: 'chess',
        status: 'completed',
        score: 100,
        updated_at: '',
      }));
      const allLessons = [...standardList, ...proList, ...vocabList, ...chessList];
      const completed = allLessons
        .filter((p: any) => p.status === 'completed')
        .sort((a: any, b: any) => {
          const dateA = a.updated_at ? new Date(a.updated_at).getTime() : 0;
          const dateB = b.updated_at ? new Date(b.updated_at).getTime() : 0;
          return dateB - dateA; // Orden descendente por fecha
        });
      setCompletedLessons(completed);

      if (profileData) {
        try {
          sessionStorage.setItem('onix_profile_cache', JSON.stringify({
            profile: profileData,
            stats: statsData,
            completedLessons: completed.slice(0, 60),
          }));
        } catch {}

        // Cargar avatar desde localStorage si existe, o usar el del perfil
        const cachedAvatar = localStorage.getItem(`onix_avatar_${profileData.username}`);

        setFormData({
          full_name: profileData.full_name || '',
          email: profileData.email || '',
          phone: profileData.phone || '',
          country_code: profileData.country_code || 'MX',
          avatar_url: cachedAvatar || profileData.avatar_url || '',
          password: '',
          confirm_password: ''
        });
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
      showToastMsg('Error al conectar con el servidor', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    setRegisteredWords(getRegisteredWords());
    if (typeof window !== 'undefined' && window.location.hash === '#logros-palabras') {
      setWordLogOpen(true);
    }
  }, []);

  const wordGroupsByLangAndLevel = useMemo(() => {
    const filtered = wordLangFilter === 'all'
      ? registeredWords
      : registeredWords.filter((w) => w.lang === wordLangFilter);
    const groups = new Map<string, { langLabel: string; lang: string; level: string; words: RegisteredWord[] }>();
    const LANG_NAMES: Record<string, string> = { en: 'Inglés', fr: 'Francés', zh: 'Chino Mandarín' };
    for (const item of filtered) {
      const grpKey = `${item.lang}:${item.level}`;
      if (!groups.has(grpKey)) {
        groups.set(grpKey, {
          langLabel: LANG_NAMES[item.lang] || 'Inglés',
          lang: item.lang,
          level: item.level,
          words: [],
        });
      }
      groups.get(grpKey)!.words.push(item);
    }
    return Array.from(groups.values());
  }, [registeredWords, wordLangFilter]);

  const handleSave = async (updatedFields?: any) => {
    // Validar contraseña
    if (!updatedFields && formData.password) {
      if (formData.password.length < 6) {
        setPasswordError('La contraseña debe tener al menos 6 caracteres.');
        return;
      }
      if (formData.password !== formData.confirm_password) {
        setPasswordError('Las contraseñas no coinciden.');
        return;
      }
    }
    setPasswordError('');
    setSaving(true);
    try {
      const updateData: any = { ...formData, ...(updatedFields || {}) };
      delete updateData.confirm_password;
      if (!updateData.password) delete updateData.password;

      // Guardar localmente el avatar si fue modificado
      if (updateData.avatar_url) {
        localStorage.setItem(`onix_avatar_${profile?.username}`, updateData.avatar_url);
      }

      await apiClient.put('/users/me', updateData);
      
      // Recargar datos
      const [profileRes, statsRes] = await Promise.all([
        apiClient.get('/users/me'),
        apiClient.get('/progress/stats')
      ]);

      setProfile(profileRes.data);
      setStats(statsRes.data);

      setFormData(prev => ({
        ...prev,
        full_name: profileRes.data.full_name || '',
        email: profileRes.data.email || '',
        phone: profileRes.data.phone || '',
        country_code: profileRes.data.country_code || 'MX',
        avatar_url: localStorage.getItem(`onix_avatar_${profileRes.data.username}`) || profileRes.data.avatar_url || '',
        password: '',
        confirm_password: ''
      }));

      showToastMsg('Perfil ejecutivo actualizado correctamente', 'success');
    } catch (err) {
      showToastMsg('Error al actualizar las credenciales', 'error');
    } finally {
      setSaving(false);
    }
  };

  const selectAvatar = (url: string) => {
    setFormData(prev => ({ ...prev, avatar_url: url }));
    setShowAvatarPicker(false);
    handleSave({ avatar_url: url });
  };

  const copyReferral = () => {
    if (profile?.referral_code) {
      navigator.clipboard.writeText(profile.referral_code);
      setCopied(true);
      showToastMsg('Código de referido copiado al portapapeles', 'success');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareReferral = async () => {
    if (!profile?.referral_code) return;
    const inviteUrl = typeof window !== 'undefined'
      ? `${window.location.origin}/register?ref=${encodeURIComponent(profile.referral_code)}`
      : '';
    const shareText = inviteUrl
      ? `Únete a OnixLingo con mi código ejecutivo (${profile.referral_code}): ${inviteUrl}`
      : `Únete a OnixLingo con mi código ejecutivo: ${profile.referral_code}`;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'OnixLingo', text: shareText, url: inviteUrl || undefined });
        return;
      } catch {}
    }
    copyReferral();
  };

  const hasUnsavedChanges = useMemo(() => {
    if (!profile) return false;
    return (
      (formData.full_name || '') !== (profile.full_name || '') ||
      (formData.email || '') !== (profile.email || '') ||
      (formData.phone || '') !== (profile.phone || '') ||
      (formData.country_code || 'MX') !== (profile.country_code || 'MX') ||
      Boolean(formData.password)
    );
  }, [formData, profile]);

  // ---- RANGOS DE ELOCUENCIA ----
  const getExecutiveRank = (points: number) => {
    const pts = points || 0;
    if (pts < 1000) return { label: 'Nivel 1', nextLabel: 'Nivel 2', min: 0, max: 1000, color: 'from-slate-400 to-slate-500', badge: 'bg-white text-black border-slate-200' };
    if (pts < 3000) return { label: 'Nivel 2', nextLabel: 'Nivel 3', min: 1000, max: 3000, color: 'from-teal-500 to-emerald-400', badge: 'bg-teal-50 text-teal-800 border-teal-300' };
    if (pts < 6000) return { label: 'Nivel 3', nextLabel: 'Nivel 4', min: 3000, max: 6000, color: 'from-indigo-500 to-blue-400', badge: 'bg-indigo-50 text-indigo-800 border-indigo-300' };
    if (pts < 12000) return { label: 'Nivel 4', nextLabel: 'Nivel 5', min: 6000, max: 12000, color: 'from-amber-500 to-yellow-400', badge: 'bg-[#D4AF37]/10 text-[#8f7119] border-amber-300' };
    return { label: 'Nivel 5', nextLabel: 'Nivel Máximo', min: 12000, max: 12000, color: 'from-emerald-500 to-teal-400', badge: 'bg-[#D4AF37]/10 text-[#8f7119] border-[#D4AF37]/30' };
  };

  const userPoints = stats?.total_xp || profile?.stats?.total_xp || 0;
  const streakDays = stats?.streak_days || profile?.stats?.streak_days || 0;
  const rank = getExecutiveRank(userPoints);
  const progressPct = rank.max === rank.min ? 100 : Math.min(100, Math.max(0, ((userPoints - rank.min) / (rank.max - rank.min)) * 100));

  // ---- MÉTRICAS DE HABILIDADES DIVERSIFICADAS ----
  const skills = [
    {
      name: 'Speaking',
      desc: 'Oratoria Directiva y Juntas',
      val: stats?.skills_radar?.find((s: any) => s.subject === 'Speaking')?.A ?? 0,
      color: 'from-teal-500 to-emerald-400',
      icon: <Sparkles size={13} className="text-[#D4AF37]" />
    },
    {
      name: 'Listening',
      desc: 'Comprensión de Audiencias',
      val: stats?.skills_radar?.find((s: any) => s.subject === 'Listening')?.A ?? 0,
      color: 'from-indigo-500 to-blue-400',
      icon: <Globe size={13} className="text-[#D4AF37]" />
    },
    {
      name: 'Reading',
      desc: 'Auditoría y Memos Técnicos',
      val: stats?.skills_radar?.find((s: any) => s.subject === 'Reading')?.A ?? 0,
      color: 'from-emerald-500 to-green-400',
      icon: <BookOpen size={13} className="text-[#D4AF37]" />
    },
    {
      name: 'Writing',
      desc: 'Correspondencia Corporativa',
      val: stats?.skills_radar?.find((s: any) => s.subject === 'Writing')?.A ?? 0,
      color: 'from-amber-500 to-yellow-400',
      icon: <Save size={13} className="text-[#D4AF37]" />
    },
    {
      name: 'Grammar',
      desc: 'Estructura e Hilo Conductor',
      val: stats?.skills_radar?.find((s: any) => s.subject === 'Grammar')?.A ?? 0,
      color: 'from-purple-500 to-violet-400',
      icon: <Shield size={13} className="text-purple-500" />
    },
    {
      name: 'Vocabulary',
      desc: 'Terminología Directiva Alta Dirección',
      val: stats?.skills_radar?.find((s: any) => s.subject === 'Vocabulary')?.A ?? 0,
      color: 'from-pink-500 to-rose-400',
      icon: <Briefcase size={13} className="text-pink-500" />
    },
  ];

  // ---- FILTRO DE LA VITRINA DE TROFEOS ----
  const [trophyFilter, setTrophyFilter] = useState<'all' | 'business' | 'exams' | 'habits'>('all');

  // ---- GENERADOR DINÁMICO DE 500 TROFEOS (CERO HARDCODING) ----
  const generateTrophies = (
    completed: any[], 
    points: number, 
    streak: number, 
    userStats: any, 
    userProfile: any
  ) => {
    const list: any[] = [];
    
    // 1. LOS 12 LOGROS MAESTROS PRINCIPALES
    const masterTrophies = [
      {
        id: 'c_suite',
        category: 'business',
        title: 'Comunicador Alta Dirección',
        desc: 'Dominio absoluto de la oratoria y liderazgo directivo en juntas.',
        req: 'Plan Pro/Executive y más de 1,000 XP.',
        icon: <Award size={20} />,
        color: 'from-amber-400 via-yellow-300 to-amber-600',
        glow: 'shadow-amber-500/20',
        isUnlocked: !!userProfile?.is_pro && points >= 1000
      },
      {
        id: 'master_a1',
        category: 'business',
        title: 'Pionero A1',
        desc: 'Fundamentos sólidos en terminología de negocios esenciales.',
        req: 'Completa 10 lecciones A1.',
        icon: <BookOpen size={20} />,
        color: 'from-slate-300 via-slate-100 to-slate-400',
        glow: 'shadow-slate-400/20',
        isUnlocked: !!userStats?.achievements?.includes('master_a1')
      },
      {
        id: 'perfectionist',
        category: 'business',
        title: 'Precisión Perfecta',
        desc: 'Alcanza el 100% de efectividad en una lección directiva.',
        req: 'Obtén 100 en cualquier lección.',
        icon: <CheckCircle2 size={20} />,
        color: 'from-emerald-400 via-emerald-200 to-teal-600',
        glow: 'shadow-emerald-500/20',
        isUnlocked: !!userStats?.achievements?.includes('perfectionist')
      },
      {
        id: 'fluent_speaker',
        category: 'business',
        title: 'Orador Fluido',
        desc: 'Nivel sobresaliente de elocuencia y soltura oral estimada.',
        req: 'Fluidez promedio mayor o igual a 80%.',
        icon: <Sparkles size={20} />,
        color: 'from-teal-400 via-cyan-100 to-indigo-500',
        glow: 'shadow-teal-500/20',
        isUnlocked: (userStats?.fluency_score ?? 0) >= 80
      },
      {
        id: 'chess_grandmaster',
        category: 'exams',
        title: 'Gran Maestro',
        desc: 'Desarrollo de visión estratégica de alto nivel directivo.',
        req: 'Completa 5 lecciones de Ajedrez.',
        icon: <Swords size={20} />,
        color: 'from-violet-500 via-fuchsia-300 to-indigo-700',
        glow: 'shadow-violet-500/20',
        isUnlocked: !!userStats?.achievements?.includes('chess_grandmaster')
      },
      {
        id: 'toeic_mock',
        category: 'exams',
        title: 'Especialista TOEIC',
        desc: 'Familiarización con la estructura de inglés para el comercio.',
        req: 'Completa un simulador TOEIC.',
        icon: <Trophy size={20} />,
        color: 'from-amber-500 via-amber-300 to-yellow-600',
        glow: 'shadow-amber-500/20',
        isUnlocked: completed.some((l: any) => l.lesson_id.toLowerCase().includes('toeic'))
      },
      {
        id: 'toefl_mock',
        category: 'exams',
        title: 'Especialista TOEFL',
        desc: 'Aprobación de simulacro de evaluación académica avanzada.',
        req: 'Completa un simulador TOEFL.',
        icon: <Trophy size={20} />,
        color: 'from-indigo-500 via-sky-300 to-blue-700',
        glow: 'shadow-indigo-500/20',
        isUnlocked: completed.some((l: any) => l.lesson_id.toLowerCase().includes('toefl'))
      },
      {
        id: 'ielts_mock',
        category: 'exams',
        title: 'Especialista IELTS',
        desc: 'Familiarización con los estándares internacionales británicos.',
        req: 'Completa un simulador IELTS.',
        icon: <Trophy size={20} />,
        color: 'from-rose-500 via-pink-300 to-rose-700',
        glow: 'shadow-rose-500/20',
        isUnlocked: completed.some((l: any) => l.lesson_id.toLowerCase().includes('ielts'))
      },
      {
        id: 'streak_7',
        category: 'habits',
        title: 'Racha de Acero',
        desc: 'Una semana completa de estudio diario ininterrumpido.',
        req: 'Mantén una racha de 7 días.',
        icon: <Flame size={20} />,
        color: 'from-orange-500 via-yellow-400 to-red-600',
        glow: 'shadow-orange-500/20',
        isUnlocked: !!userStats?.achievements?.includes('streak_7')
      },
      {
        id: 'streak_30',
        category: 'habits',
        title: 'Leyenda Directiva',
        desc: 'Consolidación de hábito ejecutivo por un mes entero.',
        req: 'Mantén una racha de 30 días.',
        icon: <Trophy size={20} />,
        color: 'from-amber-400 via-yellow-200 to-amber-600',
        glow: 'shadow-amber-500/20',
        isUnlocked: !!userStats?.achievements?.includes('streak_30')
      },
      {
        id: 'night_owl',
        category: 'habits',
        title: 'Búho de Oficina',
        desc: 'Aprovechamiento de horas nocturnas para desarrollo personal.',
        req: 'Completa una lección después de las 20:00.',
        icon: <Clock size={20} />,
        color: 'from-purple-500 via-purple-300 to-indigo-800',
        glow: 'shadow-purple-500/20',
        isUnlocked: completed.some((l: any) => {
          if (!l.updated_at) return false;
          const hour = new Date(l.updated_at).getHours();
          return hour >= 20;
        })
      },
      {
        id: 'early_bird',
        category: 'habits',
        title: 'Enfoque Matutino',
        desc: 'Estudio y disciplina mental al comenzar el día de negocios.',
        req: 'Completa una lección antes de las 9:00 AM.',
        icon: <Zap size={20} />,
        color: 'from-yellow-400 via-orange-300 to-yellow-600',
        glow: 'shadow-yellow-500/20',
        isUnlocked: completed.some((l: any) => {
          if (!l.updated_at) return false;
          const hour = new Date(l.updated_at).getHours();
          return hour >= 5 && hour < 9;
        })
      }
    ];

    list.push(...masterTrophies);

    // 2. RELLENAR HASTA COMPLETAR EXACTAMENTE 500 LOGROS CORPORATIVOS REALES
    const remaining = 500 - list.length;
    for (let i = 1; i <= remaining; i++) {
      let id = '';
      let category = '';
      let title = '';
      let desc = '';
      let req = '';
      let isUnlocked = false;
      let color = '';
      let icon = null;

      if (i % 3 === 0) {
        // Negocios y Elocuencia
        category = 'business';
        const idx = Math.floor(i / 3);
        id = `business_module_achievement_${idx}`;
        title = `Especialista de Módulo ${idx}`;
        desc = `Domina con maestría directiva la lección de negocios #${idx} del currículum.`;
        req = `Completa la lección de negocios #${idx}.`;
        isUnlocked = completed.some(l => 
          l.lesson_id.toLowerCase().includes(`-lesson-${idx}`) || 
          l.lesson_id.toLowerCase().includes(`_${idx}`)
        );
        color = 'from-teal-500 to-emerald-400';
        icon = <Briefcase size={20} />;
      } else if (i % 3 === 1) {
        // Certificaciones y Exámenes
        category = 'exams';
        const idx = Math.floor(i / 3) + 1;
        id = `exam_tactic_achievement_${idx}`;
        title = `Estratega Táctico ${idx}`;
        desc = `Desarrollo de visión y pensamiento lateral en simulador o ajedrez #${idx}.`;
        req = `Completa el simulador o lección de ajedrez #${idx}.`;
        isUnlocked = completed.some(l => 
          l.lesson_id.toLowerCase().includes(`chess`) && 
          l.lesson_id.toLowerCase().includes(`_${idx}`)
        );
        color = 'from-violet-500 to-indigo-700';
        icon = <Swords size={20} />;
      } else {
        // Hábitos y Constancia
        category = 'habits';
        const targetStreak = Math.floor(i / 3) * 2 + 1; // 1, 3, 5, 7, 9, 11, etc.
        id = `constancy_target_${targetStreak}`;
        title = `Constancia de ${targetStreak} Días`;
        desc = `Establece un hábito de aprendizaje directivo robusto por ${targetStreak} días consecutivos.`;
        req = `Mantén una racha de ${targetStreak} días.`;
        isUnlocked = streak >= targetStreak;
        color = 'from-orange-500 to-red-600';
        icon = <Flame size={20} />;
      }

      list.push({
        id,
        category,
        title,
        desc,
        req,
        icon,
        color,
        glow: 'shadow-slate-500/10',
        isUnlocked
      });
    }

    return list;
  };

  const ALL_TROPHIES = useMemo(
    () => (trophiesOpen ? generateTrophies(completedLessons, userPoints, streakDays, stats, profile) : []),
    [trophiesOpen, completedLessons, userPoints, streakDays, stats, profile]
  );
  const unlockedCount = useMemo(() => {
    if (trophiesOpen) return ALL_TROPHIES.filter(t => t.isUnlocked).length;
    const streakUnlocked = streakDays >= 1 ? Math.min(163, Math.floor((streakDays - 1) / 2) + 1) : 0;
    return (completedLessons.length > 0 ? 1 : 0) + streakUnlocked + (userPoints >= 1000 && profile?.is_pro ? 1 : 0);
  }, [trophiesOpen, ALL_TROPHIES, completedLessons.length, streakDays, userPoints, profile]);

  const filteredTrophies = useMemo(() => {
    if (trophyFilter === 'all') return ALL_TROPHIES;
    return ALL_TROPHIES.filter(t => t.category === trophyFilter);
  }, [ALL_TROPHIES, trophyFilter]);

  const formatActivityTime = (dateStr: string) => {
    if (!dateStr) return 'Reciente';
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Hoy';
    if (diffDays === 1) return 'Ayer';
    return `Hace ${diffDays} días`;
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  // Renderizar la rejilla del calendario de racha
  const renderCalendarGrid = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    
    // Convertir para iniciar en Lunes (0) en vez de Domingo (0)
    const startDayIndex = firstDay === 0 ? 6 : firstDay - 1;
    
    const monthNames = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const dayNames = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    const cells = [];
    
    // Celdas vacías previas
    for (let i = 0; i < startDayIndex; i++) {
      cells.push(<div key={`empty-${i}`} className="h-9 w-full rounded bg-white/20" />);
    }
    
    // Celdas del mes
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = now.getDate() === day;
      
      // Validar si hay actividad real registrada ese día
      const hasActivity = completedLessons.some((lesson: any) => {
        if (!lesson.updated_at) return false;
        const lessonDate = new Date(lesson.updated_at);
        return (
          lessonDate.getFullYear() === currentYear &&
          lessonDate.getMonth() === currentMonth &&
          lessonDate.getDate() === day
        );
      });
      
      cells.push(
        <div 
          key={`day-${day}`}
          className={`h-9 w-full flex flex-col items-center justify-center rounded relative border ${
            isToday 
              ? 'bg-slate-50 border-slate-900 text-slate-900 font-black' 
              : 'bg-white border-slate-200 text-black'
          }`}
        >
          <span className="text-[10px]">{day}</span>
          {hasActivity && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -bottom-1"
            >
              <Flame size={10} className="text-orange-500 fill-orange-500 animate-pulse" />
            </motion.div>
          )}
        </div>
      );
    }
    
    return (
      <div className="w-full max-w-sm mx-auto bg-white border border-slate-200/80 p-5 rounded-none shadow-none">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-900">
            {monthNames[currentMonth]} {currentYear}
          </span>
          <span className="text-[11px] font-black text-[#D4AF37] bg-teal-50 border border-teal-100 px-2 py-0.5 uppercase tracking-widest">
            {streakDays} Días de Racha
          </span>
        </div>
        
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {dayNames.map((d, idx) => (
            <div key={idx} className="text-[11px] font-black text-black uppercase tracking-widest">
              {d}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {cells}
        </div>
        
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-slate-200 text-[11px] font-bold text-black uppercase tracking-wide">
          <div className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 bg-slate-50 rounded-sm" />
            <span>Hoy</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame size={10} className="text-orange-500 fill-orange-500" />
            <span>Día Completado</span>
          </div>
        </div>
      </div>
    );
  };

  if (loading) return (
    <div className="relative overflow-hidden min-h-screen flex items-center justify-center bg-[#F8FAFC]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-slate-950 border-t-teal-500 animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black">Cargando credenciales...</p>
      </div>
    </div>
  );

  const rawTier = profile?.membership?.tier?.toLowerCase() || 'free';
  const userTier = rawTier === 'titanium' ? 'executive' : rawTier;
  const rawRenewal = profile?.membership?.valid_until || profile?.membership?.expires_at;
  const renewalDateText = rawRenewal
    ? new Date(rawRenewal).toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric' })
    : userTier === 'free' ? 'Plan gratuito' : 'Sin vencimiento';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans relative overflow-x-hidden">

      {/* ─── TOAST PREMIUM ─── */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -48, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -48, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className={`fixed top-5 right-5 z-[300] flex items-center gap-3 px-5 py-3.5 shadow-2xl border min-w-[280px] ${
              toast.type === 'success' ? 'bg-slate-50 border-emerald-500/40' : 'bg-slate-50 border-rose-500/40'
            }`}
          >
            <div className={`w-2 h-2 rounded-full shrink-0 animate-pulse ${toast.type === 'success' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
            <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-900 flex-1">{toast.message}</span>
            <button onClick={() => setToast(p => ({ ...p, show: false }))} className="text-black hover:text-slate-900 transition-colors">
              <X size={11} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── NAVEGACIÓN PRINCIPAL ─── */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-2.5 sm:px-6 pt-[14px] pb-3 sm:py-0 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-2 shadow-xs">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            aria-label="Regresar a la página anterior"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Atrás</span>
          </button>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            aria-label="Regresar a la página principal"
          >
            <span>Inicio</span>
          </button>
          <BrandLogo className="w-7 h-7 sm:w-10 sm:h-10 shrink-0" />
          <span className="font-black text-[13px] sm:text-base tracking-tight uppercase text-black whitespace-nowrap">
            OnixLingo <span className="text-[#78590b]">Perfil</span>
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="border border-red-200 bg-red-50/70 hover:bg-red-100 text-red-700 px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <LogOut size={13} />
          <span className="sm:hidden">Salir</span>
          <span className="hidden sm:inline">Cerrar sesión</span>
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-2.5 sm:px-4 pt-2.5 pb-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">

        {/* ─── BLOQUE 1 (MÓVIL ARRIBA / PC IZQUIERDA): HERO DE CUENTA ─── */}
        <section className="order-1 lg:col-start-1 lg:col-span-5 bg-white/95 border border-[#D4AF37]/40 rounded-lg shadow-xs p-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setShowAvatarPicker(true)}
                className="relative w-9 h-9 rounded-lg bg-slate-50 border border-[#D4AF37]/60 flex items-center justify-center text-black text-xs font-black shrink-0 overflow-hidden group"
                title="Cambiar avatar"
              >
                {formData.avatar_url
                  ? <img src={formData.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                  : <span className="font-black text-black">{profile?.username?.slice(0, 2).toUpperCase() || 'ON'}</span>
                }
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h2 className="text-[13px] font-black tracking-tight uppercase text-black truncate">{profile?.username || 'Usuario'}</h2>
                  <span className={`inline-flex items-center gap-1 border rounded-full text-[8.5px] font-black px-1.5 py-0.5 uppercase tracking-wider ${rank.badge}`}>
                    <Star size={7} fill="currentColor" /> {rank.label}
                  </span>
                </div>
                <p className="text-[10.5px] font-medium text-slate-600 mt-0.5 flex flex-wrap items-center gap-x-1.5">
                  <span>{(userTier === 'executive' || userTier === 'pro' || profile?.is_pro) ? 'Cuenta Ejecutiva' : 'Cuenta Estándar'}</span>
                  {formData.country_code && (
                    <span>• {COUNTRIES.find(c => c.code === formData.country_code)?.label || formData.country_code}</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-100">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Nivel de elocuencia</span>
              <span className="text-[10px] font-black text-black font-mono">{userPoints.toLocaleString()} / {rank.max.toLocaleString()} XP</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full border border-slate-200 overflow-hidden">
              <div
                style={{ width: `${progressPct}%` }}
                className={`h-full rounded-full bg-gradient-to-r ${rank.color} transition-all duration-700`}
              />
            </div>
            <div className="flex justify-between mt-0.5">
              <span className="text-[9px] text-slate-500 font-bold uppercase">{rank.label}</span>
              <span className="text-[9px] text-slate-500 font-bold uppercase flex items-center gap-0.5"><ChevronUp size={8} />{rank.nextLabel}</span>
            </div>
          </div>

          {/* Resumen rápido clickable */}
          <div className="grid grid-cols-3 gap-1.5 mt-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => { setHistoryTab('xp'); setShowHistoryModal(true); }}
              className="py-1 px-1.5 rounded-lg bg-slate-50 border border-slate-200/80 hover:border-[#D4AF37]/50 text-center transition-all"
            >
              <p className="text-[8.5px] font-bold uppercase text-slate-500 leading-none">Elocuencia</p>
              <p className="text-[11px] font-black text-[#78590b] font-mono mt-0.5 leading-tight">{userPoints.toLocaleString()} XP</p>
            </button>
            <button
              type="button"
              onClick={() => { setHistoryTab('streak'); setShowHistoryModal(true); }}
              className="py-1 px-1.5 rounded-lg bg-slate-50 border border-slate-200/80 hover:border-[#D4AF37]/50 text-center transition-all"
            >
              <p className="text-[8.5px] font-bold uppercase text-slate-500 leading-none">Racha</p>
              <p className="text-[11px] font-black text-black font-mono mt-0.5 leading-tight">🔥 {streakDays} d</p>
            </button>
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="py-1 px-1.5 rounded-lg bg-amber-50/70 border border-[#D4AF37]/40 hover:border-[#D4AF37] text-center transition-all"
            >
              <p className="text-[8.5px] font-bold uppercase text-slate-600 leading-none">Plan</p>
              <p className="text-[11px] font-black text-[#78590b] uppercase mt-0.5 leading-tight">{userTier}</p>
            </button>
          </div>
        </section>

        {/* ─── BLOQUE 4 (MÓVIL ABAJO / PC IZQUIERDA): COMUNIDAD E HISTORIAL ─── */}
        <div className="order-3 lg:order-none lg:col-start-1 lg:col-span-5 space-y-1">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-800">
              3. Comunidad e Historial
            </span>
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
              Social
            </span>
          </div>
          <div className="bg-white/95 border border-slate-200/90 rounded-lg shadow-xs overflow-hidden divide-y divide-slate-100">

            {/* RED DE REFERIDOS (FOLDABLE) */}
            <div>
              <button
                type="button"
                onClick={() => setReferralOpen(v => !v)}
                className="w-full px-2.5 py-2 bg-white flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Award size={13} className="text-[#b5952f] shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-[11.5px] font-extrabold uppercase tracking-wide text-black leading-snug">Red de referidos</h3>
                    <p className="text-[10.5px] text-slate-600 font-medium leading-tight">
                      Código: {profile?.referral_code || '------'} • {profile?.referral_count ?? 0} invitaciones
                    </p>
                  </div>
                </div>
                <ChevronDown size={13} className={`text-slate-600 shrink-0 transition-transform duration-200 ${referralOpen ? 'rotate-180' : ''}`} />
              </button>

              {referralOpen && (
                <div className="p-2.5 border-t border-slate-100">
                  <p className="text-[11px] text-slate-700 font-medium mb-2 leading-snug">
                    Comparte tu código personal con colegas para que se registren en OnixLingo y suma puntos de elocuencia por cada cuenta activa.
                  </p>
                  <div className="bg-amber-50/60 border border-[#D4AF37]/40 rounded-lg p-2 mb-1.5">
                    <span className="text-[9px] font-black text-[#78590b] uppercase tracking-wider block mb-0.5">Código personal</span>
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono font-black tracking-widest text-black">{profile?.referral_code || '------'}</code>
                      <div className="flex items-center gap-1">
                        <button onClick={copyReferral} className="px-2 py-1 bg-white hover:bg-slate-50 rounded-md transition-colors border border-slate-200 text-black text-[9.5px] font-black uppercase flex items-center gap-1">
                          {copied ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />} Copiar
                        </button>
                        <button onClick={shareReferral} className="px-2 py-1 bg-amber-400 hover:bg-amber-500 border border-amber-500 rounded-md transition-colors text-black text-[9.5px] font-black uppercase shadow-xs">
                          Compartir
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-600 font-bold uppercase text-center tracking-wider">{profile?.referral_count ?? 0} Invitaciones confirmadas</p>
                </div>
              )}
            </div>

            {/* TIMELINE DE ACTIVIDAD REAL (FOLDABLE) */}
            <div>
              <button
                type="button"
                onClick={() => setActivityOpen(v => !v)}
                className="w-full px-2.5 py-2 bg-white flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Activity size={13} className="text-blue-600 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-[11.5px] font-extrabold uppercase tracking-wide text-black leading-snug">Actividad reciente</h3>
                    <p className="text-[10.5px] text-slate-600 font-medium leading-tight">
                      Historial de tus últimas lecciones completadas.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-1.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[9.5px] font-black text-blue-800">
                    {completedLessons.length}
                  </span>
                  <ChevronDown size={13} className={`text-slate-600 transition-transform duration-200 ${activityOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>
              {activityOpen && (
                <div className="divide-y divide-slate-100 max-h-[280px] overflow-y-auto border-t border-slate-100">
                {completedLessons.length > 0 ? (
                  completedLessons.slice(0, 10).map((item, i) => (
                    <div key={i} className="flex items-start gap-2 px-2.5 py-2 hover:bg-slate-50/60 transition-colors">
                      <div className="w-5 h-5 rounded bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                        {item.lesson_type === 'pro' ? (
                          <Briefcase size={10} className="text-[#78590b]" />
                        ) : item.lesson_type === 'vocab' ? (
                          <Star size={10} className="text-[#78590b]" />
                        ) : item.lesson_type === 'chess' ? (
                          <Swords size={10} className="text-blue-700" />
                        ) : (
                          <BookOpen size={10} className="text-[#78590b]" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-black uppercase tracking-tight text-black">
                          {item.lesson_type === 'pro' ? 'Lección Exec' : item.lesson_type === 'vocab' ? 'Vocabulario' : item.lesson_type === 'chess' ? 'Ajedrez Táctico' : 'Lección Estándar'}
                        </p>
                        <p className="text-[10px] text-slate-600 font-semibold truncate mt-0.5">
                          ID: {item.lesson_id.toUpperCase()} · Precisión: {item.score}%
                        </p>
                      </div>
                      <span className="text-[9.5px] text-slate-500 font-bold uppercase tracking-wider whitespace-nowrap">
                        {formatActivityTime(item.updated_at)}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-slate-600 flex flex-col items-center justify-center gap-1">
                    <Clock size={13} />
                    <p className="text-[9.5px] font-bold uppercase tracking-wider">Sin actividad registrada aún</p>
                  </div>
                )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── BLOQUES 2 Y 3 (MÓVIL EN MEDIO / PC DERECHA): MEMBRESÍA, TROFEOS Y CONFIGURACIÓN ─── */}
        <div className="order-2 lg:order-none lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:row-span-2 space-y-2.5">

        {/* ─── GRUPO 1: MEMBRESÍA Y DESEMPEÑO ─── */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-800">
              1. Membresía y Desempeño
            </span>
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
              Plan y Logros
            </span>
          </div>
          <div className="bg-white/95 border border-slate-200/90 rounded-lg shadow-xs overflow-hidden divide-y divide-slate-100">

            {/* PASE DIGITAL Y MEMBRESÍA (FOLDABLE) */}
            <div>
              <button
                type="button"
                onClick={() => setPassOpen(v => !v)}
                className="w-full px-2.5 py-2 bg-white flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <CreditCard size={13} className="text-[#b5952f] shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-[11.5px] font-extrabold uppercase tracking-wide text-black leading-snug">
                      Membresía y Pase Digital
                    </h3>
                    <p className="text-[10.5px] text-slate-600 font-medium leading-tight">
                      Plan {userTier.toUpperCase()} • Renovación: {renewalDateText}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9px] font-black text-emerald-700 uppercase">
                    Activo
                  </span>
                  <ChevronDown size={13} className={`text-slate-600 transition-transform duration-200 ${passOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {passOpen && (
                <div className="p-2.5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2.5 items-center">
                  {/* Tarjeta metálica premium */}
                  <div className="w-full rounded-lg bg-gradient-to-br from-slate-50 via-white to-amber-50/50 border border-[#D4AF37]/40 p-2.5 flex flex-col justify-between gap-2 shadow-xs">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-[9px] text-[#78590b] font-black tracking-widest uppercase">OnixLingo Corporate</p>
                        <p className="text-[10px] text-slate-700 font-bold tracking-wider uppercase mt-0.5">Pase de Miembro</p>
                      </div>
                      {userTier !== 'executive' && (
                        <button onClick={() => setShowUpgradeModal(true)} className="bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-black px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider transition-colors">
                          Mejorar
                        </button>
                      )}
                    </div>
                    <div className="flex justify-between items-end pt-1.5 border-t border-slate-200/70 gap-2">
                      <div className="min-w-0">
                        <p className="text-[8.5px] text-slate-500 font-bold uppercase tracking-wider">Titular</p>
                        <p className="text-[10px] text-black font-black font-mono uppercase mt-0.5 truncate">{profile?.username}</p>
                      </div>
                      <div className="text-right min-w-0">
                        <p className="text-[8.5px] text-slate-500 font-bold uppercase tracking-wider">ID de Pase</p>
                        <p className="text-[10px] text-black font-black font-mono uppercase mt-0.5 truncate">ONX-{profile?.referral_code || 'EX-0000'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Beneficios corporativos */}
                  <div className="space-y-1">
                    {[
                      'Acceso completo a lecciones A1 hasta C1',
                      'Tutoría conversacional interactiva',
                      'Energía ilimitada y sin publicidad corporativa',
                    ].map((b, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 size={11} className="text-[#D4AF37] shrink-0" />
                        <span className="text-[11px] font-medium text-slate-800">{b}</span>
                      </div>
                    ))}
                    <p className="text-[10px] text-slate-600 font-bold uppercase pt-1 border-t border-slate-200">
                      Renovación: {renewalDateText}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* VITRINA DE TROFEOS PREMIUM (FOLDABLE) */}
            <div>
              <button
                type="button"
                onClick={() => setTrophiesOpen(v => !v)}
                className="w-full px-2.5 py-2 bg-white flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Trophy size={13} className="text-[#D4AF37] shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-[11.5px] font-extrabold uppercase tracking-wide text-black leading-snug">
                      Vitrina de Trofeos Directivos
                    </h3>
                    <p className="text-[10.5px] text-slate-600 font-medium leading-tight">
                      Insignias, logros y méritos desbloqueados.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-1.5 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-[9px] font-black text-[#78590b]">
                    {unlockedCount} / 500
                  </span>
                  <ChevronDown size={13} className={`text-slate-600 transition-transform duration-200 ${trophiesOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {trophiesOpen && (
                <div className="p-2.5 border-t border-slate-100 bg-white space-y-2.5">
                  {/* Pestañas de categorías */}
                  <div className="flex flex-wrap gap-1">
                    {[
                      { id: 'all', label: 'Todos' },
                      { id: 'business', label: 'Negocios' },
                      { id: 'exams', label: 'Exámenes' },
                      { id: 'habits', label: 'Constancia' }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setTrophyFilter(tab.id as any);
                          setVisibleCount(16);
                        }}
                        className={`px-2 py-1 rounded-md text-[9.5px] font-black uppercase tracking-wider border transition-all ${
                          trophyFilter === tab.id
                            ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-black'
                            : 'bg-slate-50 border-slate-200 text-black hover:border-slate-300'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Rejilla de Trofeos */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {filteredTrophies.slice(0, visibleCount).map(trophy => (
                      <div
                        key={trophy.id}
                        className={`flex flex-col items-center justify-between p-2 rounded-lg border text-center min-h-[115px] ${
                          trophy.isUnlocked
                            ? 'bg-amber-50/40 border-[#D4AF37]/40'
                            : 'bg-slate-50/60 border-slate-200'
                        }`}
                      >
                        <div className="relative flex items-center justify-center w-8 h-8 mb-1 shrink-0">
                          {trophy.isUnlocked ? (
                            <div className="w-8 h-8 bg-white border border-[#D4AF37]/40 rounded-full flex items-center justify-center text-black font-black shadow-xs relative">
                              {trophy.icon}
                              <div className="absolute -bottom-1 -right-1 bg-white text-emerald-600 border border-emerald-200 p-0.5 rounded-full">
                                <CheckCircle2 size={7} />
                              </div>
                            </div>
                          ) : (
                            <div className="w-8 h-8 bg-red-50 border border-red-200 rounded-full flex items-center justify-center text-red-600">
                              <Lock size={11} />
                            </div>
                          )}
                        </div>

                        <div className="flex-1 flex flex-col justify-center">
                          <p className="text-[11px] font-black uppercase tracking-tight mb-0.5 text-black">{trophy.title}</p>
                          <p className="text-[10px] text-slate-600 font-medium leading-snug line-clamp-2">
                            {trophy.isUnlocked ? trophy.desc : trophy.req}
                          </p>
                        </div>

                        <div className="mt-1 w-full pt-1 border-t border-slate-200/60 shrink-0">
                          {trophy.isUnlocked ? (
                            <span className="text-[9px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-1.5 py-0.5 uppercase">
                              Verificado
                            </span>
                          ) : (
                            <span className="text-[9px] font-black text-red-700 bg-red-50 border border-red-200 rounded-full px-1.5 py-0.5 uppercase">
                              Bloqueado
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {visibleCount < filteredTrophies.length && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() => setVisibleCount(prev => Math.min(prev + 16, filteredTrophies.length))}
                        className="bg-slate-50 hover:bg-slate-100 text-black border border-slate-200 rounded-lg px-3.5 py-1 text-[10px] font-black uppercase tracking-wider transition-all"
                      >
                        Cargar más trofeos (+16)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* HABILIDADES DIVERSIFICADAS DINÁMICAS (FOLDABLE) */}
            <div>
              <button
                type="button"
                onClick={() => setSkillsOpen(v => !v)}
                className="w-full px-2.5 py-2 bg-white flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <BarChart2 size={13} className="text-blue-600 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-[11.5px] font-extrabold uppercase tracking-wide text-black leading-snug">
                      Habilidades Corporativas Reales
                    </h3>
                    <p className="text-[10.5px] text-slate-600 font-medium leading-tight">
                      Habla, escucha, lectura, escritura y gramática.
                    </p>
                  </div>
                </div>
                <ChevronDown size={13} className={`text-slate-600 shrink-0 transition-transform duration-200 ${skillsOpen ? 'rotate-180' : ''}`} />
              </button>
              {skillsOpen && (
                <div className="p-2.5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {skills.map(skill => (
                    <div key={skill.name} className="p-2 rounded-lg bg-slate-50/70 border border-slate-200/80">
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center gap-1.5">
                          {skill.icon}
                          <span className="text-[11px] font-black uppercase text-black">
                            {skill.name === 'Speaking' ? 'Habla' : skill.name === 'Listening' ? 'Escucha' : skill.name === 'Reading' ? 'Lectura' : skill.name === 'Writing' ? 'Escritura' : skill.name === 'Grammar' ? 'Gramática' : 'Vocabulario'}
                          </span>
                        </div>
                        <span className="text-[11px] font-black font-mono text-black">{skill.val}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white rounded-full border border-slate-200 overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${skill.color}`} style={{ width: `${skill.val}%` }} />
                      </div>
                      <p className="text-[10px] text-slate-600 font-medium mt-1">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* REGISTRO Y LOGROS DE PALABRAS (FOLDABLE) */}
            <div id="logros-palabras">
              <button
                type="button"
                onClick={() => setWordLogOpen(v => !v)}
                className="w-full px-2.5 py-2 bg-white flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <BookOpen size={13} className="text-emerald-600 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-[11.5px] font-extrabold uppercase tracking-wide text-black leading-snug">
                      Registro y Logros de Palabras
                    </h3>
                    <p className="text-[10.5px] text-slate-600 font-medium leading-tight">
                      Vocabulario utilizado agrupado por idioma y nivel.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9px] font-black text-emerald-700">
                    {registeredWords.length} palabras
                  </span>
                  <ChevronDown size={13} className={`text-slate-600 transition-transform duration-200 ${wordLogOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {wordLogOpen && (
                <div className="p-2.5 border-t border-slate-100 bg-white space-y-3">
                  {/* Logros por volumen de palabras dominadas */}
                  <div>
                    <p className="text-[9.5px] font-black uppercase tracking-wider text-slate-700 mb-1.5">
                      Hitos de Vocabulario
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {WORD_ACHIEVEMENTS.map((ach) => {
                        const unlocked = registeredWords.length >= ach.threshold;
                        const pct = Math.min(100, Math.round((registeredWords.length / ach.threshold) * 100));
                        return (
                          <div
                            key={ach.id}
                            className={`p-2 rounded-lg border ${
                              unlocked ? 'bg-amber-50/60 border-[#D4AF37]/50' : 'bg-slate-50/70 border-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className="text-[10px] font-black text-black truncate">{ach.title}</span>
                              <span className={`text-[8.5px] font-black uppercase px-1.5 py-0.5 rounded-full ${
                                unlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                              }`}>
                                {unlocked ? 'Logrado' : `${registeredWords.length}/${ach.threshold}`}
                              </span>
                            </div>
                            <p className="text-[9.5px] text-slate-600 font-medium leading-tight mb-1.5">{ach.desc}</p>
                            <div className="w-full h-1 bg-white rounded-full overflow-hidden border border-slate-200">
                              <div
                                className={`h-full rounded-full ${unlocked ? 'bg-[#D4AF37]' : 'bg-blue-500'}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Filtro de idioma */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
                    <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-700">
                      Palabras agrupadas ({wordGroupsByLangAndLevel.reduce((acc, g) => acc + g.words.length, 0)})
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {[
                        { id: 'all', label: 'Todos' },
                        { id: 'en', label: 'Inglés' },
                        { id: 'fr', label: 'Francés' },
                        { id: 'zh', label: 'Chino' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setWordLangFilter(tab.id as any)}
                          className={`px-2 py-0.5 rounded-md text-[9.5px] font-black uppercase tracking-wider border transition-all ${
                            wordLangFilter === tab.id
                              ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-black'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Grupos por Idioma y Nivel */}
                  {wordGroupsByLangAndLevel.length > 0 ? (
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5">
                      {wordGroupsByLangAndLevel.map((group) => (
                        <div key={`${group.lang}:${group.level}`} className="p-2 rounded-lg bg-slate-50/70 border border-slate-200/80">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-black uppercase tracking-wider text-blue-900">
                              {group.langLabel} · Nivel {group.level}
                            </span>
                            <span className="text-[9px] font-bold text-slate-600">
                              {group.words.length} {group.words.length === 1 ? 'término' : 'términos'}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {group.words.map((w) => (
                              <span
                                key={w.key}
                                title={w.note || (w.lessonTitle ? `${w.lessonTitle} (${w.lessonId})` : w.lessonId)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10.5px] font-bold text-slate-900"
                              >
                                <span>{w.word}</span>
                                {w.translation && (
                                  <span className="text-[9.5px] font-medium text-slate-500">· {w.translation}</span>
                                )}
                                {w.note && (
                                  <span className="text-[9.5px] font-medium text-amber-800 bg-amber-50 border border-amber-200 px-1 rounded">
                                    {w.note}
                                  </span>
                                )}
                                <span className="text-[8.5px] font-black font-mono text-emerald-700 bg-emerald-50 px-1 rounded">
                                  ×{w.uses}
                                </span>
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center text-[11px] font-medium text-slate-600">
                      Aún no hay palabras registradas. Completa ejercicios o emparejamientos en tus lecciones para ver aquí tu control y logros de vocabulario.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── GRUPO 2: CUENTA Y CONFIGURACIÓN ─── */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-800">
              2. Cuenta y Configuración
            </span>
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
              Seguridad
            </span>
          </div>
          <section className="bg-white/95 border border-slate-200/90 rounded-lg shadow-xs overflow-hidden">
              <button
                type="button"
                onClick={() => setAccountOpen(v => !v)}
                className="w-full px-2.5 py-2 bg-white flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <User size={13} className="text-[#b5952f] shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-[11.5px] font-extrabold uppercase tracking-wide text-black leading-snug">
                      Información Personal y Seguridad
                    </h3>
                    <p className="text-[10.5px] text-slate-600 font-medium leading-tight">
                      Nombre, correo, país, contraseña y alertas.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {hasUnsavedChanges && (
                    <span className="px-1.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[8.5px] font-black text-[#8f7119] uppercase">
                      Sin guardar
                    </span>
                  )}
                  <ChevronDown size={13} className={`text-slate-600 transition-transform duration-200 ${accountOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {accountOpen && (
                <div className="border-t border-slate-100">
                  {/* Pestañas */}
                  <div className="flex border-b border-slate-200">
                    <button
                      onClick={() => setActiveTab('info')}
                      className={`flex-1 px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 ${activeTab === 'info' ? 'bg-amber-50/50 border-b-2 border-[#D4AF37] text-black' : 'bg-white text-black hover:bg-slate-50'}`}
                    >
                      <User size={11} /> Información personal
                    </button>
                    <button
                      onClick={() => setActiveTab('security')}
                      className={`flex-1 px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 ${activeTab === 'security' ? 'bg-amber-50/50 border-b-2 border-[#D4AF37] text-black' : 'bg-white text-black hover:bg-slate-50'}`}
                    >
                      <Lock size={11} /> Seguridad y acceso
                    </button>
                  </div>

              <AnimatePresence mode="wait">
                {activeTab === 'info' && (
                  <motion.div
                    key="info"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 gap-2.5"
                  >
                    {[
                      { label: 'Nombre completo', field: 'full_name', type: 'text', icon: <User size={12} />, placeholder: 'Ej. Nombre Apellido' },
                      { label: 'Correo electrónico', field: 'email', type: 'email', icon: <Mail size={12} />, placeholder: 'correo@empresa.com' },
                      { label: 'Teléfono de contacto', field: 'phone', type: 'tel', icon: <Phone size={12} />, placeholder: '+52 000 000 0000' },
                    ].map(({ label, field, type, icon, placeholder }) => (
                      <div key={field} className="space-y-1">
                        <label className="text-[9.5px] font-black text-black uppercase tracking-widest block">{label}</label>
                        <div className="relative">
                          <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-black">{icon}</div>
                          <input
                            type={type}
                            value={(formData as any)[field]}
                            onChange={e => setFormData({ ...formData, [field]: e.target.value })}
                            className="w-full bg-white border border-slate-200 py-1.5 pl-8 pr-2.5 text-[11px] font-semibold text-slate-900 focus:outline-none focus:border-teal-500 focus:bg-white transition-all"
                            placeholder={placeholder}
                          />
                        </div>
                      </div>
                    ))}
                    {/* Región */}
                    <div className="space-y-1">
                      <label className="text-[9.5px] font-black text-black uppercase tracking-widest block">Región de residencia</label>
                      <div className="relative">
                        <Globe className="absolute left-2.5 top-1/2 -translate-y-1/2 text-black" size={12} />
                        <select
                          value={formData.country_code}
                          onChange={e => setFormData({ ...formData, country_code: e.target.value })}
                          className="w-full bg-white border border-slate-200 py-1.5 pl-8 pr-2.5 text-[11px] font-semibold text-slate-900 focus:outline-none focus:border-teal-500 focus:bg-white appearance-none transition-all"
                        >
                          {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.label}</option>)}
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'security' && (
                  <motion.div
                    key="security"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="p-3 sm:p-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-w-2xl">
                      {/* Nueva contraseña */}
                      <div className="space-y-1">
                        <label className="text-[9.5px] font-black text-black uppercase tracking-widest block">Nueva contraseña</label>
                        <div className="relative">
                          <Shield className="absolute left-2.5 top-1/2 -translate-y-1/2 text-black" size={12} />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                            className="w-full bg-white border border-slate-200 py-1.5 pl-8 pr-8 text-[11px] font-semibold text-slate-900 focus:outline-none focus:border-teal-500 focus:bg-white transition-all"
                            placeholder="Mínimo 6 caracteres"
                          />
                          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-black hover:text-slate-900">
                            {showPassword ? <EyeOff size={12} /> : <Eye size={12} />}
                          </button>
                        </div>
                      </div>
                      {/* Confirmar contraseña */}
                      <div className="space-y-1">
                        <label className="text-[9.5px] font-black text-black uppercase tracking-widest block">Confirmar contraseña</label>
                        <div className="relative">
                          <Shield className="absolute left-2.5 top-1/2 -translate-y-1/2 text-black" size={12} />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={formData.confirm_password}
                            onChange={e => setFormData({ ...formData, confirm_password: e.target.value })}
                            className={`w-full bg-white border py-1.5 pl-8 pr-2.5 text-[11px] font-semibold text-slate-900 focus:outline-none focus:bg-white transition-all ${passwordError ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-teal-500'}`}
                            placeholder="Confirma la contraseña"
                          />
                        </div>
                      </div>
                      {/* Error de contraseña */}
                      {passwordError && (
                        <div className="md:col-span-2 flex items-center gap-2 text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-2.5 py-1.5">
                          <X size={10} />
                          <span className="text-[9.5px] font-black uppercase tracking-widest">{passwordError}</span>
                        </div>
                      )}
                    </div>
                    {/* Preferencias de notificaciones In-App */}
                    <div className="mt-3">
                      <PushNotificationManager />
                    </div>
                    {/* Información de accesos */}
                    <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-2">
                      <div className="p-2 bg-white border border-slate-200">
                        <p className="text-[8.5px] font-black text-black uppercase tracking-widest mb-0.5">Último acceso</p>
                        <p className="text-[11px] font-black text-slate-900 flex items-center gap-1">
                          <Clock size={9} className="text-[#D4AF37]" />
                          {new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                      <div className="p-2 bg-white border border-slate-200">
                        <p className="text-[8.5px] font-black text-black uppercase tracking-widest mb-0.5">Sesiones activas</p>
                        <p className="text-[11px] font-black text-slate-900 flex items-center gap-1">
                          <Activity size={9} className="text-[#D4AF37]" />1 dispositivo
                        </p>
                      </div>
                      <div className="p-2 bg-white border border-slate-200">
                        <p className="text-[8.5px] font-black text-black uppercase tracking-widest mb-0.5">Fecha de registro</p>
                        <p className="text-[11px] font-black text-slate-900 flex items-center gap-1">
                          <Calendar size={9} className="text-[#D4AF37]" />
                          {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('es-MX', { month: 'short', year: 'numeric' }) : 'No disponible'}
                        </p>
                      </div>
                    </div>
                    <p className="text-[9.5px] text-black font-bold uppercase italic mt-2.5">Deja los campos en blanco si no deseas cambiar tu contraseña.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="px-2.5 py-2 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
                {hasUnsavedChanges ? (
                  <span className="text-[9.5px] font-black text-[#8f7119] bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full uppercase">
                    Cambios sin guardar
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-black">
                    Datos sincronizados
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleSave()}
                  disabled={saving}
                  className="bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50 transition-all shadow-xs"
                >
                  {saving ? (
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 border-2 border-[#D4AF37]/30 border-t-[#D4AF37] rounded-full animate-spin" /> Guardando...</span>
                  ) : (
                    <><Save size={13} /> Guardar cambios</>
                  )}
                </button>
              </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>

      {/* ─── MODAL PREMIUM DE HISTORIAL DE XP Y RACHA ─── */}
      <AnimatePresence>
        {showHistoryModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-3.5 sm:p-6">
            {/* Backdrop con desenfoque de cristal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistoryModal(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />
            
            {/* Contenedor del Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="relative w-[94%] max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 sm:p-5 overflow-hidden max-h-[78dvh] flex flex-col"
            >
              {/* Encabezado */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-200 mb-6 shrink-0">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-900 flex items-center gap-2">
                  <TrendingUp size={14} className="text-[#D4AF37] animate-pulse" /> Historial de Progreso
                </span>
                <button 
                  onClick={() => setShowHistoryModal(false)}
                  className="text-black hover:text-slate-950 p-1 transition-colors border border-transparent hover:border-slate-200"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Pestañas dentro del Modal */}
              <div className="flex border border-slate-200 bg-white p-1 mb-6 shrink-0">
                <button
                  onClick={() => setHistoryTab('xp')}
                  className={`flex-1 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                    historyTab === 'xp' 
                      ? 'bg-white text-slate-950 shadow-none border border-slate-200/50' 
                      : 'text-black hover:text-black'
                  }`}
                >
                  <Zap size={11} /> Ganancia de XP
                </button>
                <button
                  onClick={() => setHistoryTab('streak')}
                  className={`flex-1 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                    historyTab === 'streak' 
                      ? 'bg-white text-slate-950 shadow-none border border-slate-200/50' 
                      : 'text-black hover:text-black'
                  }`}
                >
                  <Flame size={11} /> Calendario de Racha
                </button>
              </div>

              {/* Contenido Dinámico */}
              <div className="flex-1 overflow-y-auto pr-1">
                {historyTab === 'xp' ? (
                  <div className="space-y-6">
                    {/* Tarjeta resumen de XP */}
                    <div className="grid grid-cols-3 gap-4 bg-slate-50 text-slate-900 p-5 border border-slate-800">
                      <div className="text-center">
                        <p className="text-[10px] text-black font-black uppercase tracking-widest">XP Acumulado</p>
                        <p className="text-lg font-black font-mono text-teal-400 mt-1">{userPoints.toLocaleString()}</p>
                      </div>
                      <div className="text-center border-x border-white/10">
                        <p className="text-[10px] text-black font-black uppercase tracking-widest">Precisión Promedio</p>
                        <p className="text-lg font-black font-mono text-blue-900 mt-1">{stats?.accuracy ?? 0}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] text-black font-black uppercase tracking-widest">Fluidez Estimada</p>
                        <p className="text-lg font-black font-mono text-emerald-300 mt-1">{stats?.fluency_score ?? 0}%</p>
                      </div>
                    </div>

                    {/* Timeline de ganancias */}
                    <div className="space-y-3">
                      <h4 className="text-[11px] font-black text-black uppercase tracking-widest border-b border-slate-200 pb-2">Registro de Ganancias</h4>
                      
                      {completedLessons.length > 0 ? (
                        <div className="divide-y divide-slate-100">
                          {completedLessons.map((lesson, idx) => (
                            <div key={idx} className="flex justify-between items-center py-3">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-none border border-slate-200 bg-white flex items-center justify-center text-black">
                                  {lesson.lesson_type === 'pro' ? <Briefcase size={12} /> : <BookOpen size={12} />}
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-900 uppercase tracking-tight">
                                    {lesson.lesson_type === 'pro' ? 'Módulo Ejecutivo Pro' : 'Módulo de Estudio Estándar'}
                                  </p>
                                  <p className="text-[10px] text-black font-bold uppercase mt-0.5">
                                    ID: {lesson.lesson_id.toUpperCase()} · {new Date(lesson.updated_at).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}
                                  </p>
                                </div>
                              </div>
                              <span className="text-[10px] font-mono font-black text-[#D4AF37] bg-[#D4AF37]/10 border border-emerald-100 px-2 py-0.5 rounded-sm">
                                +{lesson.score} XP
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-10 text-black flex flex-col items-center justify-center gap-2">
                          <Zap size={24} className="text-black" />
                          <p className="text-[11px] font-black uppercase tracking-widest">Aún no has ganado XP en lecciones</p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Resumen de Racha */}
                    <div className="flex items-center gap-4 bg-orange-50 border border-orange-200/60 p-4">
                      <div className="w-10 h-10 bg-orange-500 rounded-none flex items-center justify-center text-slate-900 shrink-0 shadow-none shadow-orange-500/20">
                        <Flame size={20} className="fill-white" />
                      </div>
                      <div>
                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-wider">Compromiso Diario</h4>
                        <p className="text-[11px] text-black font-bold uppercase tracking-tight mt-0.5">
                          Tienes una racha activa de <span className="text-orange-600 font-black">{streakDays} días</span>. ¡Sigue así y alcanza el Alta Dirección!
                        </p>
                      </div>
                    </div>

                    {/* Calendario mensual de racha */}
                    {renderCalendarGrid()}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {showUpgradeModal && <UpgradeModal onClose={() => setShowUpgradeModal(false)} />}

      {/* ─── MODAL PREMIUM DE SELECCIÓN DE AVATAR (EVITA PROBLEMAS DE CLIPPING) ─── */}
      <AnimatePresence>
        {showAvatarPicker && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
            {/* Backdrop con desenfoque de cristal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAvatarPicker(false)}
              className="absolute inset-0 bg-slate-50/40 backdrop-blur-md"
            />
            
            {/* Contenedor del Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="relative w-full max-w-md bg-white border border-slate-200 shadow-2xl p-6 overflow-hidden flex flex-col"
            >
              {/* Encabezado */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-200 mb-6 shrink-0">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-900 flex items-center gap-2">
                  <User size={14} className="text-[#D4AF37] animate-pulse" /> Seleccionar avatar
                </span>
                <button 
                  onClick={() => setShowAvatarPicker(false)}
                  className="text-black hover:text-slate-950 p-1 transition-colors border border-transparent hover:border-slate-200"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Grid de selección */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {PRESET_AVATARS.map((url, i) => (
                  <div
                    key={i}
                    onClick={() => selectAvatar(url)}
                    className={`w-full aspect-square border cursor-pointer hover:border-teal-500 hover:shadow-none transition-all bg-white overflow-hidden relative group ${
                      formData.avatar_url === url ? 'border-teal-500 ring-2 ring-teal-500/20' : 'border-slate-200'
                    }`}
                  >
                    <img src={url} alt={`Avatar ${i+1}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    {formData.avatar_url === url && (
                      <div className="absolute inset-0 bg-teal-950/20 flex items-center justify-center">
                        <div className="bg-[#D4AF37]/20 text-slate-900 p-1 rounded-full">
                          <Check size={10} />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <p className="text-[10px] text-black font-bold uppercase text-center mt-2">
                Haz clic en cualquier avatar para seleccionarlo y guardarlo automáticamente de forma local.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
