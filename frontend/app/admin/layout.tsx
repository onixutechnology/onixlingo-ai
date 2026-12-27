'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Cookies from 'js-cookie';
import apiClient, { performFullLogout } from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { BrandLogo } from '@/components/BrandLogo';
import {
  Users, ShieldCheck, Cog, Bell, Loader2, LogOut,
  LayoutDashboard, CreditCard, BarChart3, Bot, BookOpen,
  Tag, Ticket, Megaphone, Share2, Star as Sparkles, Wallet, ArrowLeft
} from 'lucide-react';

const MODULE_GROUPS = [
  {
    group: 'Principal',
    items: [
      { id: 'dashboard', label: 'Resumen General', icon: LayoutDashboard },
      { id: 'analytics', label: 'Analíticas', icon: BarChart3 },
      { id: 'predictive', label: 'Predictivo', icon: Sparkles },
    ],
  },
  {
    group: 'Usuarios y Comunidad',
    items: [
      { id: 'users', label: 'Usuarios', icon: Users },
      { id: 'support', label: 'Soporte', icon: Ticket },
      { id: 'messaging', label: 'Mensajería Push', icon: Megaphone },
      { id: 'affiliates', label: 'Afiliados', icon: Share2 },
    ],
  },
  {
    group: 'Finanzas y Planes',
    items: [
      { id: 'finances', label: 'Finanzas', icon: Wallet },
      { id: 'billing', label: 'Paddle Pagos', icon: CreditCard },
      { id: 'marketing', label: 'Marketing y Cupones', icon: Tag },
    ],
  },
  {
    group: 'Plataforma y Seguridad',
    items: [
      { id: 'content', label: 'Contenido', icon: BookOpen },
      { id: 'ai_models', label: 'Motores de IA', icon: Bot },
      { id: 'security', label: 'Seguridad', icon: ShieldCheck },
      { id: 'settings', label: 'Configuración', icon: Cog },
    ],
  },
];

const ALL_MODULES = MODULE_GROUPS.flatMap((g) => g.items);

const ModuleLoader = () => (
  <div className="flex items-center justify-center py-20 gap-2 text-black">
    <Loader2 className="w-5 h-5 animate-spin text-amber-600" />
    <span className="text-xs font-black uppercase tracking-wider">Cargando módulo...</span>
  </div>
);

const MODULE_COMPONENTS: Record<string, React.ComponentType<any>> = {
  dashboard: dynamic(() => import('./components/DashboardGeneral'), { ssr: false, loading: ModuleLoader }),
  analytics: dynamic(() => import('./components/Analytics'), { ssr: false, loading: ModuleLoader }),
  predictive: dynamic(() => import('./components/PredictiveAnalytics'), { ssr: false, loading: ModuleLoader }),
  users: dynamic(() => import('./components/UsersManagement'), { ssr: false, loading: ModuleLoader }),
  support: dynamic(() => import('./components/SupportTickets'), { ssr: false, loading: ModuleLoader }),
  messaging: dynamic(() => import('./components/MessagingCenter'), { ssr: false, loading: ModuleLoader }),
  affiliates: dynamic(() => import('./components/AffiliatesManagement'), { ssr: false, loading: ModuleLoader }),
  finances: dynamic(() => import('./components/FinanceManager'), { ssr: false, loading: ModuleLoader }),
  billing: dynamic(() => import('./components/Subscriptions'), { ssr: false, loading: ModuleLoader }),
  marketing: dynamic(() => import('./components/Marketing'), { ssr: false, loading: ModuleLoader }),
  content: dynamic(() => import('./components/ContentManager'), { ssr: false, loading: ModuleLoader }),
  ai_models: dynamic(() => import('./components/AiEngines'), { ssr: false, loading: ModuleLoader }),
  security: dynamic(() => import('./components/AuditSecurity'), { ssr: false, loading: ModuleLoader }),
  settings: dynamic(() => import('./components/GlobalSettings'), { ssr: false, loading: ModuleLoader }),
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, updateUser } = useAuthStore();
  const [authorized, setAuthorized] = useState(() => user?.role === 'admin');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  const routeModule = pathname?.split('/').pop() || 'dashboard';
  const [activeModule, setActiveModule] = useState<string>(() =>
    routeModule && MODULE_COMPONENTS[routeModule] ? routeModule : 'dashboard'
  );

  useEffect(() => {
    if (routeModule && MODULE_COMPONENTS[routeModule]) {
      setActiveModule(routeModule);
    }
  }, [routeModule]);

  const switchModule = (id: string) => {
    setActiveModule(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/admin/${id}`);
    }
  };

  useEffect(() => {
    let active = true;
    const verifyAndLoad = async () => {
      const cookieToken = Cookies.get('access_token');
      if (!cookieToken) {
        router.replace('/login');
        return;
      }
      try {
        const meRes = await apiClient.get('/users/me');
        const me = meRes.data;
        if (me?.role !== 'admin') {
          router.replace('/dashboard');
          return;
        }
        if (!active) return;
        updateUser({
          id: String(me.id),
          username: me.username,
          email: me.email,
          role: me.role,
          tier: me.membership?.tier,
          chess_elo: me.chess_elo ?? 1200,
          chess_tactical_elo: me.chess_tactical_elo ?? 800,
        });
        setAuthorized(true);

        const usersRes = await apiClient.get('/admin/users');
        const usersPayload = usersRes.data;
        const usersList = Array.isArray(usersPayload) ? usersPayload : (usersPayload?.users || []);
        const now = Date.now();
        const DAY_MS = 24 * 60 * 60 * 1000;
        const rawClearedAt = typeof window !== 'undefined' ? Number(localStorage.getItem('admin_notifications_cleared_at') || 0) : 0;
        const clearedAt = rawClearedAt && (now - rawClearedAt < DAY_MS) ? rawClearedAt : 0;
        if (rawClearedAt && clearedAt === 0 && typeof window !== 'undefined') {
          localStorage.removeItem('admin_notifications_cleared_at');
        }
        const cutoff = Math.max(now - DAY_MS, clearedAt);

        const recent = usersList
          .filter((u: any) => {
            if (!u.created_at) return clearedAt === 0;
            const createdMs = new Date(u.created_at).getTime();
            return !Number.isNaN(createdMs) && createdMs >= cutoff;
          })
          .slice(-4)
          .reverse()
          .map((u: any) => ({
            id: u.id,
            title: u.tier === 'pro' || u.tier === 'titanium' || u.tier === 'executive' ? 'Nuevo Usuario VIP' : 'Nuevo Registro',
            desc: `${u.email || u.username}`,
            createdAt: u.created_at ? new Date(u.created_at).getTime() : now,
            iconType: u.tier === 'pro' || u.tier === 'titanium' || u.tier === 'executive' ? 'vip' : 'user',
          }));
        if (active) setNotifications(recent);
      } catch {
        router.replace('/login');
      }
    };
    verifyAndLoad();
    return () => { active = false; };
  }, [router, updateUser]);

  useEffect(() => {
    const DAY_MS = 24 * 60 * 60 * 1000;
    const timer = setInterval(() => {
      const cutoff = Date.now() - DAY_MS;
      setNotifications((prev) => prev.filter((n) => (n.createdAt ?? 0) >= cutoff));
    }, 60_000);
    return () => clearInterval(timer);
  }, []);

  const handleClearNotifications = () => {
    setNotifications([]);
    if (typeof window !== 'undefined') {
      localStorage.setItem('admin_notifications_cleared_at', String(Date.now()));
    }
  };

  if (!authorized) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50 text-black gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
        <span className="text-xs uppercase tracking-widest font-black">Verificando credenciales de administrador...</span>
      </div>
    );
  }

  const userInitials = user?.username ? user.username.charAt(0).toUpperCase() : 'AD';

  return (
    <div className="min-h-screen bg-slate-50 text-black font-sans flex flex-col">
      {/* HEADER SUPERIOR COMPACTO */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-[1860px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Izquierda: Navegación + Logo */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (activeModule !== 'dashboard') {
                  switchModule('dashboard');
                } else {
                  router.push('/dashboard');
                }
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-none bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline">Atrás</span>
            </button>
            <Link
              href="/dashboard"
              className="px-2.5 py-1.5 rounded-none bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all shrink-0"
            >
              Inicio
            </Link>
            <div className="flex items-center gap-2 pl-1 min-w-0">
              <BrandLogo className="w-9 h-9" />
              <div className="min-w-0">
                <span className="font-black text-sm sm:text-base tracking-tight uppercase text-black block leading-none truncate">
                  OnixLingo <span className="text-amber-700">Admin</span>
                </span>
                <span className="text-[10px] font-bold text-black uppercase tracking-wider hidden md:block mt-0.5">
                  Panel Administrativo
                </span>
              </div>
            </div>
          </div>

          {/* Derecha: Alertas, Perfil y Cerrar Sesión */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => { setShowNotifications((v) => !v); setShowProfileMenu(false); }}
                className="relative p-2 rounded-none bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black transition-colors"
                aria-label="Alertas del sistema"
              >
                <Bell size={16} />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-none" />
                )}
              </button>
              {showNotifications && (
                <div className="absolute top-[calc(100%+8px)] right-0 w-72 bg-white border border-slate-200 rounded-none shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                    <span className="text-[11px] font-black uppercase tracking-wider text-black">Actividad Reciente</span>
                    <button
                      type="button"
                      onClick={handleClearNotifications}
                      className="text-[10px] font-black uppercase text-amber-700 hover:underline"
                    >
                      Limpiar
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <p className="p-5 text-center text-xs font-semibold text-black">Sin notificaciones recientes.</p>
                    ) : (
                      notifications.map((notif, idx) => (
                        <div key={idx} className="px-4 py-2.5 hover:bg-slate-50 flex items-center gap-2.5">
                          <div className={`w-7 h-7 rounded-none flex items-center justify-center shrink-0 border ${notif.iconType === 'vip' ? 'bg-amber-50 border-amber-300 text-amber-700' : 'bg-slate-100 border-slate-200 text-black'}`}>
                            {notif.iconType === 'vip' ? <Sparkles size={13} /> : <Users size={13} />}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-black text-black truncate">{notif.title}</p>
                            <p className="text-[11px] font-medium text-black truncate">{notif.desc}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => { setShowProfileMenu((v) => !v); setShowNotifications(false); }}
                className="flex items-center gap-2 px-2.5 py-1 rounded-none bg-slate-100 hover:bg-slate-200 border border-slate-200 text-black transition-colors"
              >
                <span className="w-7 h-7 rounded-none bg-amber-400 border border-amber-500 flex items-center justify-center text-xs font-black text-black">
                  {userInitials}
                </span>
                <span className="hidden md:inline text-xs font-black text-black truncate max-w-[110px]">
                  {user?.username || 'Admin'}
                </span>
              </button>
              {showProfileMenu && (
                <div className="absolute top-[calc(100%+8px)] right-0 w-56 bg-white border border-slate-200 rounded-none shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                    <p className="text-xs font-black text-black truncate">{user?.username || 'Admin'}</p>
                    <p className="text-[11px] font-medium text-black truncate">{user?.email || 'admin'}</p>
                  </div>
                  <div className="p-1.5 flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => { setShowProfileMenu(false); switchModule('settings'); }}
                      className="w-full text-left px-3 py-2 rounded-none text-xs font-bold text-black hover:bg-slate-100 flex items-center gap-2"
                    >
                      <Cog size={14} /> Configuración Global
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowProfileMenu(false); switchModule('security'); }}
                      className="w-full text-left px-3 py-2 rounded-none text-xs font-bold text-black hover:bg-slate-100 flex items-center gap-2"
                    >
                      <ShieldCheck size={14} /> Seguridad y Auditoría
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                useAuthStore.getState().logout();
                void performFullLogout('/login');
              }}
              className="border border-red-200 bg-red-50/80 hover:bg-red-100 text-red-700 px-2.5 sm:px-3 py-1.5 rounded-none text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0"
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Cerrar sesión</span>
            </button>
          </div>
        </div>

        {/* NAVEGACIÓN MÓVIL / TABLET COMPACTA */}
        <div className="lg:hidden border-t border-slate-100 px-4 py-2 overflow-x-auto flex items-center gap-1.5">
          {ALL_MODULES.map((mod) => {
            const Icon = mod.icon;
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => switchModule(mod.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-none text-[11px] font-black uppercase tracking-wider whitespace-nowrap border transition-all ${
                  isActive
                    ? 'bg-amber-400 border-amber-500 text-black shadow-xs'
                    : 'bg-white border-slate-200 text-black hover:bg-slate-50'
                }`}
              >
                <Icon size={13} />
                {mod.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* CONTENEDOR PRINCIPAL CON SIDEBAR SEGMENTADO */}
      <div className="max-w-[1860px] mx-auto w-full flex-1 flex gap-4 sm:gap-5 px-3 sm:px-6 py-3 sm:py-4 min-w-0">
        {/* Sidebar Desktop Segmentado */}
        <aside className="hidden lg:flex flex-col w-56 shrink-0 gap-4">
          <div className="sticky top-20 bg-white border border-slate-200 rounded-none p-3 shadow-xs space-y-4">
            {MODULE_GROUPS.map((grp) => (
              <div key={grp.group}>
                <p className="px-2.5 mb-1.5 text-[10px] font-black uppercase tracking-widest text-black">
                  {grp.group}
                </p>
                <div className="flex flex-col gap-0.5">
                  {grp.items.map((mod) => {
                    const Icon = mod.icon;
                    const isActive = activeModule === mod.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => switchModule(mod.id)}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-none text-xs font-bold text-left transition-all ${
                          isActive
                            ? 'bg-amber-400 text-black font-black shadow-xs'
                            : 'text-black hover:bg-slate-100'
                        }`}
                      >
                        <Icon size={15} className={isActive ? 'text-black' : 'text-amber-700'} />
                        <span className="truncate">{mod.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Área de Contenido */}
        <main className="flex-1 min-w-0">
          {(() => {
            const ActiveView = MODULE_COMPONENTS[activeModule];
            return ActiveView ? <ActiveView /> : children;
          })()}
        </main>
      </div>
    </div>
  );
}
