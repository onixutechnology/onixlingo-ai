'use client';
import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';
import { UpgradeModal } from '@/components/pro/UpgradeModal';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center relative overflow-hidden">
      <AnimatedMeshBackground className="absolute inset-0 z-[0] opacity-30 mix-blend-screen" />
      <UpgradeModal />
    </div>
  );
}
