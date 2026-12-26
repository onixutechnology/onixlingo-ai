import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// IMPORTAMOS EL PADDLE PROVIDER QUE ACABAS DE CREAR
import { PaddleProvider } from '@/components/providers/PaddleProvider';
import PwaInstallPrompt from '@/components/PwaInstallPrompt';
import EnergyRegenerator from '@/components/EnergyRegenerator';
import CookieBanner from '@/components/CookieBanner';
import GlobalBroadcastListener from '@/components/GlobalBroadcastListener';
import PwaAppShell from '@/components/PwaAppShell';

export const viewport: Viewport = {
  themeColor: "#D4AF37",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"),
  title: {
    default: "OnixLingo | Aprende Inglés, Francés, Chino y Ajedrez con Sistemas Cognitivos",
    template: "%s | OnixLingo"
  },
  description: "Plataforma educativa de alto rendimiento impulsada por Sistemas Cognitivos. Desarrolla fluidez en Inglés, Francés, Chino Mandarín y domina la estrategia con Ajedrez Táctico. Simulaciones corporativas y tutores virtuales 24/7.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon-192x192.png?v=2", type: "image/png", sizes: "192x192" },
      { url: "/icon-512x512.png?v=2", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/icon-192x192.png?v=2", sizes: "192x192", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "OnixLingo",
  },
  formatDetection: {
    telephone: false,
  },
  keywords: ["idiomas", "Sistema", "ejecutivos", "B2B", "English training", "Ajedrez PvP", "OnixLingo"],
  authors: [{ name: "OnixLingo Engineering" }],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://onixlingo.company",
    title: "OnixLingo | El futuro del aprendizaje corporativo",
    description: "Domina nuevos idiomas con simulaciones de negocios realistas y tecnología de punta.",
    siteName: "OnixLingo",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OnixLingo Platform Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OnixLingo | AI Language Tutor",
    description: "Sistema aplicada al entrenamiento de idiomas para equipos de alto desempeño.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

import Script from 'next/script';

import AnimatedMeshBackground from '@/components/AnimatedMeshBackground';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1609709638618518"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      </head>
      <body className="font-sans text-slate-900 antialiased relative bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-sky-50 to-sky-100">
        <AnimatedMeshBackground />
        <PaddleProvider>
          <EnergyRegenerator />
          {children}
          <CookieBanner />
          <GlobalBroadcastListener />
        </PaddleProvider>
        <PwaInstallPrompt />
        <PwaAppShell />
      </body>
    </html>
  );
}