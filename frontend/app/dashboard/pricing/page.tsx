'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';

const UpgradeModal = dynamic(() => import('@/components/pro/UpgradeModal').then(m => m.UpgradeModal), { ssr: false });

export default function PricingPage() {
  const router = useRouter();
  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/dashboard');
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center relative overflow-hidden">
      <AnimatedMeshBackground className="absolute inset-0 z-[0] opacity-30 mix-blend-screen" />
      <div className="fixed top-3 left-4 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={handleGoBack}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/95 hover:bg-slate-100 border border-slate-200 text-black text-xs font-black uppercase tracking-wider shadow-xs"
        >
          <ArrowLeft size={14} /> Volver atrás
        </button>
        <Link
          href="/dashboard"
          className="px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black text-xs font-black uppercase tracking-wider shadow-xs"
        >
          Ir a pantalla principal
        </Link>
      </div>
      <UpgradeModal onClose={handleGoBack} />
    </div>
  );
}
