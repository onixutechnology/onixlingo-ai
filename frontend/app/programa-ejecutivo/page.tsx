'use client';
import LandingFooter from '@/components/LandingFooter';
import LandingNavbar from '@/components/LandingNavbar';
import MiniVortexTransition from '@/components/MiniVortexTransition';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  Building2, Crown, Trophy, ArrowRight, ChevronRight, CheckCircle2,
  Briefcase, MessageSquare
} from 'lucide-react';

const BoardroomSimulator = dynamic(() => import('./BoardroomSimulator'), { ssr: false });
const FloatingParticles = dynamic(() => import('@/components/FloatingParticles'), { ssr: false });

const roles = [
  { id: 'ceo', name: 'CEO (Director Ejecutivo)', icon: Crown, desc: 'Enfocado en visión estratégica, diplomacia y discursos de alta dirección.' },
  { id: 'cfo', name: 'CFO (Director de Finanzas)', icon: Briefcase, desc: 'Enfocado en precisión analítica, reportes trimestrales y juntas de inversión.' },
  { id: 'cmo', name: 'CMO (Director de Marketing)', icon: MessageSquare, desc: 'Enfocado en persuasión, branding de marca y relaciones públicas.' }
];

const scenarios = [
  {
    id: 'ma',
    role: 'ceo',
    title: 'Negociación de Fusión & Adquisición (M&A)',
    situation: 'Debes presentar los términos finales de una adquisición estratégica ante un panel de accionistas escépticos de OnixLingo.',
    prompt: 'Presenta la justificación estratégica del acuerdo de $40M, minimizando el riesgo de pasivos ocultos.',
    teleprompter: 'Este acuerdo representa una sinergia operativa sin precedentes. Hemos auditado con rigor cada pasivo estratégico para garantizar un proceso de integración limpio.',
    jargonKeywords: ['sinergia', 'pasivo', 'estratégico', 'integración']
  },
  {
    id: 'vc',
    role: 'ceo',
    title: 'Series B Pitch a Venture Capitalists',
    situation: 'Estás buscando levantar $15 millones de dólares ante un sindicato de fondos de Silicon Valley.',
    prompt: 'Explica tu tracción del último año y el multiplicador de valor proyectado de la tecnología de OnixLingo.',
    teleprompter: 'Nuestra tasa de retención corporativa se mantiene en un noventa y cuatro por ciento, con un costo de adquisición de clientes optimizado al máximo.',
    jargonKeywords: ['retención', 'adquisición', 'optimizado', 'clientes']
  },
  {
    id: 'pr',
    role: 'cmo',
    title: 'Conferencia de Prensa por Crisis de Datos',
    situation: 'Una filtración menor de datos simulada requiere un discurso público sumamente controlado y empático para calmar a los clientes.',
    prompt: 'Comunica las medidas de seguridad inmediatas sin sonar defensivo ni admitir negligencia legal directa.',
    teleprompter: 'Nuestra prioridad absoluta es resguardar la soberanía de los datos. Hemos mitigado la brecha en cuarenta minutos e implementado un cifrado avanzado.',
    jargonKeywords: ['soberanía', 'datos', 'mitigado', 'cifrado']
  },
  {
    id: 'ipo',
    role: 'cfo',
    title: 'Presentación de Cierre Fiscal para IPO',
    situation: 'Presentación de resultados financieros consolidados ante la junta preparatoria del debut en Wall Street.',
    prompt: 'Justifica el margen operativo del trimestre y explica los gastos amortizados de I+D.',
    teleprompter: 'Amortizamos la inversión en el motor de análisis algorítmico a cinco años, asegurando un margen neto estable del treinta y dos por ciento para el debut bursátil.',
    jargonKeywords: ['amortizamos', 'margen', 'estable', 'bursátil']
  }
];

const executiveUnits = [
  { id: '01', title: 'Fundamentos de Oratoria Alta Dirección', topic: 'Postura, modulación del ritmo e inflexión tonal de autoridad.' },
  { id: '02', title: 'Fusiones e Integración de Culturas', topic: 'Uso de vocabulario diplomático durante adquisiciones hostiles.' },
  { id: '03', title: 'Roadshows Financieros e IPO', topic: 'Presentación de métricas de capital y rentabilidad ante bolsas globales.' },
  { id: '04', title: 'Gestión Lingüística de Crisis', topic: 'Comunicación de incidentes operativos mitigando el pánico de inversores.' },
  { id: '05', title: 'El Arte del Pitch Persuasivo', topic: 'Estructuración de discursos de inversión con alta densidad léxica.' },
  { id: '06', title: 'Diplomacia y Alianzas Estatales', topic: 'Protocolos de lenguaje corporativo en negociaciones de alto nivel.' }
];

export default function ProgramaEjecutivoPage() {
  const [selectedRole, setSelectedRole] = useState('ceo');
  const [selectedScenarioId, setSelectedScenarioId] = useState('ma');
  const [certShared, setCertShared] = useState(false);

  const activeScenarios = useMemo(() => scenarios.filter(s => s.role === selectedRole), [selectedRole]);
  const currentScenario = useMemo(() => scenarios.find(s => s.id === selectedScenarioId) || scenarios[0], [selectedScenarioId]);

  const handleRoleChange = (roleId: string) => {
    setSelectedRole(roleId);
    const related = scenarios.find(s => s.role === roleId);
    if (related) {
      setSelectedScenarioId(related.id);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-[#D4AF37]/30 selection:text-black overflow-x-hidden relative">
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <FloatingParticles />

      <MiniVortexTransition>
      <div className="min-h-screen bg-transparent">
      
      {/* NAVBAR */}
      <LandingNavbar />

      {/* HERO */}
      <header className="pt-14 md:pt-20 pb-6 md:pb-8 px-3 md:px-6 lg:px-8 relative overflow-hidden bg-slate-50/35">
        <div className="w-full max-w-[1720px] mx-auto text-center relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 md:px-3 md:py-1 bg-white border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] md:text-[11px] font-bold uppercase tracking-widest shadow-none">
            <Crown size={10} className="text-[#D4AF37] animate-pulse" />
            Alta Dirección Corporativo Training
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-[46px] font-extrabold text-slate-900 tracking-tight leading-tight">
            Domina el Lenguaje de los <span className="text-[#D4AF37]">Negocios Globales.</span>
          </h1>
          <p className="text-xs md:text-[15px] text-black max-w-3xl mx-auto leading-relaxed font-light">
            El simulador definitivo para directivos y líderes corporativos. Entrena oratoria, pitch con inversionistas y diplomacia ejecutiva en entornos reales.
          </p>
          <div className="flex justify-center gap-2.5 pt-1.5">
            <a href="#simulator">
              <button className="bg-[#D4AF37] hover:bg-[#b5952f] text-black font-bold py-2 md:py-2.5 px-5 text-[10px] md:text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-none">
                Probar Simulador <ArrowRight size={14} />
              </button>
            </a>
            <Link href="/planes">
              <button className="bg-white/80 border border-[#D4AF37] hover:bg-[#D4AF37] text-slate-900 hover:text-black font-semibold py-2 md:py-2.5 px-5 text-[10px] md:text-xs uppercase tracking-wider transition-all">
                Planes Corporativos
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* QUICK STATS */}
      <section className="py-3.5 md:py-5 px-3 md:px-6 lg:px-8 border-y border-gray-200/80 bg-white/60 backdrop-blur-[2px] text-black">
        <div className="w-full max-w-[1820px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 text-center">
          {[
            { val: '60', label: 'Unidades Executive', color: 'text-black' },
            { val: '1,400+', label: 'Escenarios Reales', color: 'text-[#D4AF37]' },
            { val: '98.4%', label: 'Precisión Fonométrica', color: 'text-black' },
            { val: 'OnixLingo', label: 'Estándar Oficial', color: 'text-black' }
          ].map((s, i) => (
            <div key={i} className="p-2.5 md:p-3.5 border border-gray-200 bg-white/95 shadow-none rounded-lg">
              <p className={`text-2xl md:text-[26px] font-black ${s.color}`}>{s.val}</p>
              <p className="text-[10px] text-black font-bold uppercase mt-0.5 tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOARDROOM SIMULATOR */}
      <section id="simulator" className="py-6 md:py-10 px-3 md:px-6 lg:px-8 relative bg-slate-50/35 border-b border-gray-200/80 text-black">
        <div className="w-full max-w-[1820px] mx-auto">
          
          <div className="text-center mb-5 md:mb-7 space-y-1">
            <span className="text-[10px] md:text-[11px] font-black text-black/70 uppercase tracking-widest">Simulator Console</span>
            <h2 className="text-xl md:text-[26px] font-bold text-black">Simulador de Oratoria Directiva Alta Dirección</h2>
            <p className="text-black text-xs md:text-[13px] max-w-2xl mx-auto font-medium">Selecciona tu rol estratégico y lee la frase ante la consola fonométrica.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-start">
            
            {/* Roles selector */}
            <div className="lg:col-span-4 space-y-3">
              <h4 className="text-xs font-bold text-black uppercase tracking-wider">1. Perfil Alta Dirección</h4>
              <div className="space-y-2">
                {roles.map((r) => {
                  const Icon = r.icon;
                  return (
                    <button
                      key={r.id}
                      onClick={() => handleRoleChange(r.id)}
                      className={`w-full p-3 border rounded-xl text-left transition-all flex gap-2.5 ${selectedRole === r.id ? 'border-[#D4AF37] bg-white ring-1 ring-[#D4AF37]/20' : 'border-gray-200 bg-white/95 hover:border-gray-300'}`}
                    >
                      <div className={`p-1.5 shrink-0 rounded-lg h-fit ${selectedRole === r.id ? 'bg-[#D4AF37] text-black' : 'bg-slate-50 text-black'}`}>
                        <Icon size={14} />
                      </div>
                      <div>
                        <p className={`font-bold text-[13px] ${selectedRole === r.id ? 'text-slate-900' : 'text-black'}`}>{r.name}</p>
                        <p className={`text-[11px] leading-snug mt-0.5 ${selectedRole === r.id ? 'text-black' : 'text-black'}`}>{r.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2.5 border-t border-gray-200 space-y-1.5">
                <h4 className="text-xs font-bold text-black uppercase tracking-wider">2. Caso de Negociación</h4>
                <div className="space-y-1.5">
                  {activeScenarios.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSelectedScenarioId(s.id);
                      }}
                      className={`w-full p-2.5 rounded-lg text-left text-[11px] font-bold border transition-colors flex justify-between items-center ${selectedScenarioId === s.id ? 'border-[#D4AF37] text-slate-900 bg-[#D4AF37]/10' : 'border-gray-200 bg-white/95 text-black hover:border-gray-300'}`}
                    >
                      <span>{s.title}</span>
                      <ChevronRight size={11} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <BoardroomSimulator key={currentScenario.id} currentScenario={currentScenario} />

          </div>
        </div>
      </section>

      {/* CURRICULUM SYLLABUS */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 bg-transparent border-b border-gray-200/80 text-slate-900">
        <div className="w-full max-w-[1820px] mx-auto">
          <div className="text-center mb-5 md:mb-7 space-y-1">
            <span className="text-[10px] md:text-[11px] font-black text-[#D4AF37] uppercase tracking-widest">Temario del Programa</span>
            <h2 className="text-xl md:text-[26px] font-bold text-slate-900">60 Unidades de Especialización Directiva</h2>
            <p className="text-black text-xs md:text-[13px] max-w-2xl mx-auto">Cada módulo incluye simulaciones adaptativas específicas y análisis de vocabulario Alta Dirección.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {executiveUnits.map((u) => (
              <div key={u.id} className="p-3.5 md:p-4 border border-gray-200 rounded-xl bg-white/95 hover:border-[#D4AF37] transition-all group flex gap-3 shadow-sm">
                <div className="text-lg font-black text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors shrink-0">{u.id}</div>
                <div>
                  <h4 className="text-sm md:text-[15px] font-bold text-slate-900">{u.title}</h4>
                  <p className="text-xs text-black leading-normal mt-0.5">{u.topic}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACCREDITATION */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 relative overflow-hidden bg-slate-50/35 text-black">
        <div className="w-full max-w-[1820px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-3.5">
              <span className="text-xs md:text-[10px] font-black text-black uppercase tracking-widest bg-[#D4AF37] px-2 py-0.5 inline-block">Acreditación Oficial</span>
              <h2 className="text-xl md:text-[26px] font-bold text-black leading-tight">
                Certificación Directiva:<br className="hidden md:block" />
                <span className="text-[#D4AF37]">Executive Speech Standard</span>
              </h2>
              <p className="text-black text-[13px] leading-relaxed font-light">
                Al completar la currícula de 60 unidades, obtendrás reportes analíticos detallados respaldados por OnixLingo, ideales para demostrar tu evolución ante departamentos de RH.
              </p>

              <ul className="space-y-2 text-xs text-black font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Alineado con el estándar C2 del MCER.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Integración de un solo clic con LinkedIn.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Acreditación verificable y auditable por terceros.</span>
                </li>
              </ul>
            </div>

            {/* Certificate */}
            <div className="lg:col-span-7">
              <div className="p-4 md:p-5 bg-white border border-slate-300 rounded-xl shadow-lg relative overflow-hidden group">
                <div className="border-2 border-double border-slate-900 p-4 md:p-6 space-y-3.5 text-center bg-white relative">
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                    <Crown size={140} className="text-black" />
                  </div>

                  <div className="flex justify-center relative z-10">
                    <div className="w-10 h-10 bg-white text-[#D4AF37] flex items-center justify-center border border-slate-900 shadow-sm">
                      <Crown size={20} />
                    </div>
                  </div>

                  <div className="space-y-1 relative z-10">
                    <p className="text-xs text-black font-bold uppercase tracking-[0.25em]">Acreditación Oficial</p>
                    <h3 className="font-serif text-xl md:text-2xl text-slate-900 tracking-wide font-medium">Executive Speech Standard</h3>
                  </div>

                  <div className="space-y-2 relative z-10 py-1.5">
                    <p className="text-xs text-black font-bold uppercase tracking-widest">Otorgado a:</p>
                    <p className="font-serif text-xl md:text-2xl font-bold text-slate-900 tracking-widest border-b border-slate-300 pb-1 max-w-xs mx-auto">
                      A. P. C.
                    </p>
                    <p className="text-[11px] text-black italic font-serif leading-relaxed max-w-md mx-auto">
                      "Por acreditar con excelencia las 60 unidades del simulador interactivo de oratoria de alta dirección internacional."
                    </p>
                  </div>

                  <div className="flex justify-between items-end text-[11px] md:text-xs text-black font-mono pt-3 border-t border-slate-200 relative z-10">
                    <div className="text-left space-y-0.5">
                      <p className="tracking-widest">ID: ONIX-839-C2</p>
                      <p className="text-slate-900 font-bold bg-[#D4AF37]/20 px-1.5 py-0.5 inline-block border border-[#D4AF37]">VERIFICACIÓN ACTIVA</p>
                    </div>
                    <div className="text-right space-y-0.5">
                      <div className="border-b border-slate-400 pb-0.5 mb-0.5 px-3">
                         <span className="font-script text-sm text-black">O.L. Board</span>
                      </div>
                      <p className="tracking-widest">DIRECCIÓN ACADÉMICA</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] text-black">
                  <span className="font-semibold">Comparte tu acreditación:</span>
                  <div className="flex gap-2">
                    <button onClick={() => setCertShared(true)} className="flex items-center gap-1 border border-slate-200 bg-white text-[#D4AF37] py-1 px-2.5 hover:bg-slate-50 transition-all font-semibold">
                      LinkedIn
                    </button>
                    <button onClick={() => setCertShared(true)} className="flex items-center gap-1 border border-slate-200 bg-white text-[#D4AF37] py-1 px-2.5 hover:bg-slate-50 transition-all font-semibold">
                      Twitter
                    </button>
                  </div>
                </div>

                {certShared && (
                  <div className="mt-2 p-1.5 bg-green-50 border border-green-200 text-green-700 text-[10px] text-center font-bold">
                    ✓ Credencial vinculada a tu cuenta con éxito.
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* B2B FOOTER CALL TO ACTION */}
      <section className="py-6 md:py-10 px-3 md:px-6 lg:px-8 bg-transparent border-t border-gray-200/80 relative overflow-hidden text-black">
        <div className="w-full max-w-[1820px] mx-auto bg-white/90 border border-slate-200 rounded-xl p-5 md:px-8 md:py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3.5">
            <div className="w-9 h-9 bg-white text-[#D4AF37] flex items-center justify-center shrink-0 border border-slate-300 rounded-lg">
              <Building2 size={18} />
            </div>
            <div className="space-y-0.5">
              <h2 className="text-base md:text-lg font-extrabold text-black">¿Implementación Corporativa?</h2>
              <p className="text-black text-xs font-medium leading-relaxed max-w-2xl">
                Consigue licencias por volumen, control multi-tenant de analíticas, SSO y currícula personalizada de marca para tus equipos directivos.
              </p>
            </div>
          </div>
          <div className="flex gap-2.5 justify-center shrink-0">
            <Link href="/planes">
              <button className="bg-white hover:bg-slate-50 text-[#D4AF37] font-bold py-2 px-5 text-[11px] uppercase tracking-widest transition-colors shadow-none border border-[#D4AF37]">
                Ver Planes B2B
              </button>
            </Link>
            <Link href="/ventas">
              <button className="bg-transparent border border-black text-black hover:bg-slate-50 font-semibold py-2 px-5 text-[11px] uppercase tracking-widest transition-all">
                Contactar Ventas
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <LandingFooter />

      </div>
      </MiniVortexTransition>
    </div>
  );
}
