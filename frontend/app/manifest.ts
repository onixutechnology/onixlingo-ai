import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'OnixLingo | Idiomas y Estrategia',
    short_name: 'OnixLingo',
    description: 'Plataforma ejecutiva de aprendizaje de idiomas (Inglés, Francés, Chino) y ajedrez estratégico con IA.',
    start_url: '/dashboard',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#ffffff',
    theme_color: '#D4AF37',
    categories: ['education', 'productivity'],
    icons: [
      {
        src: '/icon-192x192.png?v=3',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512x512.png?v=3',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      { name: 'Vocabulario', url: '/dashboard/vocabulary', description: 'Práctica SRS de vocabulario' },
      { name: 'Ajedrez Táctico', url: '/dashboard/chess', description: 'Entrenamiento y puzzles' },
      { name: 'Modo Executive', url: '/dashboard/pro', description: 'Simulaciones corporativas' },
    ],
  };
}
