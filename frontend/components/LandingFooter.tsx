import React from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';

export default function LandingFooter() {
  return (
    <footer className="bg-white/70 backdrop-blur-sm py-3 px-3 md:px-6 lg:px-8 text-[9px] md:text-[10px] text-black border-t border-gray-200/80 relative z-10">
      <div className="w-full max-w-[1820px] mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex flex-col gap-0.5 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-1.5">
            <BrandLogo className="w-7 h-7" />
            <span className="font-bold text-black text-xs md:text-sm uppercase tracking-widest">OnixLingo</span>
          </div>
          <p className="text-[8px] md:text-[9px] text-black uppercase tracking-widest">Ecosistema Educativo Global</p>
        </div>
        <div className="flex gap-3 md:gap-4 font-bold uppercase tracking-wider text-[9px] md:text-[10px] flex-wrap justify-center">
          <Link href="/planes" className="hover:text-[#D4AF37] transition-colors">Planes</Link>
          <Link href="/legal/privacy" className="hover:text-[#D4AF37] transition-colors">Privacidad</Link>
          <Link href="/legal/terms" className="hover:text-[#D4AF37] transition-colors">Términos</Link>
          <Link href="/legal/cookies" className="hover:text-[#D4AF37] transition-colors">Cookies</Link>
          <Link href="/legal/support" className="hover:text-[#D4AF37] transition-colors">Soporte</Link>
        </div>
        <div className="text-center md:text-right text-[8px] md:text-[9px]">
          <p className="font-bold tracking-widest">© 2026 ONIXU TECHNOLOGY.</p>
        </div>
      </div>
    </footer>
  );
}
